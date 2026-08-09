import "./styles/from.scss"
import { Link } from 'react-router'
import { useState } from 'react'
import {useAuth} from "../Hooks/useAuth"
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState()
  const [password, setPassword] = useState()

  const {handleLogin,loading} = useAuth()
  const navigate = useNavigate();
  if(loading){
      return (
        <h1>Loading...</h1>
      )
    }
  
  async function handleSubmit(e){
    e.preventDefault()
    
    handleLogin(username,password)
    .then(res=>{
      console.log(res)
      navigate("/")


    
    })
    
   
  }

  return (
   
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={(e)=>handleSubmit(e)}>
                <input type="text" placeholder='username' onInput={(e)=>{setUsername(e.target.value)}}/>
                <input type="password" placeholder='password' onInput={(e)=>{setPassword(e.target.value)}}/>
                <button type='submit'>Login</button>
                <p>Don't have an account? <Link className='toggleAuth' to="/register">Register</Link></p>

            </form>
        </div>
    </main>
  )
}

export default Login