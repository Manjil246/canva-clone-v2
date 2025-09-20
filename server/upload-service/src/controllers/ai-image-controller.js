import Together from "together-ai";
import dotenv from "dotenv";
import { uploadMediaToCloudinary } from "../utils/cloudinary.js";
import { Media } from "../models/media.js";
dotenv.config();

const client = new Together({
  apiKey: process.env.TOGETHER_API_KEY,
});

// async function generateImage(prompt) {
//   const response = await client.images.create({
//     prompt: prompt,
//     model: "black-forest-labs/FLUX.1-schnell", // or any supported image model
//     width: 1024, // adjust as needed
//     height: 768, // adjust as needed
//     steps: 3, // more steps = higher quality
//     // response_format: "base64", // or omit if you want URL instead
//     // optional: seed, disable_safety_checker, etc.
//   });

//   const data = response.data[0];
//   if (data.b64_json) {
//     console.log("Image (Base64):", data.b64_json);
//     // You can convert to data URL or whatever your app needs
//   } else if (data.url) {
//     console.log("Image URL:", data.url);
//   }
// }

// generateImage("A fantasy landscape with castles and dragons");

export const generateImageFromAIAndUpload = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.user.userId;
    console.log("Body prompt:", req.body);
    console.log("Generating image for prompt:", prompt);
    const response = await client.images.create({
      prompt: prompt,
      model: "black-forest-labs/FLUX.1-schnell",
      width: 1024,
      height: 1024,
      steps: 4,
      response_format: "base64",
    });
    const dataBase64 = response.data[0].b64_json;
    const file = {
      buffer: Buffer.from(dataBase64, "base64"),
      originalname: `ai-generated-${Date.now()}.png`,
      mimetype: "image/png",
      size: Buffer.byteLength(dataBase64, "base64"),
      width: 1024,
      height: 1024,
    };
    const cloudinaryResult = await uploadMediaToCloudinary(file);
    const newlyCreatedMedia = new Media({
      userId,
      name: file.originalname,
      cloudinaryId: cloudinaryResult.public_id,
      url: cloudinaryResult.secure_url,
      mimetype: file.mimetype,
      size: file.size,
      width: file.width,
      height: file.height,
    });
    const savedMedia = await newlyCreatedMedia.save();
    return res.status(201).json({
      success: true,
      data: savedMedia,
      message: "Image generated and uploaded successfully",
      prompt,
    });
  } catch (error) {
    console.error("Error generating image from AI:", error);
    res.status(500).json({ success: false, message: "Error generating image" });
  }
};
