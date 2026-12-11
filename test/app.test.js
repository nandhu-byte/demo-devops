const test = require('node:test');
const assert = require('node:assert/strict');
const { createMessage } = require('../src/index');

test('createMessage includes the supplied name', () => {
  const message = createMessage('Nandha');
  assert.match(message, /Nandha/);
  assert.match(message, /Node\.js dependency works/);
});
