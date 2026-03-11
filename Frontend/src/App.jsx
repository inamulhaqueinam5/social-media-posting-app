import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import CreatePost from './pages/CreatePost.jsx'
import Feed from './pages/Feed.jsx'
import './index-mobile.css'

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <Router>
      <div className="app-container">
        <nav className="main-nav">
          <div className="nav-brand">
            <h1>SocialPost</h1>
          </div>
          
          {/* Mobile Hamburger Menu */}
          <button 
            className="mobile-menu-btn"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <div className={`nav-links ${isMenuOpen ? 'mobile-menu-open' : ''}`}>
            <Link to="/feed" className="nav-link" onClick={closeMenu}>Feed</Link>
            <Link to="/create-post" className="nav-link btn-primary" onClick={closeMenu}>Create Post</Link>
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
