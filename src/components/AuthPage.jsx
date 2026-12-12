import { useState } from 'react';
import { createRouteHash } from '../utils/routes';

function AuthPage({ page, onAuthenticated }) {
  const isSignup = page === 'signup';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (event) => {
    event.preventDefault();
    if (isSignup && password !== confirmPassword) {
      setError('Those passwords do not match. Please try again.');
      return;
    }

    onAuthenticated(isSignup && name.trim() ? name.trim().split(/\s+/)[0] : 'Kartik');
  };

  return (
    <main className="auth-page">
      <section className="auth-story-panel">
        <img
          src="https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=90"
          alt="The Taj Mahal reflected in the gardens at sunrise"
        />
        <div className="auth-story-overlay" />
        <a className="auth-brand" href={createRouteHash('travel', 'overview')}>
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span>saffron<span>&</span>sage</span>
        </a>
        <div className="auth-story-copy">
          <p className="eyebrow">INDIA, AT YOUR OWN PACE</p>
          <h1>Come curious.<br /><em>Leave connected.</em></h1>
          <p>Thoughtful travel and warm hospitality, brought together for your journey.</p>
        </div>
        <span className="auth-photo-caption">TAJ MAHAL · AGRA</span>
      </section>

      <section className="auth-form-panel">
        <a className="auth-back-link" href={createRouteHash('travel', 'overview')}>← Back to explore</a>
        <div className="auth-form-wrap">
          <span className="auth-welcome-mark" aria-hidden="true">✦</span>
          <p className="eyebrow">{isSignup ? 'YOUR NEXT CHAPTER STARTS HERE' : 'WELCOME BACK'}</p>
          <h2>{isSignup ? 'Create your account' : 'Sign in to Saffron & Sage'}</h2>
          <p className="auth-intro">{isSignup ? 'Save the places, care resources and stories you want to remember.' : 'Pick up where your India journey left off.'}</p>
          <form className="auth-form" onSubmit={submit}>
            {isSignup && (
              <label>
                Your name
                <input autoComplete="name" required maxLength="80" value={name} onChange={(event) => setName(event.target.value)} placeholder="Kartik Sharma" />
              </label>
            )}
            <label>
              Email address
              <input autoComplete="email" type="email" required maxLength="254" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
            </label>
            <label>
              Password
              <input autoComplete={isSignup ? 'new-password' : 'current-password'} type="password" required minLength="8" maxLength="128" value={password} onChange={(event) => { setPassword(event.target.value); setError(''); }} placeholder="At least 8 characters" />
            </label>
            {isSignup && (
              <label>
                Confirm password
                <input autoComplete="new-password" type="password" required minLength="8" maxLength="128" value={confirmPassword} onChange={(event) => { setConfirmPassword(event.target.value); setError(''); }} placeholder="Enter your password again" />
              </label>
            )}
            {error && <p className="auth-error" role="alert">{error}</p>}
            <button className="auth-submit" type="submit">{isSignup ? 'Create account' : 'Sign in'} <span aria-hidden="true">→</span></button>
          </form>
          <p className="auth-switch-prompt">
            {isSignup ? 'Already have an account?' : 'New to Saffron & Sage?'}
            <a href={createRouteHash('auth', isSignup ? 'login' : 'signup')}>{isSignup ? ' Sign in' : ' Create an account'}</a>
          </p>
          <p className="auth-preview-note">Account forms are a frontend preview. Authentication and account data are not connected to a secure service.</p>
        </div>
        <footer className="auth-footer"><span>© Saffron & Sage</span><span>Privacy · Terms</span></footer>
      </section>
    </main>
  );
}

export default AuthPage;
