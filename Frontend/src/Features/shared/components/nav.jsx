import React, { useRef } from 'react'
import "../nav.scss"
import { useNavigate } from 'react-router'
import { useAuth } from '../../auth/Hooks/useAuth'

const Nav = () => {
    const navigate = useNavigate()
    const { user, handleUpdateProfilePic } = useAuth()
    const fileInputRef = useRef(null)

    const handleFileSelect = async (e) => {
        const file = e.target.files[0]
        if (file) {
            try {
                await handleUpdateProfilePic(file)
            } catch (err) {
                alert("Failed to update profile picture. Please try again.")
            }
        }
    }

    const currentProfilePic = user?.profilePic || user?.profilepic || "https://ik.imagekit.io/38tbxdabc/deafult%20img.webp"

    return (
        <div className="nav-bar">
            <p onClick={() => navigate("/")} style={{ cursor: 'pointer' }}>insta</p>

            <div className="nav-actions">
                <button className='button primary-button' onClick={() => navigate("/create-post")}>+ New Post</button>
                
                {user && (
                    <div 
                        className="profile-avatar-container" 
                        title="Click to change profile photo"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <img 
                            src={currentProfilePic} 
                            alt={user.username || "Profile"} 
                            className="nav-avatar"
                        />
                        <div className="avatar-overlay">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                                <circle cx="12" cy="13" r="4"></circle>
                            </svg>
                        </div>
                        <input 
                            type="file" 
                            accept="image/*" 
                            ref={fileInputRef} 
                            onChange={handleFileSelect} 
                            style={{ display: 'none' }} 
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default Nav