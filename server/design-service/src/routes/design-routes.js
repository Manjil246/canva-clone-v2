import express from "express";

import {
  deleteDesign,
  getUsersDesignById,
  getUsersDesigns,
  saveDesign,
} from "../controllers/design-controller.js";
import { authenticatedRequest } from "../middleware/auth-middleware.js";
const router = express.Router();

// Design service routes
router.use(authenticatedRequest);

router.get("/", getUsersDesigns);
router.get("/:id", getUsersDesignById);
router.post("/", saveDesign);
router.delete("/:designId", deleteDesign);

export default router;
