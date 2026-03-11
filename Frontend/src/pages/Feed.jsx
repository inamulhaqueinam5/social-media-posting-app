import React, { useState, useEffect } from 'react'
import axios from "axios"

const Feed = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        setLoading(true)
        setError('')
        
        try {
            const response = await axios.get("http://localhost:3000/posts")
            setPosts(response.data.posts)
        } catch (err) {
            console.error('Error fetching posts:', err)
            setError('Failed to load posts. Please try again later.')
        } finally {
            setLoading(false)
        }
    }

    const handleRetry = () => {
        fetchPosts()
    }

    if (loading) {
        return (
            <section className='feed-section'>
                <div className="loading-container">
                    <div className="loading-spinner"></div>
                    <p>Loading posts...</p>
                </div>
            </section>
        )
    }

    return (
        <section className='feed-section'>
            <h1>Recent Posts</h1>
            
            {error && (
                <div className="error-message">
                    {error}
                    <button onClick={handleRetry} className="retry-button">
                        Try Again
                    </button>
                </div>
            )}

            {posts.length > 0 ? (
                <div className="posts-grid">
                    {posts.map((post) => (
                        <div key={post._id} className='post-card'>
                            <div className="post-image-container">
                                <img 
                                    src={post.image} 
                                    alt={post.caption} 
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.src = 'https://via.placeholder.com/400x300?text=Image+Not+Available'
                                    }}
                                />
                            </div>
                            <div className="post-content">
                                <p className="post-caption">{post.caption}</p>
                                <div className="post-meta">
                                    <span className="post-date">
                                        {new Date(post.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="empty-state">
                    <div className="empty-icon">📸</div>
                    <h2>No posts yet</h2>
                    <p>Be the first to create a post! <a href="/create-post">Create your first post</a></p>
                </div>
            )}
        </section>
    )
}

export default Feed
