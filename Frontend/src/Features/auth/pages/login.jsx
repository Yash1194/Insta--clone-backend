import "./styles/from.scss"
import { Link, useNavigate } from "react-router"
import { useState } from "react"
import { useAuth } from "../Hooks/useAuth"

const Login = ()=> {
  const {user,loading,handleLogin} = useAuth()
  const [username, setUsername] = useState()
  const [password, setPassword] = useState()

 
  const navigate = useNavigate();
  if(loading){
      return (
        <h1>Loading...</h1>
      )
    }
  
async function handleSubmit(e) {
  e.preventDefault();

  try {
    console.log("LOGIN START");

    await handleLogin(username, password);

    console.log("NAVIGATING");

    navigate("/");
  } catch (err) {
    console.log("LOGIN FAILED:", err);
  }
}

  return (
   
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={(e)=>handleSubmit(e)}>
                <input type="text" placeholder='username' onInput={(e)=>{setUsername(e.target.value)}}/>
                <input type="password" placeholder='password' onInput={(e)=>{setPassword(e.target.value)}}/>
                <button className="button primary-button" type='submit'>Login</button>
                <p>Don't have an account? <Link className='toggleAuth' to="/register">Register</Link></p>

            </form>
        </div>
    </main>
  )
}

export default Login