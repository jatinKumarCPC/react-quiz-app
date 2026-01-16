import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../redux/actions/authActions';
import ProfileModal from '../Profile/ProfileModal';

const Header = () => {
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [showProfileModal, setShowProfileModal] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.user);

  useEffect(() => {
    if (timeLeft <= 0) {
      dispatch(logout());
      navigate('/login');
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, dispatch, navigate]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <>
      <header className="header">
        <div className="logo">
          <i className="fas fa-chart-line"></i>
          <h1>Dashboard Pro</h1>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="session-timer">
            <i className="fas fa-clock"></i> {formatTime(timeLeft)}
          </div>
          
          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>Welcome, {user.name}</span>
              <button
                onClick={() => setShowProfileModal(true)}
                className="btn btn-sm btn-secondary"
                style={{ marginLeft: '1rem' }}
              >
                <i className="fas fa-user"></i> Profile
              </button>
            </div>
          )}
          
          <button onClick={handleLogout} className="btn btn-sm btn-danger">
            <i className="fas fa-sign-out-alt"></i> Logout
          </button>
        </div>
      </header>
      
      {showProfileModal && (
        <ProfileModal
          isOpen={showProfileModal}
          onClose={() => setShowProfileModal(false)}
        />
      )}
    </>
  );
};

export default Header;