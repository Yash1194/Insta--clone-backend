import React from 'react'
import "./styles/from.scss"
import { Link } from 'react-router'
import { useState } from 'react'
import axios from 'axios'

const Login = () => {
  const [username, setUsername] = useState()
  const [password, setPassword] = useState()

  async function handleSubmit(e){
    e.preventDefault()
    const res = await axios.post("http://localhost:3000/api/auth/login", {
    username,
    password,
  },{
    withCredentials: true,
  })
  .then((res)=>{
    console.log(res.data)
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