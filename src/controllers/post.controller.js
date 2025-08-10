const postModel = require('../models/post.model');
const generateCaption = require('../service/ai.service');
const { uploadFile } = require('../service/storage.service');
const { v4: uuidv4 } = require('uuid');

async function createPostController(req, res) {
    const file = req.file; // multer se image file mil rahi hai
    console.log("File received:", file);

    const base64ImageFile = new Buffer.from(file.buffer).toString('base64'); // image ko base64 me convert karna hai
    
    const caption = await generateCaption(base64ImageFile); // AI se caption generate karna hai
    const result = await uploadFile(file.buffer, `${uuidv4()}`); // image ko upload karna hai

    res.json({
        caption,
        result
    })
}

module.exports = {
    createPostController
}