/** USD and statute miles. Keep full precision until display. */
function calculate({offer, loaded, empty, mpg, diesel, overhead, extras, target}) {
  const values = [offer, loaded, empty, mpg, diesel, overhead, extras, target];
  if (values.some(x => !Number.isFinite(x) || x < 0) || !loaded || !mpg || target >= 100)
    throw new RangeError('Invalid trip inputs');
  const miles = loaded + empty;
  const fuel = miles / mpg * diesel;
  const running = miles * overhead;
  const cost = fuel + running + extras;
  const profit = offer - cost;
  // Round the minimum quote upward to a whole dollar, allowing for floating point noise.
  const quote = Math.ceil(cost / (1 - target / 100) - 1e-8);
  return {miles, fuel, running, cost, profit, quote,
    margin: offer ? profit / offer * 100 : null, rpm: offer / miles};
}
if (typeof module !== 'undefined') module.exports = calculate;
