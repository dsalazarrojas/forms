'use strict';

// GIC's expression language is deliberately small. It is a hand-written
// tokenizer, recursive-descent parser, and tree-walking interpreter so it can
// run under the respondent page's CSP without dynamic code generation.
function createEngine() {
  class ExpressionSyntaxError extends Error {
    constructor(message, position) {
      super(`${message} at position ${position}`);
      this.name = 'ExpressionSyntaxError';
      this.position = position;
    }
  }

  function syntax(message, position) {
    throw new ExpressionSyntaxError(message, position);
  }

  function isDigit(character) {
    return character >= '0' && character <= '9';
  }

  function isIdentifierStart(character) {
    return !!character && /[A-Za-z_]/.test(character);
  }

  function isIdentifierPart(character) {
    return !!character && /[A-Za-z0-9_]/.test(character);
  }

  function readString(source, start) {
    const quote = source[start];
    let index = start + 1;
    let value = '';
    while (index < source.length) {
      const character = source[index];
      if (character === quote) return { value, next: index + 1 };
      if (character !== '\\') {
        value += character;
        index += 1;
        continue;
      }

      index += 1;
      if (index >= source.length) syntax('Unterminated string literal', start);
      const escaped = source[index];
      const escapes = { n: '\n', r: '\r', t: '\t', b: '\b', f: '\f', '\\': '\\', "'": "'", '"': '"' };
      if (escapes[escaped] !== undefined) {
        value += escapes[escaped];
        index += 1;
        continue;
      }
      if (escaped === 'u') {
        const hex = source.slice(index + 1, index + 5);
        if (!/^[0-9a-fA-F]{4}$/.test(hex)) syntax('Invalid unicode escape', index - 1);
        value += String.fromCharCode(parseInt(hex, 16));
        index += 5;
        continue;
      }
      // ODK strings commonly contain escaped punctuation. Preserve the
      // punctuation rather than rejecting an otherwise harmless escape.
      value += escaped;
      index += 1;
    }
    syntax('Unterminated string literal', start);
  }

  function readNumber(source, start) {
    let index = start;
    if (source[index] === '.') index += 1;
    while (isDigit(source[index])) index += 1;
    if (source[index] === '.') {
      index += 1;
      while (isDigit(source[index])) index += 1;
    }
    if (source[index] === 'e' || source[index] === 'E') {
      const exponentStart = index;
      index += 1;
      if (source[index] === '+' || source[index] === '-') index += 1;
      const digitsStart = index;
      while (isDigit(source[index])) index += 1;
      if (digitsStart === index) syntax('Invalid numeric literal', exponentStart);
    }
    const value = Number(source.slice(start, index));
    if (!Number.isFinite(value)) syntax('Invalid numeric literal', start);
    return { value, next: index };
  }

  function tokenize(source) {
    const tokens = [];
    let index = 0;
    while (index < source.length) {
      const character = source[index];
      if (/\s/.test(character)) {
        index += 1;
        continue;
      }

      if (character === '$' && source[index + 1] === '{') {
        const start = index;
        index += 2;
        const nameStart = index;
        if (!isIdentifierStart(source[index])) syntax('Expected a field name after ${', index);
        index += 1;
        while (isIdentifierPart(source[index])) index += 1;
        const name = source.slice(nameStart, index);
        if (source[index] !== '}') syntax('Expected } after field reference', index);
        index += 1;
        tokens.push({ type: 'field', value: name, start, end: index });
        continue;
      }

      if (character === "'" || character === '"') {
        const start = index;
        const result = readString(source, start);
        index = result.next;
        tokens.push({ type: 'string', value: result.value, start, end: index });
        continue;
      }

      if (isDigit(character) || (character === '.' && isDigit(source[index + 1]))) {
        const start = index;
        const result = readNumber(source, start);
        index = result.next;
        tokens.push({ type: 'number', value: result.value, start, end: index });
        continue;
      }

      if (isIdentifierStart(character)) {
        const start = index;
        index += 1;
        while (isIdentifierPart(source[index])) index += 1;
        tokens.push({ type: 'identifier', value: source.slice(start, index), start, end: index });
        continue;
      }

      const twoCharacterOperator = source.slice(index, index + 2);
      if (twoCharacterOperator === '==' || twoCharacterOperator === '!=' || twoCharacterOperator === '<=' || twoCharacterOperator === '>=') {
        if (twoCharacterOperator === '==') syntax('Use single = for equality', index);
        tokens.push({ type: 'operator', value: twoCharacterOperator, start: index, end: index + 2 });
        index += 2;
        continue;
      }

      if ('=<>+-*/'.includes(character)) {
        tokens.push({ type: 'operator', value: character, start: index, end: index + 1 });
        index += 1;
        continue;
      }
      if (character === '(' || character === ')' || character === ',') {
        tokens.push({ type: character, value: character, start: index, end: index + 1 });
        index += 1;
        continue;
      }
      syntax(`Unexpected character ${JSON.stringify(character)}`, index);
    }
    tokens.push({ type: 'eof', value: '', start: source.length, end: source.length });
    return tokens;
  }

  function parse(source) {
    const tokens = tokenize(source);
    let index = 0;

    function current() { return tokens[index]; }
    function advance() { const token = tokens[index]; index += 1; return token; }
    function match(type, value) {
      const token = current();
      return token.type === type && (value === undefined || token.value === value);
    }
    function expect(type, value, message) {
      if (!match(type, value)) syntax(message || `Expected ${value || type}`, current().start);
      return advance();
    }

    function parseOr() {
      let node = parseAnd();
      while (match('identifier', 'or')) node = { type: 'binary', op: advance().value, left: node, right: parseAnd() };
      return node;
    }

    function parseAnd() {
      let node = parseComparison();
      while (match('identifier', 'and')) node = { type: 'binary', op: advance().value, left: node, right: parseComparison() };
      return node;
    }

    function parseComparison() {
      let node = parseAdditive();
      if (match('operator') && ['=', '!=', '<', '<=', '>', '>='].includes(current().value)) {
        const operator = advance().value;
        node = { type: 'binary', op: operator, left: node, right: parseAdditive() };
      }
      return node;
    }

    function parseAdditive() {
      let node = parseMultiplicative();
      while (match('operator', '+') || match('operator', '-')) {
        node = { type: 'binary', op: advance().value, left: node, right: parseMultiplicative() };
      }
      return node;
    }

    function parseMultiplicative() {
      let node = parseUnary();
      while (match('operator', '*') || match('operator', '/')) {
        node = { type: 'binary', op: advance().value, left: node, right: parseUnary() };
      }
      return node;
    }

    function parseUnary() {
      if (match('operator', '+') || match('operator', '-')) {
        return { type: 'unary', op: advance().value, argument: parseUnary() };
      }
      return parsePrimary();
    }

    function parsePrimary() {
      if (match('number') || match('string')) return { type: 'literal', value: advance().value };
      if (match('field')) return { type: 'field', name: advance().value };
      if (match('(')) {
        advance();
        const node = parseOr();
        expect(')', undefined, 'Expected closing )');
        return node;
      }
      if (match('identifier')) {
        const name = advance().value;
        if (!match('(')) return { type: 'field', name };
        advance();
        const args = [];
        if (!match(')')) {
          do {
            args.push(parseOr());
            if (!match(',')) break;
            advance();
          } while (!match(')'));
        }
        expect(')', undefined, `Expected closing ) for ${name}`);
        const arity = { selected: 2, number: 1, if: 3, not: 1 }[name];
        if (arity === undefined) syntax(`Unknown function ${name}`, current().start);
        if (args.length !== arity) syntax(`${name} expects ${arity} argument${arity === 1 ? '' : 's'}`, current().start);
        return { type: 'call', name, args };
      }
      syntax('Expected a value', current().start);
    }

    if (typeof source !== 'string') syntax('Expression source must be a string', 0);
    const ast = parseOr();
    if (!match('eof')) syntax(`Unexpected token ${JSON.stringify(current().value)}`, current().start);
    return ast;
  }

  function valueForField(answers, name) {
    if (!answers || typeof answers !== 'object' || answers[name] === undefined || answers[name] === null) return '';
    return answers[name];
  }

  function finiteNumber(value) {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value !== 'string' || value.trim() === '') return null;
    const result = Number(value.trim());
    return Number.isFinite(result) ? result : null;
  }

  function truthy(value) {
    if (Array.isArray(value)) return value.length > 0;
    return value !== '' && value !== null && value !== undefined && value !== false && value !== 0;
  }

  function compareValues(left, right, operator) {
    const leftNumber = finiteNumber(left);
    const rightNumber = finiteNumber(right);
    const a = leftNumber !== null && rightNumber !== null ? leftNumber : String(left);
    const b = leftNumber !== null && rightNumber !== null ? rightNumber : String(right);
    switch (operator) {
      case '=': return a === b;
      case '!=': return a !== b;
      case '<': return a < b;
      case '<=': return a <= b;
      case '>': return a > b;
      case '>=': return a >= b;
      default: return false;
    }
  }

  function arithmetic(left, right, operator) {
    const a = finiteNumber(left);
    const b = finiteNumber(right);
    if (a === null || b === null) return '';
    if (operator === '/' && b === 0) return '';
    const result = operator === '+' ? a + b : operator === '-' ? a - b : operator === '*' ? a * b : a / b;
    return Number.isFinite(result) ? result : '';
  }

  function run(ast, answers) {
    function visit(node) {
      if (!node || typeof node !== 'object') return '';
      if (node.type === 'literal') return node.value;
      if (node.type === 'field') return valueForField(answers, node.name);
      if (node.type === 'unary') {
        const value = finiteNumber(visit(node.argument));
        return value === null ? '' : node.op === '-' ? -value : value;
      }
      if (node.type === 'binary') {
        if (node.op === 'and') return truthy(visit(node.left)) && truthy(visit(node.right));
        if (node.op === 'or') return truthy(visit(node.left)) || truthy(visit(node.right));
        if (['=', '!=', '<', '<=', '>', '>='].includes(node.op)) return compareValues(visit(node.left), visit(node.right), node.op);
        return arithmetic(visit(node.left), visit(node.right), node.op);
      }
      if (node.type === 'call') {
        if (node.name === 'not') return !truthy(visit(node.args[0]));
        if (node.name === 'if') return truthy(visit(node.args[0])) ? visit(node.args[1]) : visit(node.args[2]);
        if (node.name === 'number') {
          const value = finiteNumber(visit(node.args[0]));
          return value === null ? '' : value;
        }
        if (node.name === 'selected') {
          const selectedValue = visit(node.args[0]);
          const requested = String(visit(node.args[1]));
          if (Array.isArray(selectedValue)) return selectedValue.some(value => String(value) === requested);
          return String(selectedValue) === requested;
        }
      }
      return '';
    }
    return visit(ast);
  }

  function dependencies(ast) {
    const names = new Set();
    function visit(node) {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'field') names.add(node.name);
      if (node.type === 'unary') visit(node.argument);
      if (node.type === 'binary') { visit(node.left); visit(node.right); }
      if (node.type === 'call') node.args.forEach(visit);
    }
    visit(ast);
    return names;
  }

  function validateExpressions(questions) {
    const errors = [];
    const graph = new Map();
    const list = Array.isArray(questions) ? questions : [];
    list.forEach((question, index) => {
      const name = String(question && (question.name || question.key || question.id) || `question_${index + 1}`);
      if (!graph.has(name)) graph.set(name, new Set());
      for (const property of ['visible_when', 'calculate']) {
        if (!question || question[property] === undefined || question[property] === null || question[property] === '') continue;
        if (typeof question[property] !== 'string') {
          errors.push(`${name}.${property}: expression must be a string`);
          continue;
        }
        try {
          for (const dependency of dependencies(parse(question[property]))) graph.get(name).add(dependency);
        } catch (error) {
          errors.push(`${name}.${property}: ${error.message}`);
        }
      }
    });

    const state = new Map();
    const stack = [];
    const reported = new Set();
    function visit(name) {
      state.set(name, 1);
      stack.push(name);
      for (const dependency of graph.get(name) || []) {
        if (!graph.has(dependency)) continue;
        if (state.get(dependency) === 1) {
          const cycle = stack.slice(stack.indexOf(dependency)).concat(dependency);
          const message = `Dependency cycle: ${cycle.join(' -> ')}`;
          if (!reported.has(message)) { errors.push(message); reported.add(message); }
        } else if (!state.get(dependency)) {
          visit(dependency);
        }
      }
      stack.pop();
      state.set(name, 2);
    }
    for (const name of graph.keys()) if (!state.get(name)) visit(name);
    return { ok: errors.length === 0, errors };
  }

  function toBrowserScript() {
    return `(function () {\n  var GICExpr = (${createEngine.toString()})();\n  if (typeof window !== 'undefined') window.GICExpr = GICExpr;\n  if (typeof globalThis !== 'undefined') globalThis.GICExpr = GICExpr;\n}());`;
  }

  return {
    compile: parse,
    evaluate: run,
    dependencies,
    validateExpressions,
    toBrowserScript,
    ExpressionSyntaxError
  };
}

const GICExpr = createEngine();
if (typeof module !== 'undefined' && module.exports) module.exports = GICExpr;
if (typeof window !== 'undefined') window.GICExpr = GICExpr;
