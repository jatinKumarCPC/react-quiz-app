import * as actionTypes from '../constants/actionTypes';

const initialState = {
  isAuthenticated: false,
  token: null,
  user: null,
  loading: false,
  error: null,
  success: null
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.LOGIN_REQUEST:
    case actionTypes.SIGNUP_REQUEST:
    case actionTypes.UPDATE_PROFILE_REQUEST:
    case actionTypes.RESET_PASSWORD_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        success: null
      };
      
    case actionTypes.LOGIN_SUCCESS:
      return {
        ...state,
        isAuthenticated: true,
        token: action.payload.token,
        user: action.payload.user,
        loading: false,
        error: null
      };
      
    case actionTypes.SIGNUP_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        success: 'Account created successfully! Please login.'
      };
      
    case actionTypes.UPDATE_PROFILE_SUCCESS:
      return {
        ...state,
        user: action.payload,
        loading: false,
        error: null,
        success: 'Profile updated successfully!'
      };
      
    case actionTypes.RESET_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        success: 'Password reset instructions sent to your email.'
      };
      
    case actionTypes.LOGIN_FAILURE:
    case actionTypes.SIGNUP_FAILURE:
    case actionTypes.UPDATE_PROFILE_FAILURE:
    case actionTypes.RESET_PASSWORD_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        success: null
      };
      
    case actionTypes.LOGOUT:
      return {
        ...initialState
      };
      
    default:
      return state;
  }
};

export default authReducer;