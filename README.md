# LoadCheck

A freight calculator for dispatchers and owner-operators. See how deadhead changes the rate per mile and work out a counteroffer for a target profit margin.

## Try it

Open `index.html` in a browser with `math.js` in the same folder. No build, server, account or network connection required. The app sends no trip data and uses no persistent storage.

The fictional example pays **$1,800** for 600 loaded miles. Add 100 empty miles and the advertised $3.00 per mile becomes **$2.57 per mile**. At 7 MPG and $3.75 per gallon, fuel costs $375. Add $945 in other mileage costs and $80 in extras, leaving **$400** in estimated profit. A 20% margin requires a **$1,750** quote.

## How it works

- Total miles include loaded miles and any empty repositioning you enter.
- Break-even revenue equals total miles × (diesel price ÷ MPG + non-fuel cost per mile) + trip extras.
- Profit equals the all-in offer minus break-even revenue. Margin divides profit by the offer. A zero offer has no defined margin.
- Minimum whole-dollar quote rounds break-even revenue ÷ (1 − target margin as a fraction) upward.

Include driver pay, maintenance, insurance and equipment costs in your per-mile estimate. Enter tolls, reefer fuel and other one-time expenses separately. Avoid counting a cost twice. Outputs are estimates in USD and exclude any omitted expenses.

## Development

The UI lives in `index.html`. Calculation logic is shared between the browser and the tests in `math.js`. Run `node --test math.test.js` with Node.js 20 or newer. No packages to install.
