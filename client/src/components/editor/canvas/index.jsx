import { useEditorStore } from "@/store/store";
import React, { useEffect, useRef } from "react";
import { customizeBoundingBox, initializeFabric } from "@/fabric/fabric-utils";

const Canvas = () => {
  const canvasRef = useRef(null);
  const canvasContainerRef = useRef(null);
  const fabricCanvasRef = useRef(null);
  const initAttemptedRef = useRef(false);

  const { setCanvas, markAsModified } = useEditorStore();

  useEffect(() => {
    const cleanUpCanvas = () => {
      if (fabricCanvasRef.current) {
        try {
          fabricCanvasRef.current.off("object:added");
          fabricCanvasRef.current.off("object:modified");
          fabricCanvasRef.current.off("object:removed");
          fabricCanvasRef.current.off("path:created");
        } catch (error) {
          log("Error during fabric canvas cleanup:", error);
        }
        try {
          fabricCanvasRef.current.dispose();
        } catch (err) {
          console.error("Error disposing fabric canvas:", err);
        }
        fabricCanvasRef.current = null;
        setCanvas(null);
      }
    };
    cleanUpCanvas();
    //reset init attempted
    initAttemptedRef.current = false;

    //init canvas
    const initCanvas = async () => {
      if (
        typeof window === "undefined" ||
        !canvasRef.current ||
        initAttemptedRef.current
      ) {
        return;
      }
      initAttemptedRef.current = true;
      try {
        const fabricCanvas = await initializeFabric(
          canvasRef.current,
          canvasContainerRef.current
        );
        if (!fabricCanvas) {
          console.error("Fabric canvas initialization returned null");
          return;
        }
        fabricCanvasRef.current = fabricCanvas;
        setCanvas(fabricCanvas);
        // Any additional setup can go here
        customizeBoundingBox(fabricCanvas);

        const handleCanvasChange = () => {
          markAsModified();
        };

        fabricCanvas.on("object:added", handleCanvasChange);
        fabricCanvas.on("object:modified", handleCanvasChange);
        fabricCanvas.on("object:removed", handleCanvasChange);
        fabricCanvas.on("path:created", handleCanvasChange);
      } catch (err) {
        console.error("Error during fabric canvas initialization:", err);
      }
    };
    const initTimeout = setTimeout(() => {
      initCanvas();
    }, 50);
    return () => {
      clearTimeout(initTimeout);
      cleanUpCanvas();
    };
  }, []);

  return (
    <div
      className="w-full h-[600px] relative overflow-auto"
      ref={canvasContainerRef}
    >
      <canvas ref={canvasRef} />
    </div>
  );
};

export default Canvas;
