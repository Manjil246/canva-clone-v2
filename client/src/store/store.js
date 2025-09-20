"use client";

import { centerCanvas } from "@/fabric/fabric-utils";
import { saveCanvasState } from "@/services/design-service";
import { debounce } from "lodash";
import { create } from "zustand";

export const useEditorStore = create((set, get) => ({
  canvas: null,
  setCanvas: (canvas) => {
    set({ canvas });
    centerCanvas(canvas);
  },
  designId: null,
  setDesignId: (designId) => set({ designId }),
  isEditing: true,
  setIsEditing: (isEditing) => set({ isEditing }),
  name: "Untitled Design",
  setName: (name) => set({ name }),
  showProperties: false,
  setShowProperties: (show) => set({ showProperties: show }),
  saveStatus: "Saved",
  setSaveStatus: (status) => set({ saveStatus: status }),
  lastModified: Date.now(),
  isModified: false,
  markAsModified: () => {
    const designId = get().designId;
    if (designId) {
      set({
        isModified: true,
        saveStatus: "Saving...",
        lastModified: Date.now(),
      });
      get().debouncedSaveToServer();
    } else {
      console.error("Cannot mark as modified: designId is null or undefined");
    }
  },
  saveToServer: async () => {
    const { canvas, designId, name } = get();
    if (!canvas || !designId) {
      console.error(
        "Cannot save to server: canvas or designId is null or undefined"
      );
      return null;
    }
    try {
      const savedDesign = await saveCanvasState(canvas, designId, name);
      set({ saveStatus: "Saved", isModified: false });
      return savedDesign;
    } catch (error) {
      set({ saveStatus: "Error" });
      console.error("Error saving to server:", error);
      return null;
    }
  },
  debouncedSaveToServer: debounce(() => get().saveToServer(), 2000),
  userSubscription: null,
  setUserSubscription: (subscription) =>
    set({ userSubscription: subscription }),
  userDesigns: [],
  setUserDesigns: (designs) => set({ userDesigns: designs }),
  showPremiumModal: false,
  setShowPremiumModal: (show) => set({ showPremiumModal: show }),
  showDesignsModal: false,
  setShowDesignsModal: (show) => set({ showDesignsModal: show }),
  userDesignsLoading: false,
  setUserDesignsLoading: (loading) => set({ userDesignsLoading: loading }),
  resetStore: () =>
    set({
      canvas: null,
      designId: null,
      isEditing: true,
      name: "Untitled Design",
      showProperties: false,
      saveStatus: "Saved",
      isModified: false,
      lastModified: Date.now(),
    }),
}));
