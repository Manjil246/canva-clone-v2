import axios from "axios";
import { getSession } from "next-auth/react";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

export const fetchWithAuth = async (endpoint, options = {}) => {
  const session = await getSession();
  if (!session) throw new Error("No active session found");
  try {
    const response = await axios({
      url: `${API_URL}${endpoint}`,
      method: options.method || "GET",
      headers: {
        Authorization: `Bearer ${session.idToken}`,
        ...options.headers,
      },
      data: options.body || null,
      params: options.params || null,
    });
    return response?.data;
  } catch (error) {
    console.error("Error fetching with auth:", error);
    throw new Error("API request failed");
  }
};
