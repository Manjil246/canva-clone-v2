import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import helmet from "helmet";

const app = express();
const PORT = process.env.PORT || 5003;
const MONGO_URI = process.env.MONGO_URI;

import subscriptionRoutes from "./routes/subscription-routes.js";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`Connected to MongoDB `);
  })
  .catch((error) => {
    console.error(`Error connecting to MongoDB: ${error.message}`);
  });

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/subscription", subscriptionRoutes);

async function startServer() {
  try {
    app.listen(PORT, () => {
      console.log(
        `Subscription Service is running on http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(`Error starting server: ${error.message}`);
    process.exit(1);
  }
}

startServer();
