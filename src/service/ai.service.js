const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});


async function generateCaption(base64ImageFile) {
    const contents = [
        {
            inlineData: {
            mimeType: "image/jpeg",
            data: base64ImageFile,
            },
        },
        { text: "Caption this image." },//captn bnega
    ];

    //img nd cptn ai ko dere h
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
            systemInstruction: `
            You are an expert in generating captions for images.
            You generate single caption for the image.
            your caption should be short and consice.
            You use hashtags and emojis in your caption.
            `
        }
    });

    return response.text; // return the generated caption
}

module.exports = generateCaption