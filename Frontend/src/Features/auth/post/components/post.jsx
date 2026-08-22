import React from 'react'
import { usePost } from '../hooks/use.post'


const Post = ({ user, post }) => {
  const { loading, handleLike, handleUnlike } = usePost()
  return (
    <div className="post">
      {/* User Header */}
      <div className='user'>
        <div className='avatar-wrapper'>
          <img
            src={user.profilepic}
            alt=" "
          />
        </div>
        <div className='user-info'>
          <p className='username'>{user.username}</p>

        </div>
        <button className='more-btn' aria-label="More options">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5" cy="12" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="19" cy="12" r="2" />
          </svg>
        </button>
      </div>

      {/* Main Image */}
      <div className='image'>
        <img
          src={post.imageUrl}
          alt=""
        />
      </div>

      {/* Action Icons Bar */}
      <div className="icons">
        <div className="left-icons">
          <button aria-label="Like">
            <svg

              className={post.isLiked ? "liked" : ""}
              onClick={() =>
                post.isLiked
                  ? handleUnlike(post._id)
                  : handleLike(post._id)
              }
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.72-8.72 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <button aria-label="Comment">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
            </svg>
          </button>
          <button aria-label="Share">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
        <div className="right-icons">
          <button aria-label="Bookmark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Likes Count */}
      <div className='likes'>
        <p>{post.likeCount ?? 0} likes</p>
      </div>

      {/* Caption */}
      <div className='caption'>
        <p>
          {post.caption}
        </p>
      </div>

    </div>
  )
}

export default Post
