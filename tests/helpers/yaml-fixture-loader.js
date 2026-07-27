'use strict';

function scalar(value) {
  const raw = String(value == null ? '' : value).trim();
  if (!raw) return '';
  if (raw === 'null' || raw === '~') return null;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (/^-?\d+(?:\.\d+)?$/.test(raw)) return Number(raw);
  if (raw.startsWith('[') && raw.endsWith(']')) {
    const inner = raw.slice(1, -1).trim();
    return inner ? inner.split(',').map(scalar) : [];
  }
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    return raw.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return raw;
}

function load(text) {
  const input = String(text || '').trim();
  if (!input) return {};
  if (input.startsWith('{') || input.startsWith('[')) return JSON.parse(input);
  const lines = input.split(/\r?\n/)
    .map(raw => ({ raw: raw.replace(/\s+$/, ''), indent: raw.length - raw.trimStart().length }))
    .filter(line => line.raw.trim() && !line.raw.trim().startsWith('#'));

  function block(start, indent) {
    const isList = lines[start]?.indent === indent && lines[start].raw.trim().startsWith('- ');
    const result = isList ? [] : {};
    let index = start;
    while (index < lines.length && lines[index].indent === indent) {
      const content = lines[index].raw.trim();
      if (isList && !content.startsWith('- ')) break;
      if (!isList && content.startsWith('- ')) break;
      if (isList) {
        const item = content.slice(2).trim();
        const match = item.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
        if (!match) { result.push(scalar(item)); index++; continue; }
        const object = { [match[1]]: match[2] ? scalar(match[2]) : undefined };
        index++;
        if (index < lines.length && lines[index].indent > indent) {
          const child = block(index, lines[index].indent);
          if (!Array.isArray(child.value) && child.value && typeof child.value === 'object') Object.assign(object, child.value);
          index = child.next;
        }
        result.push(object);
        continue;
      }
      const match = content.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
      if (!match) throw new Error(`fixture loader cannot parse: ${content}`);
      const key = match[1];
      const value = match[2] ? scalar(match[2]) : undefined;
      index++;
      if (value === undefined && index < lines.length && lines[index].indent > indent) {
        const child = block(index, lines[index].indent);
        result[key] = child.value;
        index = child.next;
      } else result[key] = value;
    }
    return { value: result, next: index };
  }
  return block(0, lines[0]?.indent || 0).value;
}

module.exports = { load };
