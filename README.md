# Social Media Posting Application

A complete full-stack social media application for creating and sharing image posts. Built with React frontend and Node.js/Express backend.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-404d59?style=for-the-badge)
![MongoDB](https://img.shields.io/badge/MongoDB-4ea94b?style=for-the-badge&logo=mongodb&logoColor=white)
![Vite](https://img.shields.io/badge/vite-bb342f?style=for-the-badge&logo=vite&logoColor=white)

## 🚀 Features

### Backend API
- **Post Management**: Create and retrieve posts with images and captions
- **Image Upload**: Secure file upload with ImageKit integration
- **Database**: MongoDB with Mongoose ODM for data persistence
- **Validation**: Comprehensive input validation and error handling
- **RESTful API**: Clean, documented API endpoints

### Frontend Application
- **Modern UI**: Beautiful, responsive design with gradients and animations
- **User Experience**: Loading states, error handling, and smooth interactions
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Client-side Routing**: Smooth navigation without page reloads
- **Form Validation**: Real-time validation with helpful feedback

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern React framework
- **Vite**: Fast build tool and development server
- **React Router DOM**: Client-side routing
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with animations and responsive design

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **Multer**: File upload middleware
- **ImageKit**: Cloud image storage
- **CORS**: Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- ImageKit account

### Backend Setup
1. Navigate to the Backend directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with your configuration:
   ```env
   MONGO_URI=your_mongodb_connection_string
   IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
   IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
   IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
   ```

4. Start the server:
   ```bash
   node server.js
   ```

   Server will run on `http://localhost:3000`

### Frontend Setup
1. Navigate to the Frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   Application will run on `http://localhost:3001`

## 🏗️ Project Structure

```
social-media-posting-app/
├── Backend/                    # Node.js/Express backend
│   ├── src/
│   │   ├── app.js             # Main Express application
│   │   ├── server.js          # Server entry point
│   │   ├── db/
│   │   │   └── db.js          # Database connection
│   │   ├── models/
│   │   │   └── post.model.js  # Post data model
│   │   └── services/
│   │       └── storage.service.js # Image upload service
│   ├── package.json
│   └── README.md
├── Frontend/                   # React frontend
│   ├── src/
│   │   ├── App.jsx            # Main application component
│   │   ├── main.jsx           # Application entry point
│   │   ├── index.css          # Global styles
│   │   ├── pages/
│   │   │   ├── CreatePost.jsx # Post creation form
│   │   │   └── Feed.jsx       # Post feed display
│   │   └── assets/
│   ├── package.json
│   ├── vite.config.js         # Vite configuration
│   └── README.md
├── .gitignore
└── README.md                  # This file
```

## 🌐 API Endpoints

### POST /create-post
Create a new post with image upload.

**Request:**
- Content-Type: multipart/form-data
- Fields:
  - `image`: Image file (required, max 5MB)
  - `caption`: Text caption (required, max 500 characters)

**Response:**
```json
{
  "message": "Post created successfully",
  "post": {
    "_id": "post_id",
    "image": "https://ik.imagekit.io/...",
    "caption": "Your caption here",
    "createdAt": "2023-01-01T00:00:00.000Z"
  }
}
```

### GET /posts
Retrieve all posts sorted by creation date.

**Response:**
```json
{
  "message": "Posts fetched successfully",
  "posts": [
    {
      "_id": "post_id",
      "image": "https://ik.imagekit.io/...",
      "caption": "Your caption here",
      "createdAt": "2023-01-01T00:00:00.000Z"
    }
  ]
}
```

### GET /health
Health check endpoint.

## 🎨 Screenshots

### Create Post Page
![Create Post](https://via.placeholder.com/800x450?text=Create+Post+Page)

### Feed Page
![Feed Page](https://via.placeholder.com/800x450?text=Feed+Page)

## 🔧 Development

### Available Scripts

**Backend:**
- `node server.js` - Start the development server

**Frontend:**
- `npm run dev` - Start development server on port 3001
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Environment Variables

**Backend (.env):**
- `MONGO_URI`: MongoDB connection string
- `IMAGEKIT_PRIVATE_KEY`: ImageKit private key
- `IMAGEKIT_PUBLIC_KEY`: ImageKit public key
- `IMAGEKIT_URL_ENDPOINT`: ImageKit URL endpoint

## 🚀 Deployment

### Backend Deployment
1. Deploy to any Node.js hosting platform (Heroku, AWS, DigitalOcean, etc.)
2. Set environment variables
3. Ensure MongoDB connection is accessible

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy static files to any hosting platform (Netlify, Vercel, AWS S3, etc.)
3. Configure environment variables if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - Frontend library
- [Express.js](https://expressjs.com/) - Backend framework
- [MongoDB](https://www.mongodb.com/) - Database
- [ImageKit](https://imagekit.io/) - Image storage and optimization
- [Vite](https://vitejs.dev/) - Build tool

## 📞 Support

For support, email inamulhaqueinam5@gmail.com or create an issue on GitHub.

---

**Made with ❤️ by [inamulhaqueinam5](https://github.com/inamulhaqueinam5)**