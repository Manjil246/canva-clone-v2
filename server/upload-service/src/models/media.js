import mongoose from "mongoose";
const { Schema, model } = mongoose;

const mediaSchema = new Schema({
  userId: String,
  name: String,
  cloudinaryId: String,
  url: String,
  mimeType: String,
  size: Number,
  width: Number,
  height: Number,
  createdAt: { type: Date, default: Date.now },
});

export const Media = mongoose.models.Media || model("Media", mediaSchema);
