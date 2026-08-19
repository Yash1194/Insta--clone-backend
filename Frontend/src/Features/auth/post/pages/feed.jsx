import React, { useEffect } from 'react'
import Post from '../components/post'
import '../style/feed.scss'
import { usePost } from '../hooks/use.post'

const Feed = () => {
  const { feed, loading, handleGetFeed } = usePost()

  useEffect(() => {
    handleGetFeed()
  }, [])

  if (loading) {
    return (
      <main>
        <h1>feed is Loading...</h1>
      </main>
    )
  }

  if (!feed || feed.length === 0) {
    return (
      <main>
        <h1>No posts found</h1>
      </main>
    )
  }

  return (
    <main className='feed-page'>
      <div className='feed'>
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