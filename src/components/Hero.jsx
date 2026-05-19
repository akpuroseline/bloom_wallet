import React, { useState, useEffect } from 'react';

const trustAvatars = [
  { id: 0, text: 'AK', className: 'trust-avatar-0' },
  { id: 1, text: 'MR', className: 'trust-avatar-1' },
  { id: 2, text: 'JT', className: 'trust-avatar-2' },
  { id: 3, text: 'SL', className: 'trust-avatar-3' },
  { id: 4, text: 'PW', className: 'trust-avatar-4' },
];

export default function Hero() {
  const [walletStates, setWalletStates] = useState({});

  useEffect(() => {
    const states = {};
    ['MetaMask', 'WalletConnect', 'Coinbase Wallet'].forEach(wallet => {
      states[wallet] = { clicked: false, connected: false };
    });
    setWalletStates(states);
  }, []);

  const walletOptions = [
    { name: 'MetaMask', emoji: '🦊', desc: 'Browser extension', logoClass: 'wallet-logo-metamask' },
    { name: 'WalletConnect', emoji: '🔗', desc: '300+ wallet apps', logoClass: 'wallet-logo-walletconnect' },
    { name: 'Coinbase Wallet', emoji: '🔵', desc: 'Self-custody wallet', logoClass: 'wallet-logo-coinbase' },
  ];

  const handleWalletClick = (walletName) => {
    setWalletStates(prev => ({
      ...prev,
      [walletName]: { clicked: true, connected: false }
    }));

    setTimeout(() => {
      setWalletStates(prev => ({
        ...prev,
        [walletName]: { clicked: true, connected: true }
      }));
    }, 1000);
  };

  const handleConnectWallet = () => {
    const card = document.querySelector('.hero-card-wrap');
    if (card && window.getComputedStyle(card).display !== 'none') {
      card.classList.add('card-highlight');
      setTimeout(() => card.classList.remove('card-highlight'), 300);
    } else {
      document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderStatus = (walletName, defaultDesc) => {
    const state = walletStates[walletName];
    if (state?.connected) {
      return { name: `${walletName} ✓`, desc: 'Connected successfully', connected: true };
    }
    return { name: walletName, desc: defaultDesc, connected: false };
  };

  return (
    <section className="hero">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="hero-content">
        <div className="hero-pill">
          <div className="pill-dot" />
          NOW IN OPEN BETA
        </div>
        <h1 className="hero-h1">Your Gateway to <em>Web3</em> Starts Here</h1>
        <p className="hero-sub">
          Bloom Wallet is the most intuitive multi-chain wallet for DeFi, NFTs, and on-chain governance. No seed phrase anxiety — just beautiful, secure Web3.
        </p>
        <div className="hero-actions">
          <button className="btn-primary" onClick={handleConnectWallet}>Connect Wallet</button>
          <button className="btn-ghost">Watch Demo →</button>
        </div>
        <div className="hero-trust">
          <div className="trust-avatars">
            {trustAvatars.map(avatar => (
              <div key={avatar.id} className={`trust-avatar ${avatar.className}`}>{avatar.text}</div>
            ))}
          </div>
          <div className="trust-text"><strong>42,000+</strong> wallets connected this month</div>
        </div>
      </div>

      <div className="hero-card-wrap">
        <div className="wallet-card">
          <div className="card-title">Connect a Wallet</div>
          <div className="card-sub">Choose your preferred provider</div>

          {walletOptions.map(wallet => {
            const status = renderStatus(wallet.name, wallet.desc);
            const state = walletStates[wallet.name] ?? { clicked: false, connected: false };
            const optionClasses = [
              'wallet-option',
              state.clicked && !state.connected ? 'loading' : '',
              state.connected ? 'connected' : '',
            ].filter(Boolean).join(' ');

            return (
              <div key={wallet.name} className={optionClasses} onClick={() => handleWalletClick(wallet.name)}>
                <div className={`wallet-logo ${wallet.logoClass}`}>{wallet.emoji}</div>
                <div>
                  <div className="wallet-name">{status.name}</div>
                  <div className={`wallet-desc${status.connected ? ' connected' : ''}`}>{status.desc}</div>
                </div>
                <div className="wallet-arrow">›</div>
              </div>
            );
          })}

          <div className="card-divider">or paste address</div>
          <div className="card-addr">
            <div className="addr-dot" />
            0x742d...F3aB · Connected
          </div>
        </div>
      </div>
    </section>
  );
}

