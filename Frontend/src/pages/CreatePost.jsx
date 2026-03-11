import React, { useState } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"

const CreatePost = () => {
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [error, setError] = useState('')
    const [success, setSuccess] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setSuccess(false)
        
        const formData = new FormData(e.target)
        
        // Validate form data
        const image = formData.get('image')
        const caption = formData.get('caption')
        
        if (!image) {
            setError('Please select an image file')
            return
        }
        
        if (!caption || caption.trim().length === 0) {
            setError('Please enter a caption')
            return
        }

        setIsSubmitting(true)

        try {
            const backendUrl = process.env.REACT_APP_API_URL || "http://localhost:3000";
            const response = await axios.post(`${backendUrl}/create-post`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            })

            setSuccess(true)
            // Reset form
            e.target.reset()
            
            // Navigate to feed after a short delay
            setTimeout(() => {
                navigate("/feed")
            }, 1500)

        } catch (err) {
            console.error('Error creating post:', err)
            if (err.response?.data?.message) {
                setError(err.response.data.message)
            } else {
                setError('Failed to create post. Please try again.')
            }
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className='create-post-section'>
            <h1>Create Post</h1>
            
            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}
            
            {success && (
                <div className="success-message">
                    Post created successfully! Redirecting to feed...
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="image">Upload Image</label>
                    <input 
                        type="file" 
                        id="image"
                        name="image" 
                        accept="image/*" 
                        required 
                    />
                    <span className="hint">Maximum file size: 5MB</span>
                </div>
                
                <div className="form-group">
                    <label htmlFor="caption">Caption</label>
                    <input 
                        type="text" 
                        id="caption"
                        name='caption' 
                        placeholder='Enter a caption for your post...' 
                        maxLength="500"
                        required 
                    />
                    <span className="hint">Maximum 500 characters</span>
                </div>
                
                <button type='submit' disabled={isSubmitting}>
                    {isSubmitting ? 'Creating Post...' : 'Create Post'}
                </button>
            </form>
        </section>
    )
}

export default CreatePost
