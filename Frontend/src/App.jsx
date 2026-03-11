import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import CreatePost from './pages/CreatePost.jsx'
import Feed from './pages/Feed.jsx'

const App = () => {
  return (
    <Router>
      <div className="app-container">
        <nav className="main-nav">
          <div className="nav-brand">
            <h1>SocialPost</h1>
          </div>
          <div className="nav-links">
            <Link to="/feed" className="nav-link">Feed</Link>
            <Link to="/create-post" className="nav-link btn-primary">Create Post</Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path='/' element={<Feed />} />
            <Route path='/create-post' element={<CreatePost />} />
            <Route path='/feed' element={<Feed />} />
          </Routes>
        </main>
        
        <footer className="main-footer">
          <p>&copy; 2024 SocialPost App. Built with React & Express.</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
