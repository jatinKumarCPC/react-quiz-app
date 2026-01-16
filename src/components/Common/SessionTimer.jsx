import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { logout } from '../../redux/actions/authActions';
import { useNavigate } from 'react-router-dom';

const SessionTimer = ({ timeoutMinutes = 10 }) => {
  const [timeLeft, setTimeLeft] = useState(timeoutMinutes * 60);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const tokenTimestamp = localStorage.getItem('tokenTimestamp');
    if (tokenTimestamp) {
      const elapsed = Math.floor((Date.now() - parseInt(tokenTimestamp)) / 1000);
      const remaining = timeoutMinutes * 60 - elapsed;
      setTimeLeft(Math.max(0, remaining));
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          dispatch(logout());
          navigate('/login');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [dispatch, navigate, timeoutMinutes]);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="session-timer">
      <i className="fas fa-clock"></i> Session: {formatTime(timeLeft)}
    </div>
  );
};

export default SessionTimer;