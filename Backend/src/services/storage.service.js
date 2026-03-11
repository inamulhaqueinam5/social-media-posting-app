const { ImageKit } = require("@imagekit/nodejs")

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
})

async function uploadFile(buffer) {
    try {
        if (!buffer || buffer.length === 0) {
            throw new Error('Invalid file buffer');
        }

        const fileName = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}.jpg`;
        
        const result = await imagekit.files.upload({
            file: buffer.toString("base64"),
            fileName: fileName,
            folder: "/social-media-posts"
        })

        if (!result || !result.url) {
            throw new Error('Failed to upload image to ImageKit');
        }

        return result;
    } catch (error) {
        console.error('Error uploading file to ImageKit:', error);
        throw new Error(`Image upload failed: ${error.message}`);
    }
}

module.exports = uploadFile;
