import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../../redux/actions/authActions'
import '../../styles/auth.css'

const Login = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const authError = useSelector(state => state.auth.error)

  const validateForm = () => {
    const newErrors = {}
    
    if (!credentials.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'Email is invalid'
    }
    
    if (!credentials.password) {
      newErrors.password = 'Password is required'
    }
    
    return newErrors
  }

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
    
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: ''
      })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const formErrors = validateForm()
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors)
      return
    }
    
    setIsLoading(true)
    const result = await dispatch(login(credentials))
    setIsLoading(false)
    
    if (result.success) {
      navigate('/dashboard')
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <i className="fas fa-chart-line"></i>
          <h1>Dashboard Pro</h1>
        </div>
        
        {authError && (
          <div className="error-message">
            {authError}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Login to Your Account</h2>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
            />
            {errors.email && (
              <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                {errors.email}
              </span>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your password"
            />
            {errors.password && (
              <span style={{ color: '#dc3545', fontSize: '0.875rem' }}>
                {errors.password}
              </span>
            )}
          </div>
          
          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%' }}
            disabled={isLoading}
          >
            {isLoading ? 'Logging in...' : 'Login'}
            <i className="fas fa-sign-in-alt"></i>
          </button>
          
          <div className="form-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/signup">Sign up</Link>
            </p>
            <p>
              <Link to="/reset-password">Forgot Password?</Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login