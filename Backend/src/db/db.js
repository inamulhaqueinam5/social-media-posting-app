require("dotenv").config();
const mongoose = require("mongoose");

async function connectDB() {
    try {
        const mongoUri = process.env.MONGO_URI || "mongodb+srv://inam:inaminaminam@cluster0.n5eqbxr.mongodb.net/social-media-app";
        
        await mongoose.connect(mongoUri, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("✅ Connected to MongoDB successfully");
        
        // Handle connection events
        mongoose.connection.on('error', (err) => {
            console.error('❌ MongoDB connection error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log('⚠️  MongoDB disconnected');
        });

    } catch (error) {
        console.error('❌ Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
}

module.exports = connectDB;
