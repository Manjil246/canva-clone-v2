import express from "express";
import multer from "multer";
import { authenticatedRequest } from "../middleware/auth-middleware.js";
import {
  getAllMediaByUser,
  uploadMedia,
} from "../controllers/upload-controller.js";
import { generateImageFromAIAndUpload } from "../controllers/ai-image-controller.js";

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
}).single("file");

router.post(
  "/upload",
  authenticatedRequest,
  async (req, res, next) => {
    upload(req, res, function (err) {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({ success: false, message: err.message });
      } else if (err) {
        return res
          .status(500)
          .json({ success: false, message: "File upload failed" });
      }
      if (!req.file) {
        return res
          .status(400)
          .json({ success: false, message: "No file uploaded" });
      }
      next();
    });
  },
  uploadMedia
);

router.get("/", authenticatedRequest, getAllMediaByUser);

router.post(
  "/ai-image-generate",
  authenticatedRequest,
  generateImageFromAIAndUpload
);

export default router;
