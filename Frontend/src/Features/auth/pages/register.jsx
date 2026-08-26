import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import axios from "axios"
import { useAuth } from '../Hooks/useAuth';

const Register = () => {

const { loading, handleRegister } = useAuth();

const [username, setUsername] = useState("")
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [showPassword, setShowPassword] = useState(false)
const [error, setError] = useState("")
const navigate = useNavigate()  

const handleSubmit = async (e) => {
  e.preventDefault();
  setError("");

  if (!username || !email || !password) {
    setError("Please fill in all required fields (username, email, password).");
    return;
  }

  try {
    await handleRegister(username, email, password);
    navigate("/");
  } catch (err) {
    console.log("REGISTER FAILED:", err);
    const errMsg = err.response?.data?.message || err.message || "Registration failed. Please try again.";
    setError(errMsg);
  }
}

if (loading) {
  return (<main><h1>Loading...</h1></main>)
}

return (
  <main>
    <div className="form-container">
      {error && <p style={{ color: '#ef4444', textAlign: 'center', fontSize: '0.88rem', margin: '0 0 0.5rem 0' }}>{error}</p>}
      <form onSubmit={(e)=>handleSubmit(e)}>
        <h1 className='title'>Register</h1>
        <input 
          onChange={(e)=>{setUsername(e.target.value)}}
          value={username}
          type="text" 
          name='username' 
          id='username' 
          placeholder='username'
        />
        <input 
          onChange={(e)=>{setEmail(e.target.value)}}
          value={email}
          type="email" 
          name='email' 
          id='email' 
          placeholder='email'
        />
        
        <div style={{ position: 'relative', width: '100%' }}>
          <input 
            onChange={(e)=>{setPassword(e.target.value)}} 
            value={password}
            type={showPassword ? "text" : "password"} 
            name='password' 
            id='password' 
            placeholder='password'
            style={{ width: '100%', paddingRight: '2.5rem' }}
          />
          <button
            type="button"
            onClick={() => setShowPassword(prev => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            style={{
              position: 'absolute',
              right: '0.75rem',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: '#9ca3af',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: 0
            }}
          >
            {showPassword ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            )}
          </button>
        </div>

        <button className='button primary-button' type='submit'>Register</button>
        <p>Already have an account? <Link className='toggleAuth' to="/login">Login</Link></p>
      </form>
    </div>
  </main>
)
}

export default Register