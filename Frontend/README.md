# Social Media Frontend Application

React frontend for the social media posting application with modern UI and responsive design.

## Features

- **Create Posts**: Upload images and add captions through an intuitive form
- **View Feed**: Browse all posts in a clean, responsive feed layout
- **Image Upload**: Drag and drop or file selection for image uploads
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Client-side Routing**: Smooth navigation between pages without page reloads
- **Error Handling**: User-friendly error messages and validation feedback

## Installation

1. Navigate to the Frontend directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3001](http://localhost:3001) in your browser

## Available Scripts

- `npm run dev` - Start development server on port 3001
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
src/
├── App.jsx              # Main application component with routing
├── main.jsx             # Application entry point
├── index.css           # Global styles
├── pages/              # Page components
│   ├── CreatePost.jsx  # Post creation form
│   └── Feed.jsx        # Post feed display
└── assets/             # Static assets
    └── react.svg       # React logo
```

## API Integration

The frontend communicates with the backend API at `http://localhost:3000`:

- **POST /create-post** - Create new posts with image upload
- **GET /posts** - Fetch all posts for the feed

## Dependencies

- **React 19**: Modern React framework
- **React Router DOM**: Client-side routing
- **Axios**: HTTP client for API requests
- **Vite**: Fast build tool and development server

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

This project uses Vite for fast development and building. The development server includes:

- Hot module replacement
- Proxy configuration for API requests
- Source maps for debugging