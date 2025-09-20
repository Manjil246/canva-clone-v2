import React, { use, useCallback, useEffect, useState } from "react";
import EditorHeader from "./header";
import EditorSidebar from "./sidebar";
import Canvas from "./canvas";
import { useParams, useRouter } from "next/navigation";
import { useEditorStore } from "@/store/store";
import { set } from "lodash";
import { getUserDesignById } from "@/services/design-service";
import Properties from "./properties";
import PremiumModal from "../subscription/premium-modal";

const Editor = () => {
  const params = useParams();
  const router = useRouter();
  const designId = params?.slug;

  const [loading, setLoading] = useState(!!designId);
  const [loadAttempted, setLoadAttempted] = useState(false);
  const [error, setError] = useState(null);

  const {
    canvas,
    setDesignId,
    resetStore,
    setName,
    setShowProperties,
    showProperties,
    isEditing,
    showPremiumModal,
    setShowPremiumModal,
  } = useEditorStore();

  useEffect(() => {
    resetStore();
    if (designId) {
      setDesignId(designId);
    }
    return () => {
      resetStore();
    };
  }, []);

  useEffect(() => {
    setLoadAttempted(false);
    setError(null);
  }, [designId]);

  useEffect(() => {
    if (loading && !canvas && designId) {
      const timer = setTimeout(() => {
        if (loading) {
          console.log("Canvas load timeout reached");
          setLoading(false);
        }
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [loading, canvas, designId]);

  const loadDesign = useCallback(async () => {
    if (!designId || !canvas || loadAttempted) return;
    try {
      setLoading(true);
      setLoadAttempted(true);

      const res = await getUserDesignById(designId);
      const design = res.data;
      if (design) {
        setName(design.name);
        setDesignId(design._id);
        try {
          if (design.canvasData) {
            canvas.clear();
            if (design.width && design.height)
              canvas.setDimensions({
                width: design.width,
                height: design.height,
              });
            const canvasData =
              typeof design.canvasData === "string"
                ? JSON.parse(design.canvasData)
                : design.canvasData;
            const hasObjects =
              canvasData && canvasData.objects && canvasData.objects.length > 0;
            if (canvasData.background) {
              canvas.backgroundColor = canvasData.background;
            } else {
              canvas.backgroundColor = "#ffffff";
            }
            if (!hasObjects) {
              canvas.renderAll();
              return true;
            }
            canvas.loadFromJSON(design.canvasData).then(() => {
              canvas.requestRenderAll();
            });
          } else {
            canvas.clear();
            canvas.setWidth(design.width);
            canvas.setHeight(design.height);
            canvas.backgroundColor = "#ffffff";
            canvas.renderAll();
          }
        } catch (err) {
          console.error("Error updating design name:", err);
          setError("Failed to load design data.");
        } finally {
          setLoading(false);
        }
      }
    } catch (error) {
      console.error("Error loading design:", error);
    } finally {
      setLoading(false);
    }
  }, [canvas, designId, loadAttempted, setDesignId]);

  useEffect(() => {
    if (canvas && designId && !loadAttempted) {
      loadDesign();
    } else if (!designId) {
      router.replace("/");
    }
  }, [canvas, designId, loadDesign, loadAttempted, router]);

  useEffect(() => {
    if (!canvas) return;
    const handleSelectionCreated = (e) => {
      const activeObject = canvas.getActiveObject();
      if (activeObject) {
        setShowProperties(true);
      }
    };
    const handleSelectionCleared = (e) => {
      setShowProperties(false);
    };

    canvas.on("selection:created", handleSelectionCreated);
    canvas.on("selection:updated", handleSelectionCreated);
    canvas.on("selection:cleared", handleSelectionCleared);
    return () => {
      canvas.off("selection:created", handleSelectionCreated);
      canvas.off("selection:updated", handleSelectionCreated);
      canvas.off("selection:cleared", handleSelectionCleared);
    };
  }, [canvas]);

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <EditorHeader />
      <div className="flex flex-1 overflow-hidden">
        {isEditing && <EditorSidebar />}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <main className="flex-1 overflow-hidden bg-[#f0f0f0] flex items-center justify-center">
            <Canvas />
          </main>
        </div>
      </div>
      {showProperties && isEditing && <Properties />}
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
      />
    </div>
  );
};

export default Editor;
