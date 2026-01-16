import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth.css';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email) {
      setError('Email is required');
      return;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Email is invalid');
      return;
    }
    
    // Simulate API call
    setError('');
    setIsSubmitted(true);
    
    // result with real api
    setTimeout(() => {
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <i className="fas fa-chart-line"></i>
          <h1>Reset Password</h1>
        </div>
        
        {isSubmitted ? (
          <div className="auth-form">
            <div className="success-message">
              <i className="fas fa-check-circle"></i>
              <p>Password reset instructions have been sent to your email.</p>
            </div>
            <div className="form-footer">
              <Link to="/login" className="btn btn-primary">
                Back to Login
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form">
            <h2>Reset Your Password</h2>
            
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                placeholder="Enter your email"
              />
            </div>
            
            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              Send Reset Instructions
              <i className="fas fa-paper-plane"></i>
            </button>
            
            <div className="form-footer">
              <p>
                Remember your password?{' '}
                <Link to="/login">Login</Link>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;