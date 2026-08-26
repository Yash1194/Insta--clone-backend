import React, { useEffect, useState } from 'react'
import Post from '../components/post'
import '../style/feed.scss'
import { usePost } from '../hooks/use.post'
import Nav from '../../../shared/components/nav'
import { useFollow } from '../../Hooks/useFollow'
import { useAuth } from '../../Hooks/useAuth'
import { useNavigate } from 'react-router'

const Feed = () => {
  const navigate = useNavigate()
  const { feed, loading, handleGetFeed } = usePost()
  const { user: currentUser } = useAuth()

  const {
    otherUsers,
    followers,
    followees,
    handleOtherUsers,
    handleFollowers,
    handleFollowees,
    handleFollow,
    handleUnfollow
  } = useFollow()

  const [showFollowList, setShowFollowList] = useState(null)
  const [showOtherUsers, setShowOtherUsers] = useState(true)

  const currentUserId = currentUser?._id || currentUser?.id

  useEffect(() => {
    handleGetFeed()
  }, [])

  useEffect(() => {
    handleOtherUsers()
  }, [])

  console.log(otherUsers)

  if (loading && !feed) {
    return (
      <main>
        <h1>feed is Loading...</h1>
      </main>
    )
  }

  if (!feed || feed.length === 0) {
    return (
      <main>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.25rem' }}>
          <h1>No posts found</h1>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="button primary-button" onClick={() => navigate('/login')}>
              Login
            </button>
            <button className="button primary-button" onClick={() => navigate('/register')}>
              Register
            </button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className='feed-page'>
      <Nav />

      <div className='feed'>

        {/* Followers / Following */}
        <div className="follow-actions">

          <button
            onClick={() => {
              if (showFollowList === "followers") {
                setShowFollowList(null)
              } else {
                setShowFollowList("followers")
                if (currentUserId) {
                  handleFollowers(currentUserId)
                }
              }
            }}
          >
            Followers
          </button>

          <button
            onClick={() => {
              if (showFollowList === "following") {
                setShowFollowList(null)
              } else {
                setShowFollowList("following")
                if (currentUserId) {
                  handleFollowees(currentUserId)
                }
              }
            }}
          >
            Following
          </button>

          {/* Followers List */}
          {showFollowList === "followers" && (
            <div>
              <h3>Followers</h3>

              {followers.map((follow) => (
                <div key={follow._id}>
                  <p>{follow.follower?.username}</p>
                </div>
              ))}
            </div>
          )}

          {/* Following List */}
          {showFollowList === "following" && (
            <div>
              <h3>Following</h3>

              {followees.map((follow) => (
                <div key={follow._id}>
                  <p>{follow.followee?.username}</p>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Other Users */}
        <div className="other-user">
          <div className="other-user-header" onClick={() => setShowOtherUsers(prev => !prev)}>
            <h3>Suggested Users</h3>
            <span className="toggle-icon">{showOtherUsers ? "Hide" : "Show All"}</span>
          </div>

          {showOtherUsers && (
            <div className="users-list">
              {otherUsers.map((user) => (
                <div key={user._id} className="user-row">
                  <div className="user-info-left">
                    <div className="avatar-circle">
                      <img
                        src={user.profilePic || user.profilepic || "https://ik.imagekit.io/38tbxdabc/deafult%20img.webp"}
                        alt={user.username}
                      />
                    </div>
                    <div className="user-name-details">
                      <p className="username">{user.username}</p>
                      <span className="user-subtitle">Suggested for you</span>
                    </div>
                  </div>

                  <button
                    className={user.isFollowing ? "following-btn" : "follow-btn"}
                    onClick={() =>
                      user.isFollowing
                        ? handleUnfollow(user._id)
                        : handleFollow(user._id)
                    }
                  >
                    {user.isFollowing ? "Unfollow" : "Follow"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Posts */}
        <div className='posts'>
          {feed.map((post) => (
            <Post
              key={post._id}
              user={post.user}
              post={post}
            />
          ))}
        </div>

      </div>
    </main>
  )
}

export default Feed