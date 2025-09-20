import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import proxy from "express-http-proxy";
import helmet from "helmet";
import { authMiddleware } from "./middleware/auth-middleware.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Proxy setup
const proxyOptions = {
  proxyReqPathResolver: function (req) {
    return req.originalUrl.replace(/^\/v1/, "/api");
  },
  proxyErrorHandler: function (err, res, next) {
    console.error("Proxy error:", err);
    res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  },
};

app.use("/v1/designs", authMiddleware, proxy(process.env.DESIGN, proxyOptions));

app.use(
  "/v1/media/upload",
  authMiddleware,
  proxy(process.env.UPLOAD, { ...proxyOptions, parseReqBody: false })
);
app.use(
  "/v1/media",
  authMiddleware,
  proxy(process.env.UPLOAD, { ...proxyOptions, parseReqBody: true })
);

//Some exceptions in authMiddleware:We need to add some extra checks here
app.use(
  "/v1/subscription",
  authMiddleware,
  proxy(process.env.SUBSCRIPTION, proxyOptions)
);

async function startServer() {
  try {
    app.listen(PORT, () => {
      console.log(`API GATEWAY is running on http://localhost:${PORT}`);
      console.log(`DESIGN SERVICE is running on ${process.env.DESIGN}`);
      console.log(`UPLOAD SERVICE is running on ${process.env.UPLOAD}`);
      console.log(
        `SUBSCRIPTION SERVICE is running on ${process.env.SUBSCRIPTION}`
      );
    });
  } catch (error) {
    console.error(`Error starting server: ${error.message}`);
    process.exit(1);
  }
}

startServer();
