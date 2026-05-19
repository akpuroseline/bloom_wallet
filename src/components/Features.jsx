import React, { useEffect } from 'react';

export default function Features() {
  const features = [
    { icon: '🔐', title: 'Self-Custody Security', desc: 'Your keys, your crypto. Military-grade encryption with biometric login. We never hold your assets.' },
    { icon: '⛓️', title: 'Multi-Chain Support', desc: 'Ethereum, Solana, Polygon, BNB Chain, Avalanche — all from a single beautiful interface.' },
    { icon: '🌊', title: 'DeFi in One Tap', desc: 'Swap, stake, lend, and earn yield across 200+ protocols without leaving the app.' },
    { icon: '🎨', title: 'NFT Gallery', desc: 'Your entire NFT collection displayed beautifully. View, transfer, and list — all built in.' },
    { icon: '📊', title: 'Portfolio Analytics', desc: 'Real-time P&L, gas cost tracking, and tax reporting. Know exactly where you stand.' },
    { icon: '🗳️', title: 'DAO Governance', desc: 'Vote on proposals directly from your wallet. Shape the protocols you believe in.' },
  ];

  useEffect(() => {
    // Scroll fade animations using IntersectionObserver
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animation = 'fadeUp 0.6s ease forwards';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.feature-card').forEach((el, i) => {
      el.style.opacity = '0';
      el.style.animationDelay = `${i * 0.08}s`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="features" id="features">
      <div className="section-eyebrow">Why Bloom</div>
      <h2 className="section-title">Web3 banking for everyone, not just developers</h2>
      <div className="features-grid">
        {features.map((feature, i) => (
          <div key={i} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <div className="feature-title">{feature.title}</div>
            <div className="feature-desc">{feature.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
