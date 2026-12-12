import { useMemo, useState } from 'react';
import { currencyRates } from '../data/travelData';

function CurrencyConverter() {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');

  const result = useMemo(() => {
    const value = Number(amount);
    if (!Number.isFinite(value)) return 0;
    return (
      (value * currencyRates[fromCurrency].usdValue) /
      currencyRates[toCurrency].usdValue
    );
  }, [amount, fromCurrency, toCurrency]);

  const rate = useMemo(
    () => currencyRates[fromCurrency].usdValue / currencyRates[toCurrency].usdValue,
    [fromCurrency, toCurrency],
  );

  const formatCurrency = (value, currency) =>
    new Intl.NumberFormat('en', {
      style: 'currency',
      currency,
      maximumFractionDigits: currency === 'JPY' ? 0 : 2,
    }).format(value);

  return (
    <section className="currency-card" aria-labelledby="currency-title">
      <div className="currency-heading">
        <div>
          <p className="eyebrow">MONEY, MADE SIMPLE</p>
          <h2 id="currency-title">Currency converter</h2>
        </div>
        <span className="currency-icon" aria-hidden="true">₹</span>
      </div>
      <div className="currency-input-row">
        <label className="currency-field">
          <span>You have</span>
          <span className="amount-entry">
            <input
              aria-label="Amount to convert"
              type="number"
              min="0"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
            />
            <select
              aria-label="Currency to convert from"
              value={fromCurrency}
              onChange={(event) => setFromCurrency(event.target.value)}
            >
              {Object.keys(currencyRates).map((currency) => (
                <option key={currency} value={currency}>{currency}</option>
              ))}
            </select>
          </span>
        </label>
        <span className="currency-swap" aria-hidden="true">↕</span>
        <label className="currency-field">
          <span>You get</span>
          <span className="amount-entry">
            <output aria-label="Converted amount">{formatCurrency(result, toCurrency)}</output>
            <select
              aria-label="Currency to convert to"
              value={toCurrency}
              onChange={(event) => setToCurrency(event.target.value)}
            >
              {Object.keys(currencyRates).map((currency) => (
                <option key={currency} value={currency}>{currency}</option>
              ))}
            </select>
          </span>
        </label>
      </div>
      <p className="rate-note">
        Indicative rate · 1 {fromCurrency} = {formatCurrency(rate, toCurrency)}
      </p>
      <p className="currency-disclaimer">Approximate rates for planning. Check your bank for live rates.</p>
    </section>
  );
}

export default CurrencyConverter;
