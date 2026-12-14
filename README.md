# Loan EMI Calculator
React web component for calculating monthly loan instalments and total interest.

## Run locally
Install Node.js 22 or later, then run `npm install` and `npm run dev`. Open the URL printed in the terminal. Use `npm run build` for a production build.

## Calculation and validation
Amount and tenure must be positive finite numbers; annual interest must be nonnegative and finite. All fields are required. Tenure in years is rounded up to whole months. Monthly rate is annual percentage divided by 1200. EMI uses the reducing-balance formula P*r/(1-(1+r)^(-n)), evaluated using log1p/expm1 for numerical stability. At zero interest EMI is P/n. Total interest is total payment minus principal. Currency is displayed to two decimal places. Unsupported numeric ranges are rejected. Results are estimates excluding fees and taxes.

## Example
Amount 100000, rate 12%, tenure 1 year: EMI ₹8,884.88; total interest ₹6,618.55.
