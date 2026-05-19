import React, { useEffect, useState } from 'react';

export default function Ticker() {
  const [tickers, setTickers] = useState([]);

  useEffect(() => {
    setTickers([
      { name: 'BTC', price: '$68,420', change: '+2.3%', up: true },
      { name: 'ETH', price: '$3,812', change: '-0.8%', up: false },
      { name: 'SOL', price: '$182', change: '+5.1%', up: true },
      { name: 'ADA', price: '$0.67', change: '+1.0%', up: true },
      { name: 'DOT', price: '$9.17', change: '+0.4%', up: true },
      { name: 'LINK', price: '$18.94', change: '-2.1%', up: false },
      { name: 'AVAX', price: '$38.12', change: '+3.2%', up: true },
      { name: 'MATIC', price: '$0.84', change: '-0.5%', up: false },
    ]);
  }, []);

  return (
    <div className="ticker-bar">
      <div className="ticker-inner">
        {tickers.map((ticker, i) => (
          <span key={i} className="ticker-item">
            <span className="ticker-name">{ticker.name}</span>
            <span className="ticker-price">{ticker.price}</span>
            <span className={ticker.up ? 'ticker-up' : 'ticker-down'}>{ticker.change}</span>
          </span>
        ))}
        {tickers.map((ticker, i) => (
          <span key={`dup-${i}`} className="ticker-item">
            <span className="ticker-name">{ticker.name}</span>
            <span className="ticker-price">{ticker.price}</span>
            <span className={ticker.up ? 'ticker-up' : 'ticker-down'}>{ticker.change}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
