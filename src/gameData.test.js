const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

test('game includes the expected mobile MMORPG pillars', () => {
  const html = readFileSync('index.html', 'utf8');
  const script = readFileSync('src/main.js', 'utf8');
  const source = `${html}\n${script}`;
  for (const pillar of ['Dark Knight', 'Dark Wizard', 'Fairy Elf', 'Castle Siege', 'Boss Hunt', 'Auto Quest']) {
    assert.match(source, new RegExp(pillar));
  }
});
