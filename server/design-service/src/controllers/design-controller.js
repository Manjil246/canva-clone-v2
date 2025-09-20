import { Design } from "../models/design.js";

export const getUsersDesigns = async (req, res) => {
  try {
    const userId = req.user.userId;
    const designs = await Design.find({ userId }).sort({ updatedAt: -1 });
    return res.status(200).json({ success: true, data: designs });
  } catch (error) {
    console.error("Error fetching user designs:", error);
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch designs" });
  }
};

export const getUsersDesignById = async (req, res) => {
  try {
    const userId = req.user.userId;
    const designId = req.params.id;
    const design = await Design.findOne({ _id: designId, userId });
    if (!design) {
      return res
        .status(404)
        .json({ success: false, message: "Design not found" });
    }
    return res.status(200).json({ success: true, data: design });
  } catch (error) {
    console.error("Error fetching user designs by ID:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to fetch design by ID" });
  }
};

export const saveDesign = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { designId, name, canvasData, width, height, category } = req.body;
    if (designId) {
      const existingDesign = await Design.findOne({ _id: designId, userId });
      if (!existingDesign) {
        return res
          .status(404)
          .json({ success: false, message: "Design not found" });
      }
      if (name) existingDesign.name = name;
      if (canvasData) existingDesign.canvasData = canvasData;
      if (width) existingDesign.width = width;
      if (height) existingDesign.height = height;
      if (category) existingDesign.category = category;
      existingDesign.updatedAt = Date.now();
      const updatedDesign = await existingDesign.save();
      return res.status(200).json({ success: true, design: updatedDesign });
    } else {
      const newDesign = new Design({
        userId,
        name: name || "Untitled Design",
        canvasData,
        width,
        height,
        category,
      });
      const savedDesign = await newDesign.save();
      return res.status(201).json({ success: true, design: savedDesign });
    }
  } catch (error) {
    console.error("Error saving design:", error);
    res.status(500).json({ success: false, message: "Failed to save design" });
  }
};

export const deleteDesign = async (req, res) => {
  try {
    const userId = req.user.userId;
    const designId = req.params.designId;
    const design = await Design.findOne({ _id: designId, userId });
    if (!design) {
      return res
        .status(404)
        .json({ success: false, message: "Design not found" });
    }
    await Design.deleteOne({ _id: designId });
    res.status(200).json({ success: true, message: "Design deleted" });
  } catch (error) {
    console.error("Error deleting design:", error);
    res
      .status(500)
      .json({ success: false, message: "Failed to delete design" });
  }
};
