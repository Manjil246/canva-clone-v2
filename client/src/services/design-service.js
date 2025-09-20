import { fetchWithAuth } from "./base-service";

export const getUserDesigns = async (req, res) => {
  return fetchWithAuth("/v1/designs");
};

export const getUserDesignById = async (designId) => {
  return fetchWithAuth(`/v1/designs/${designId}`);
};

export const saveDesign = async (designData, designId = null) => {
  return fetchWithAuth("/v1/designs", {
    method: "POST",
    body: {
      ...designData,
      designId,
    },
    headers: { "Content-Type": "application/json" },
  });
};

export const deleteDesign = async (designId) => {
  return fetchWithAuth(`/v1/designs/${designId}`, {
    method: "DELETE",
  });
};

export const saveCanvasState = async (
  canvas,
  designId = null,
  title = "Untitled Design"
) => {
  if (!canvas) return false;

  try {
    const canvasData = canvas.toJSON(["id", "filters"]);

    const designData = {
      name: title,
      canvasData: JSON.stringify(canvasData),
      width: canvas.width,
      height: canvas.height,
    };

    return await saveDesign(designData, designId);
  } catch (error) {
    console.error("Error saving canvas state:", error);
    throw error;
  }
};
