import React from 'react'
import "../nav.scss"
import { useNavigate } from 'react-router'

const nav = () => {
    const navigate = useNavigate()
  return (
    <div className="nav-bar">
        <p>insta</p>
        <button className='button primary-button' onClick={() => navigate("/create-post")}>New Post</button>
    </div>
  )
}

export default nav