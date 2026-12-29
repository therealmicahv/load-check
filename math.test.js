const test = require('node:test');
const assert = require('node:assert/strict');
const calculate = require('./math');
const example = {offer:1800, loaded:600, empty:100, mpg:7, diesel:3.75, overhead:1.35, extras:80, target:20};
const run = changes => calculate({...example, ...changes});
test('empty miles count toward fuel and running costs', () => {
  assert.equal(run().fuel,375);
  assert.ok(Math.abs(run().running - 945) < 1e-9);
  assert.equal(run().rpm,1800/700);
  assert.equal(run().profit,400);
});
test('target uses revenue as denominator', () => assert.equal(run().quote,1750));
test('rounds quote up', () => assert.equal(run({extras:81}).quote,1752));
test('zero offer', () => assert.equal(run({offer:0}).margin,null));
test('loss', () => assert.equal(run({offer:1300}).profit,-100));
test('invalid values', () => {
  for (const change of [{mpg:0},{empty:-1},{loaded:0},{target:100},{offer:NaN}])
    assert.throws(() => run(change),RangeError);
});
