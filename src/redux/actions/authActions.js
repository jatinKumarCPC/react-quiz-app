import * as actionTypes from '../constants/actionTypes';
import { loginUser, signupUser, updateProfile, resetPassword } from '../../services/authService';
import { setToken, removeToken, getToken } from '../../utils/storage';

export const login = (credentials) => async (dispatch) => {
  dispatch({ type: actionTypes.LOGIN_REQUEST });
  
  try {
    const response = await loginUser(credentials);
    const { token, user } = response.data;
    
    setToken(token);
    
    dispatch({
      type: actionTypes.LOGIN_SUCCESS,
      payload: { token, user }
    });
    
    // Set auto logout timer (10 minutes)
    setTimeout(() => {
      dispatch(logout());
    }, 10 * 60 * 1000);
    
    return { success: true, user };
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Login failed';
    dispatch({
      type: actionTypes.LOGIN_FAILURE,
      payload: errorMessage
    });
    return { success: false, error: errorMessage };
  }
};

export const signup = (userData) => async (dispatch) => {
  dispatch({ type: actionTypes.SIGNUP_REQUEST });
  
  try {
    const response = await signupUser(userData);
    
    dispatch({
      type: actionTypes.SIGNUP_SUCCESS,
      payload: response.data
    });
    
    return { success: true };
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Signup failed';
    dispatch({
      type: actionTypes.SIGNUP_FAILURE,
      payload: errorMessage
    });
    return { success: false, error: errorMessage };
  }
};

export const logout = () => (dispatch) => {
  removeToken();
  dispatch({ type: actionTypes.LOGOUT });
  
  // Clear any stored quiz data
  localStorage.removeItem('quizAnswers');
  localStorage.removeItem('quizProgress');
};

export const updateUserProfile = (userData) => async (dispatch) => {
  dispatch({ type: actionTypes.UPDATE_PROFILE_REQUEST });
  
  try {
    const token = getToken();
    if (!token) {
      throw new Error('No authentication token found');
    }
    
    const response = await updateProfile(userData, token);
    
    dispatch({
      type: actionTypes.UPDATE_PROFILE_SUCCESS,
      payload: response.data.user
    });
    
    return { success: true };
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Profile update failed';
    dispatch({
      type: actionTypes.UPDATE_PROFILE_FAILURE,
      payload: errorMessage
    });
    return { success: false, error: errorMessage };
  }
};

export const resetUserPassword = (email) => async (dispatch) => {
  dispatch({ type: actionTypes.RESET_PASSWORD_REQUEST });
  
  try {
    const response = await resetPassword(email);
    
    dispatch({
      type: actionTypes.RESET_PASSWORD_SUCCESS,
      payload: response.data
    });
    
    return { success: true };
  } catch (error) {
    const errorMessage = error.response?.data?.message || error.message || 'Password reset failed';
    dispatch({
      type: actionTypes.RESET_PASSWORD_FAILURE,
      payload: errorMessage
    });
    return { success: false, error: errorMessage };
  }
};

// Check if user is already logged in
export const checkAuthStatus = () => (dispatch) => {
  const token = getToken();
  if (token) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    dispatch({
      type: actionTypes.LOGIN_SUCCESS,
      payload: { token, user }
    });
  }
};