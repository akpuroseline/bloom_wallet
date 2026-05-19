import React, { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [emailSuccess, setEmailSuccess] = useState(false);

  const handleJoinWaitlist = () => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setEmailError(true);
      setEmailSuccess(false);
      setTimeout(() => setEmailError(false), 2000);
      return;
    }

    setEmail('');
    setEmailError(false);
    setEmailSuccess(true);
    setTimeout(() => setEmailSuccess(false), 4000);
  };

  const getPlaceholder = () => {
    if (emailSuccess) return '✓ You\'re on the list! We\'ll be in touch.';
    if (emailError) return 'Please enter a valid email';
    return 'Enter your email address';
  };

  const inputClassName = [
    'cta-input',
    emailError ? 'cta-input-error' : '',
    emailSuccess ? 'cta-input-success' : '',
  ].filter(Boolean).join(' ');

  return (
    <section className="cta-section">
      <h2 className="cta-title">Ready to bloom<br />into Web3?</h2>
      <p className="cta-sub">Join the waitlist and get early access + 0% gas fees for your first month.</p>
      <div className="cta-form">
        <input
          className={inputClassName}
          type="email"
          placeholder={getPlaceholder()}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleJoinWaitlist()}
        />
        <button className="btn-primary" onClick={handleJoinWaitlist}>Join Waitlist</button>
      </div>
    </section>
  );
}
