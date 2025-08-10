const ImageKit = require('imagekit');

const imagekit = new ImageKit({
    publicKey: process.env.IMAGE_PUBLIC_KEY,
    privateKey: process.env.IMAGE_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
});

async function uploadFile(file,filename) {
    const response = await imagekit.upload({
        file: file, // base64 string or file object
        fileName: filename, // required
})
    return response;
}

module.exports = {
    uploadFile
};