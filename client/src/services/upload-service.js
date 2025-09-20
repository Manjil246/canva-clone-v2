import axios from "axios";
import { getSession } from "next-auth/react";
import { fetchWithAuth } from "./base-service";
import { head } from "lodash";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export const uploadFileWithAuth = async (file, metadata = {}) => {
  const session = await getSession();
  if (!session) throw new Error("No active session found");
  const formData = new FormData();
  formData.append("file", file);
  Object.entries(metadata).forEach(([key, value]) => {
    formData.append(key, value);
  });
  try {
    const response = await axios.post(`${API_URL}/v1/media/upload`, formData, {
      headers: {
        Authorization: `Bearer ${session.idToken}`,
        "Content-Type": "multipart/form-data",
      },
    });
    return response?.data;
  } catch (error) {
    throw new Error("File upload failed");
  }
};

export const generateImageFromAI = async (prompt, options = {}) => {
  try {
    const response = await fetchWithAuth(`/v1/media/ai-image-generate`, {
      method: "POST",
      body: { prompt },
      headers: { "Content-Type": "application/json" },
    });
    return response;
  } catch (error) {
    throw new Error("AI image generation failed");
  }
};