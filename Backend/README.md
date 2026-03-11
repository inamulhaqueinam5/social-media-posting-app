# Social Media Posting API

Backend API for the social media posting application built with Node.js, Express, and MongoDB.

## Features

- **Post Creation**: Upload images and create posts with captions
- **Post Retrieval**: Fetch all posts with pagination support
- **Image Storage**: Integrated with ImageKit for cloud image storage
- **Database**: MongoDB with Mongoose ODM
- **File Upload**: Multer middleware for handling image uploads
- **Error Handling**: Comprehensive error handling and validation

## API Endpoints

### POST /create-post
Create a new post with an image and caption.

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
    "createdAt": "2023-01-01T00:00:00.000Z",
    "updatedAt": "2023-01-01T00:00:00.000Z"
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
      "createdAt": "2023-01-01T00:00:00.000Z",
      "updatedAt": "2023-01-01T00:00:00.000Z"
    }
  ]
}
```

### GET /health
Health check endpoint to verify server status.

## Installation

1. Clone the repository
2. Navigate to the Backend directory
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file with your configuration
5. Start the server:
   ```bash
   node server.js
   ```

## Environment Variables

- `MONGO_URI`: MongoDB connection string
- `IMAGEKIT_PRIVATE_KEY`: ImageKit private key
- `IMAGEKIT_PUBLIC_KEY`: ImageKit public key
- `IMAGEKIT_URL_ENDPOINT`: ImageKit URL endpoint

## Dependencies

- **Express**: Web framework
- **Mongoose**: MongoDB ODM
- **Multer**: File upload middleware
- **ImageKit**: Cloud image storage
- **CORS**: Cross-origin resource sharing
- **Dotenv**: Environment variable management