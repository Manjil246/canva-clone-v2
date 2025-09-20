import mongoose from "mongoose";
const { Schema, model } = mongoose;

const designSchema = new Schema({
  userId: String,
  name: String,
  canvasData: String,
  width: Number,
  height: Number,
  category: String,
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Design = mongoose.models.Design || model("Design", designSchema);
