import React, { useState } from 'react';
const currency = value => new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR'}).format(value);
export default function App() {
  const [amount,setAmount] = useState('');
  const [rate,setRate] = useState('');
  const [tenure,setTenure] = useState('');
  const [result,setResult] = useState(null);
  const [error,setError] = useState('');
  function calculateEMI(e) {
    e.preventDefault(); setResult(null); setError('');
    const p=Number(amount), annual=Number(rate), years=Number(tenure);
    if (![amount,rate,tenure].every(v=>v.trim())) return setError('Please fill in all fields.');
    if (!Number.isFinite(p)||p<=0) return setError('Loan amount must be greater than zero.');
    if (!Number.isFinite(annual)||annual<0) return setError('Interest rate must be zero or greater.');
    if (!Number.isFinite(years)||years<=0) return setError('Tenure must be greater than zero.');
    const n=Math.ceil(years*12), r=annual/1200;
    if (!Number.isSafeInteger(n)||n<=0) return setError('Invalid tenure.');
    const emi=r===0?p/n:p*(r/(-Math.expm1(-n*Math.log1p(r))));
    const total=emi*n, interest=r===0?0:Math.max(0,total-p);
    if (![emi,total,interest].every(Number.isFinite)||emi<=0) return setError('Values are outside the supported calculation range.');
    setResult({emi,total,interest});
  }
  function reset(){setAmount('');setRate('');setTenure('');setResult(null);setError('');}
  function update(setter,value){setter(value);setResult(null);setError('');}
  return <main className="container"><section className="calculator"><h1>Loan EMI Calculator</h1><p className="subtitle">Calculate your monthly loan repayment</p><form onSubmit={calculateEMI} noValidate>
    <label htmlFor="amount">Loan Amount (₹)</label><input id="amount" type="number" step="any" value={amount} onChange={e=>update(setAmount,e.target.value)} placeholder="Enter loan amount" />
    <label htmlFor="rate">Annual Interest Rate (%)</label><input id="rate" type="number" step="any" value={rate} onChange={e=>update(setRate,e.target.value)} placeholder="Enter interest rate" />
    <label htmlFor="tenure">Loan Tenure (Years)</label><input id="tenure" type="number" step="any" value={tenure} onChange={e=>update(setTenure,e.target.value)} placeholder="Enter tenure" />
    {error && <p className="error" role="alert">{error}</p>}
    <div className="buttons"><button type="submit">Calculate EMI</button><button type="button" className="reset" onClick={reset}>Reset</button></div></form>
    <section className="result" aria-live="polite"><h2>Calculation Result</h2>{[['Monthly EMI','emi'],['Total Interest','interest'],['Total Payment','total']].map(([label,key])=><div className="result-item" key={key}><span>{label}</span><strong>{result?currency(result[key]):'—'}</strong></div>)}</section></section><footer>Loan EMI Calculator | Built with React</footer></main>;
}
