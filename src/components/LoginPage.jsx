import React, { useState } from 'react';

function LoginPage({ onLogin }) {
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    // In a real app, you would send this to a server for validation.
    // For this example, any email/password will work.
    console.log(`Attempting to ${isSigningUp ? 'sign up' : 'log in'} with:`, { email, password });
    if (email && password) {
      onLogin(); // Trigger the login state change in App.jsx
    } else {
      alert("Please enter both email and password.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-form">
        <h2>{isSigningUp ? 'Sign Up' : 'Login'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">{isSigningUp ? 'Create Account' : 'Login'}</button>
        </form>
        <p onClick={() => setIsSigningUp(!isSigningUp)}>
          {isSigningUp ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
        </p>
      </div>
    </div>
  );
}

export default LoginPage;