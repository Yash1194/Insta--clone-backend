import React, { useState } from 'react'
import { Link } from 'react-router'
import axios from "axios"

const Register = () => {
const [username, setUsername] = useState("")
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")

const handleSubmit = async (e) => {
  e.preventDefault();

}

  return (
    <main>
      <div className="form-container">
        <form onSubmit={(e)=>handleSubmit(e)}>
          <h1 className='title'>Register</h1>
          <input onInput={(e)=>{setUsername(e.target.value)}} type="text" placeholder='username'/>
          <input onInput={(e)=>{setEmail(e.target.value)}} type="email" placeholder='email'/>
          <input onInput={(e)=>{setPassword(e.target.value)}} type="password" placeholder='password'/>
          <button className='button primary-button' type='submit'>Register</button>
          <p>Already have an account? <Link className='toggleAuth' to="/login">Login</Link></p>
        </form>
      </div>
    </main>
  )
}

export default Register