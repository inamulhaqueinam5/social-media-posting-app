const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    image: {
        type: String,
        required: [true, 'Image URL is required'],
        trim: true
    },
    caption: {
        type: String,
        required: [true, 'Caption is required'],
        trim: true,
        maxlength: [500, 'Caption cannot exceed 500 characters']
    }
}, {
    timestamps: true // Adds createdAt and updatedAt fields
});

// Index for better query performance
postSchema.index({ createdAt: -1 });

const postModel = mongoose.model("Post", postSchema);

module.exports = postModel;
