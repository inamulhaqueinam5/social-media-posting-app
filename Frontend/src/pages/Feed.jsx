import React, { useState, useEffect } from 'react'
import axios from "axios"

const Feed = () => {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [deletingPostId, setDeletingPostId] = useState(null)
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        setLoading(true)
        setError('')
        
        try {
            const backendUrl = process.env.REACT_APP_API_URL || "http://localhost:3000";
            const response = await axios.get(`${backendUrl}/posts`)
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

    const handleDeletePost = async (postId) => {
        setDeletingPostId(postId)
        setShowDeleteConfirm(null)
        
        try {
            const backendUrl = process.env.REACT_APP_API_URL || "http://localhost:3000";
            await axios.delete(`${backendUrl}/posts/${postId}`)
            setPosts(posts.filter(post => post._id !== postId))
        } catch (err) {
            console.error('Error deleting post:', err)
            setError('Failed to delete post. Please try again.')
        } finally {
            setDeletingPostId(null)
        }
    }

    const confirmDelete = (postId) => {
        setShowDeleteConfirm(postId)
    }

    const cancelDelete = () => {
        setShowDeleteConfirm(null)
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
                                    <button 
                                        className="delete-btn"
                                        onClick={() => confirmDelete(post._id)}
                                        disabled={deletingPostId === post._id}
                                    >
                                        {deletingPostId === post._id ? 'Deleting...' : 'Delete'}
                                    </button>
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

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Confirm Delete</h3>
                        <p>Are you sure you want to delete this post? This action cannot be undone.</p>
                        <div className="modal-actions">
                            <button 
                                className="btn-confirm"
                                onClick={() => handleDeletePost(showDeleteConfirm)}
                                disabled={deletingPostId === showDeleteConfirm}
                            >
                                {deletingPostId === showDeleteConfirm ? 'Deleting...' : 'Delete'}
                            </button>
                            <button 
                                className="btn-cancel"
                                onClick={cancelDelete}
                                disabled={deletingPostId === showDeleteConfirm}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Feed
