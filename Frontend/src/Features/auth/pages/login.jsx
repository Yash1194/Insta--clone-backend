import "./styles/from.scss"
import { Link, useNavigate } from "react-router"
import { useState } from "react"
import { useAuth } from "../Hooks/useAuth"

const Login = ()=> {
  const {user,loading,handleLogin} = useAuth()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const navigate = useNavigate();

  if(loading){
      return (
        <main><h1>Loading...</h1></main>
      )
  }
  
async function handleSubmit(e) {
  e.preventDefault();
  setError("");

  if (!username || !password) {
    setError("Please enter your username/email and password.");
    return;
  }

  try {
    await handleLogin(username, password);
    navigate("/");
  } catch (err) {
    console.log("LOGIN FAILED:", err);
    const errMsg = err.response?.data?.message || err.message || "Login failed. Please check your credentials.";
    setError(errMsg);
  }
}

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            {error && <p style={{ color: '#ef4444', textStyle: 'center', fontSize: '0.88rem', margin: '0 0 0.5rem 0' }}>{error}</p>}
            <form onSubmit={(e)=>handleSubmit(e)}>
                <input 
                  type="text" 
                  placeholder='username or email' 
                  value={username}
                  onChange={(e)=>{setUsername(e.target.value)}}
                />
                
                <div style={{ position: 'relative', width: '100%' }}>
                  <input 
                    type={showPassword ? "text" : "password"} 
                    placeholder='password' 
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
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

                <button className="button primary-button" type='submit'>Login</button>
                <p>Don't have an account? <Link className='toggleAuth' to="/register">Register</Link></p>
            </form>
        </div>
    </main>
  )
}

export default Login