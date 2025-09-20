import express from "express";
import { authenticatedRequest } from "../middleware/auth-middleware.js";
import { getSubscription } from "../controllers/subscription-controller.js";
import {
  capturePayment,
  createOrder,
} from "../controllers/payment-controller.js";

const router = express.Router();

router.use(authenticatedRequest);

router.get("/", getSubscription);
router.post("/create-order", createOrder);
router.post("/capture-order", capturePayment);

export default router;
