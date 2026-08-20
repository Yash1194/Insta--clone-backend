import React, { useEffect } from 'react'
import Post from '../components/post'
import '../style/feed.scss'
import { usePost } from '../hooks/use.post'
import Nav from '../../../shared/components/nav'
const Feed = () => {
  const { feed, loading, handleGetFeed } = usePost()

  useEffect(() => {
    handleGetFeed()
  }, [])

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
        <h1>No posts found</h1>
      </main>
    )
  }

  return (
    <main className='feed-page'>
      <Nav />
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