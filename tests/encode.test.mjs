import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const match = html.match(/function encode\(text\)\s*\{[\s\S]*?\n {4}\}/);
assert.ok(match, 'index.html must contain the encode() function');

const encode = new Function(`${match[0]}; return encode;`)();

test('encode() escapes underscores and dashes before adding spaces', () => {
  assert.equal(encode('snake_case'), 'snake__case');
  assert.equal(encode('well-known'), 'well--known');
  assert.equal(encode('snake_case well-known'), 'snake__case_well--known');
});

test('encode() turns spaces into underscores', () => {
  assert.equal(encode('a b'), 'a_b');
});

test('encode() escapes reserved URL characters', () => {
  assert.equal(encode('100%?'), '100~p~q');
  assert.equal(encode('#/\\<>&'), '~h~s~b~l~g~a');
});

test('encode() escapes newlines and double quotes', () => {
  assert.equal(encode('line one\nline two'), 'line_one~nline_two');
  assert.equal(encode('he said "hi"'), "he_said_''hi''");
});
