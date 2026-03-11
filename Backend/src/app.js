const express = require('express');
const multer = require('multer');
const uploadFile = require("./services/storage.service")
const postModel = require("./models/post.model")
const cors = require("cors")
const { ImageKit } = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: "private_ubWvuvmWQbPIsgBl9rrSTqLmMHY=",
    publicKey: "public_TEnetEwKI24hrLpG4pXiO051ODQ=",
    urlEndpoint: "https://ik.imagekit.io/wr0zbxinz"
})

const app = express();
app.use(cors())
app.use(express.json());

// Configure multer for image uploads
const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) {
            cb(null, true);
        } else {
            cb(new Error('Only image files are allowed!'), false);
        }
    }
})

// Create post endpoint
app.post('/create-post', upload.single("image"), async (req, res) => {
    try {
        // Validate required fields
        if (!req.file) {
            return res.status(400).json({
                message: "Image file is required"
            });
        }

        if (!req.body.caption || req.body.caption.trim().length === 0) {
            return res.status(400).json({
                message: "Caption is required"
            });
        }

        // Upload image to ImageKit
        const result = await uploadFile(req.file.buffer);

        // Create post in database
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption.trim()
        });

        return res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        console.error('Error creating post:', error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
});

// Get all posts endpoint
app.get("/posts", async (req, res) => {
    try {
        const posts = await postModel.find().sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });

    } catch (error) {
        console.error('Error fetching posts:', error);
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        });
    }
});

// Delete post endpoint
app.delete("/posts/:id", async (req, res) => {
    try {
        const postId = req.params.id

        // Find the post to get the image URL
        const post = await postModel.findById(postId)
        
        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            })
        }

        // Delete image from ImageKit
        if (post.image) {
            try {
                // Extract file ID from ImageKit URL
                const fileUrl = post.image
                const fileId = fileUrl.split('/').pop().split('?')[0]
                
                await imagekit.files.deleteFile(fileId)
                console.log(`Image deleted from ImageKit: ${fileId}`)
            } catch (imageError) {
                console.error('Error deleting image from ImageKit:', imageError)
                // Continue with post deletion even if image deletion fails
            }
        }

        // Delete post from database
        await postModel.findByIdAndDelete(postId)

        return res.status(200).json({
            message: "Post deleted successfully"
        })

    } catch (error) {
        console.error('Error deleting post:', error)
        return res.status(500).json({
            message: "Internal server error",
            error: error.message
        })
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        message: 'Server is running'
    });
});

module.exports = app;
