import { uploadMediaToCloudinary } from "../utils/cloudinary.js";
import { Media } from "../models/media.js";

export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }
    const { originalname, mimetype, height, width, size } = req.file;
    const userId = req.user.userId;
    const cloudinaryResult = await uploadMediaToCloudinary(req.file);
    const newlyCreatedMedia = new Media({
      userId,
      name: originalname,
      cloudinaryId: cloudinaryResult.public_id,
      url: cloudinaryResult.secure_url,
      mimetype,
      size,
      width,
      height,
    });
    const savedMedia = await newlyCreatedMedia.save();
    return res.status(201).json({ success: true, data: savedMedia });
  } catch (error) {
    console.error("Error uploading media:", error);
    return res
      .status(500)
      .json({ success: false, message: "Error creating asset" });
  }
};

export const getAllMediaByUser = async (req, res) => {
  try {
    const userId = req.user.userId;
    const media = await Media.find({ userId }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: media });
  } catch (error) {
    console.error("Error fetching user media:", error);
    return res
      .status(500)
      .json({ success: false, message: "Error fetching user media" });
  }
};


