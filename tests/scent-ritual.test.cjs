const { test } = require('node:test');
const assert = require('node:assert/strict');
const { loader } = require('./negotiation-loader.cjs');
const load = loader();
const { ritualNotes, chapterAt, notePresence, formatScentTime, RITUAL_END } = load('lib/scentRitual.ts');
const { products } = load('lib/products.ts');

test('every 50ML perfume has named opening, heart, and base notes', () => {
  for (const product of products.filter(p => p.size.toLowerCase() === '50ml')) {
    const notes = ritualNotes[product.id];
    assert.ok(notes?.length >= 3, product.id);
    assert.equal(new Set(notes.map(n => n.name)).size, notes.length);
    for (const phase of [0, 1, 2]) assert.ok(notes.some(n => n.phase === phase), `${product.id}: ${phase}`);
  }
});
test('the simulation moves from opening to heart to dry down at the boundaries', () => {
  assert.equal(chapterAt(0), 0);
  assert.equal(chapterAt(29.99), 0);
  assert.equal(chapterAt(30), 1);
  assert.equal(chapterAt(179.99), 1);
  assert.equal(chapterAt(180), 2);
  assert.equal(chapterAt(RITUAL_END), 2);
});
test('relative note presence stays bounded and changes with the scent stage', () => {
  for (let minute = 0; minute <= RITUAL_END; minute++) {
    for (const phase of [0,1,2]) {
      const presence = notePresence(phase, minute);
      assert.ok(Number.isFinite(presence) && presence >= 0 && presence <= 1);
    }
  }
  assert.ok(notePresence(0,0) > notePresence(0,180));
  assert.ok(notePresence(1,100) > notePresence(1,0));
  assert.ok(notePresence(2,RITUAL_END) > notePresence(2,0));
});
test('the clock formats hour transitions and the end without rounding forward', () => {
  assert.equal(formatScentTime(0),'0 min');
  assert.equal(formatScentTime(59.9),'59 min');
  assert.equal(formatScentTime(60),'1h 00m');
  assert.equal(formatScentTime(121),'2h 01m');
  assert.equal(formatScentTime(RITUAL_END),'8h 00m');
});
