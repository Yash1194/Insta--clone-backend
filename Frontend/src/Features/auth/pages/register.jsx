import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import axios from "axios"
import { useAuth } from '../Hooks/useAuth';

const Register = () => {



const{loading,handleRegister}=useAuth();

const [username, setUsername] = useState("")
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const navigate = useNavigate()  
const handleSubmit = async (e) => {
  e.preventDefault();
 
  await handleRegister(username,email,password)
  navigate("/")
}
 if(loading){
    return(<main><h1>Loading...</h1></main>)
  }


  return (
    <main>
      <div className="form-container">
        <form onSubmit={(e)=>handleSubmit(e)}>
          <h1 className='title'>Register</h1>
          <input onChange={(e)=>{setUsername(e.target.value)}}
           type="text" name='username' id='username' placeholder='username'/>
          <input onChange={(e)=>{setEmail(e.target.value)}}
           type="email" name='email' id='email' placeholder='email'/>
          <input onChange={(e)=>{setPassword(e.target.value)}} 
          type="password" name='password' id='password' placeholder='password'/>
          <button className='button primary-button' type='submit'>Register</button>
          <p>Already have an account? <Link className='toggleAuth' to="/login">Login</Link></p>
        </form>
      </div>
    </main>
  )
}

export default Register