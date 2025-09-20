"use client";

import React, { useEffect, useRef, useState } from "react";

const DesignPreview = ({ design }) => {
  const [canvasId] = useState(`canvas-${design._id}-${Date.now()}`);
  const fabricCanvasRef = useRef(null);

  useEffect(() => {
    if (!design?.canvasData) return;
    const timer = setTimeout(async () => {
      try {
        if (
          fabricCanvasRef.current &&
          typeof fabricCanvasRef.current.dispose === "function"
        ) {
          try {
            fabricCanvasRef.current.dispose();
            fabricCanvasRef.current = null;
          } catch (e) {
            console.error("Error disposing fabric canvas:", e);
          }
        }
        const fabric = await import("fabric");
        const canvasElement = document.getElementById(canvasId);
        if (!canvasElement) {
          console.error("Canvas element not found");
          return;
        }
        const designPreviewCanvas = new fabric.StaticCanvas(canvasId, {
          width: 300,
          height: 300,
          renderOnAddRemove: true,
        });
        fabricCanvasRef.current = designPreviewCanvas;
        let canvasData;
        try {
          canvasData =
            typeof design.canvasData === "string"
              ? JSON.parse(design.canvasData)
              : design.canvasData;
        } catch (error) {
          console.error("Error parsing canvas data:", error);
        }
        if (
          canvasData === undefined ||
          canvasData === null ||
          canvasData?.objects?.length === 0
        ) {
          designPreviewCanvas.backgroundColor = "#f0f0f0";
          designPreviewCanvas.requestRenderAll();
          return;
        }
        if (canvasData.background) {
          designPreviewCanvas.backgroundColor = canvasData.background;
          designPreviewCanvas.requestRenderAll();
        }
        designPreviewCanvas.loadFromJSON(canvasData, () => {
          designPreviewCanvas.requestRenderAll();
        });
      } catch (e) {
        console.error("Error in design preview effect:", e);
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (
        fabricCanvasRef.current &&
        typeof fabricCanvasRef.current.dispose === "function"
      ) {
        try {
          fabricCanvasRef.current.dispose();
          fabricCanvasRef.current = null;
        } catch (error) {
          console.error("Error disposing fabric canvas:", error);
        }
      }
    };
  }, [design._id, canvasId]);

  return (
    <canvas
      id={canvasId}
      width={300}
      height={300}
      className="h-full w-full object-contain"
    />
  );
};

export default DesignPreview;
