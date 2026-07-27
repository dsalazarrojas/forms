'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const expr = require('../shared/gic-expr.js');

test('expression engine is dependency-free and contains no dynamic code generation', () => {
  const source = fs.readFileSync(path.resolve(__dirname, '../shared/gic-expr.js'), 'utf8');
  assert.doesNotMatch(source, /eval\(/);
  assert.doesNotMatch(source, /new\s+Function/);
  assert.doesNotMatch(source, /\bFunction\s*\(/);
});

test('parser accepts the supported operators, functions, and ODK field references', () => {
  const valid = [
    'age >= 18 and consent = \'yes\'',
    'not(selected(tags, "urgent"))',
    'if(number(unit_price) * number(quantity) > 0, unit_price * quantity, 0)',
    '${age} >= 18',
    'name = \'O\\\'Brien\' or name = "Ada"'
  ];
  for (const source of valid) assert.ok(expr.compile(source), source);
});

test('parser rejects malformed expressions with a useful source position', () => {
  for (const source of ['age == 2', 'age >=', '(age = 1', 'unknown(age)', "name = 'unterminated", 'age @ 1']) {
    assert.throws(
      () => expr.compile(source),
      error => error.name === 'ExpressionSyntaxError' && Number.isInteger(error.position) && error.message.includes(`position ${error.position}`),
      source
    );
  }
});

test('evaluator covers comparisons, boolean logic, arithmetic, and missing answers', () => {
  const evaluate = (source, answers = {}) => expr.evaluate(expr.compile(source), answers);
  assert.equal(evaluate('age = 18', { age: '18' }), true);
  assert.equal(evaluate('age != 19', { age: 18 }), true);
  assert.equal(evaluate('age < 20', { age: '18' }), true);
  assert.equal(evaluate('age <= 18', { age: '18' }), true);
  assert.equal(evaluate('age > 17', { age: '18' }), true);
  assert.equal(evaluate('age >= 18', { age: '18' }), true);
  assert.equal(evaluate("name < 'bravo'", { name: 'alpha' }), true);
  assert.equal(evaluate("age >= 18 and consent = 'yes'", { age: 21, consent: 'yes' }), true);
  assert.equal(evaluate("age < 18 or consent = 'yes'", { age: 21, consent: 'yes' }), true);
  assert.equal(evaluate('not(age = 21)', { age: 20 }), true);
  assert.equal(evaluate('2 + 3 * 4'), 14);
  assert.equal(evaluate('(2 + 3) * 4'), 20);
  assert.equal(evaluate('10 - 3 - 2'), 5);
  assert.equal(evaluate('-2 + +3'), 1);
  assert.equal(evaluate('10 / 2'), 5);
  assert.equal(evaluate('10 / 0'), '');
  assert.equal(evaluate('missing = \'\''), true);
  assert.equal(evaluate('missing + 1'), '');
});

test('selected, number, and if implement the documented semantics', () => {
  const evaluate = (source, answers = {}) => expr.evaluate(expr.compile(source), answers);
  assert.equal(evaluate("selected(tags, 'red')", { tags: ['blue', 'red'] }), true);
  assert.equal(evaluate("selected(color, 'red')", { color: 'red' }), true);
  assert.equal(evaluate("selected(color, 'red')", { color: 'blue' }), false);
  assert.equal(evaluate('number(amount) + 2', { amount: '3.5' }), 5.5);
  assert.equal(evaluate('number(amount)', { amount: 'not-a-number' }), '');
  assert.equal(evaluate("if(consent = 'yes', 10, 20)", { consent: 'yes' }), 10);
  assert.equal(evaluate("if(consent = 'yes', 10, 20)", { consent: 'no' }), 20);
  assert.equal(evaluate('selected(missing, \'x\')'), false);
});

test('dependencies extracts field references from nested expressions', () => {
  const ast = expr.compile("if(selected(tags, 'red') and age >= 18, number(price) * quantity, fallback)");
  assert.deepEqual([...expr.dependencies(ast)].sort(), ['age', 'fallback', 'price', 'quantity', 'tags']);
  assert.deepEqual([...expr.dependencies(expr.compile('${age} >= 18'))], ['age']);
});

test('validation reports direct, mutual, and three-node dependency cycles', () => {
  const direct = expr.validateExpressions([{ name: 'a', calculate: 'a + 1' }]);
  assert.equal(direct.ok, false);
  assert.ok(direct.errors.some(error => error.includes('a -> a')));

  const mutual = expr.validateExpressions([
    { name: 'a', visible_when: 'b = 1' },
    { name: 'b', calculate: 'a + 1' }
  ]);
  assert.equal(mutual.ok, false);
  assert.ok(mutual.errors.some(error => error.includes('a -> b -> a')));

  const threeNode = expr.validateExpressions([
    { name: 'a', calculate: 'b + 1' },
    { name: 'b', calculate: 'c + 1' },
    { name: 'c', calculate: 'a + 1' }
  ]);
  assert.equal(threeNode.ok, false);
  assert.ok(threeNode.errors.some(error => error.includes('a -> b -> c -> a')));
});

test('validation reports malformed expression fields while accepting acyclic dependencies', () => {
  const result = expr.validateExpressions([
    { name: 'age', calculate: '18' },
    { name: 'adult', visible_when: 'age >= 18' },
    { name: 'broken', calculate: 'age ==' }
  ]);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some(error => error.startsWith('broken.calculate:')));
  assert.ok(!result.errors.some(error => error.includes('Dependency cycle')));
});

test('golden XLSForm/ODK expressions round-trip and evaluate', () => {
  // These are representative relevant/calculation strings in the canonical
  // ${field} form used by ONA/Kobo XLSForm exports.
  const golden = [
    { source: '${age} >= 18', answers: { age: 20 }, expected: true },
    { source: "selected(${consent}, 'yes')", answers: { consent: 'yes' }, expected: true },
    { source: "selected(${symptoms}, 'cough')", answers: { symptoms: ['fever', 'cough'] }, expected: true },
    { source: 'if(${quantity} > 0, ${unit_price} * ${quantity}, 0)', answers: { quantity: 3, unit_price: 12 }, expected: 36 },
    { source: 'number(${subtotal}) + number(${tax})', answers: { subtotal: '100.50', tax: '16.08' }, expected: 116.58 }
  ];
  for (const example of golden) {
    const ast = expr.compile(example.source);
    assert.equal(expr.evaluate(ast, example.answers), example.expected, example.source);
  }
  assert.equal(expr.evaluate(expr.compile(golden[0].source), { age: 17 }), false);
  assert.equal(expr.evaluate(expr.compile(golden[3].source), { quantity: 0, unit_price: 12 }), 0);
});

test('toBrowserScript exposes the same engine without CommonJS or dynamic execution', () => {
  const context = { window: {} };
  vm.runInNewContext(expr.toBrowserScript(), context);
  assert.equal(typeof context.window.GICExpr.compile, 'function');
  const ast = context.window.GICExpr.compile("score >= 10 and selected(tags, 'x')");
  assert.equal(context.window.GICExpr.evaluate(ast, { score: 12, tags: ['x'] }), true);
  assert.doesNotMatch(expr.toBrowserScript(), /module\.exports|new\s+Function|\bFunction\s*\(/);
});
