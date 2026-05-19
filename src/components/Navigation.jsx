import React from 'react';

export default function Navigation() {
  const handleConnectWallet = () => {
    const card = document.querySelector('.hero-card-wrap');
    if (card && window.getComputedStyle(card).display !== 'none') {
      card.style.transform = 'translateY(-54%) scale(1.02)';
      setTimeout(() => { card.style.transform = 'translateY(-50%) scale(1)'; }, 300);
    } else {
      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav>
      <div className="nav-brand">
        <div className="brand-icon">🌸</div>
        Bloom
      </div>
      <ul className="nav-links">
        <li><a href="#features">Features</a></li>
        <li><a href="#">Security</a></li>
        <li><a href="#">Docs</a></li>
        <li><a href="#">Blog</a></li>
      </ul>
      <button className="nav-cta" onClick={handleConnectWallet}>Launch App</button>
    </nav>
  );
}
