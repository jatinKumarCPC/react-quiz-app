import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import ResetPassword from './components/Auth/ResetPassword';
import DashboardLayout from './components/Layout/DashboardLayout';
import ProtectedRoute from './components/Common/ProtectedRoute';
import HomeTab from './components/Dashboard/HomeTab';
import DataTab from './components/Dashboard/DataTab';
import QuizTab from './components/Dashboard/QuizTab';
import ManageDataTab from './components/Dashboard/ManageDataTab';
import QATab from './components/Dashboard/QATab';
import './App.css';

const App = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          <Route path="home" element={<HomeTab />} />
          <Route path="data" element={<DataTab />} />
          <Route path="quiz" element={<QuizTab />} />
          <Route path="manage" element={<ManageDataTab />} />
          <Route path="qa" element={<QATab />} />
        </Route>
      </Route>
      
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default App;