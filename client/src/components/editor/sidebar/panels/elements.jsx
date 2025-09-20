"use client";

import { addShapeToCanvas } from "@/fabric/fabric-utils";
import { shapeDefinitions, shapeTypes } from "@/fabric/shapes/shape-definition";
import { useEditorStore } from "@/store/store";
import { useEffect, useRef, useState } from "react";

const ElementsPanel = () => {
  const { canvas } = useEditorStore();
  const miniCanvasRef = useRef({});
  const canvasElementRef = useRef({});
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (isInitialized) return;
    const timer = setTimeout(async () => {
      try {
        const fabric = await import("fabric");
        for (const shapeType of shapeTypes) {
          const canvasElement = canvasElementRef.current[shapeType];
          if (!canvasElement) continue;
          const canvasId = `mini-canvas-${shapeType}-${Date.now()}`;
          canvasElement.id = canvasId;
          try {
            const definition = shapeDefinitions[shapeType];
            const miniCanvas = new fabric.StaticCanvas(canvasId, {
              width: 100,
              height: 100,
              backgroundColor: "transparent",
              renderOnAddRemove: true,
            });
            miniCanvasRef.current[shapeType] = miniCanvas;
            definition.thumbnail(fabric, miniCanvas);
            miniCanvas.renderAll();
          } catch (definitionError) {
            console.error(
              `Error loading shape definition for ${shapeType}:`,
              definitionError
            );
          }
        }
        setIsInitialized(true);
      } catch (error) {
        console.error("Error initializing mini canvas:", error);
      }
    }, 100);
    return () => {
      clearTimeout(timer);
    };
  }, [isInitialized]);

  useEffect(() => {
    return () => {
      Object.values(miniCanvasRef.current).forEach((miniCanvas) => {
        try {
          miniCanvas.dispose();
        } catch (err) {
          console.error("Error disposing mini canvas:", err);
        }
      });
      miniCanvasRef.current = {};
      setIsInitialized(false);
    };
  }, []);

  const setCanvasRef = (el, shapeType) => {
    if (el) {
      canvasElementRef.current[shapeType] = el;
    }
  };

  const handleSaveClick = (shapeType) => {
    addShapeToCanvas(canvas, shapeType);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4">
        <div className="grid grid-cols-3 gap-1">
          {shapeTypes.map((shapeType) => (
            <div
              key={shapeType}
              className="h-[90px] cursor-pointer flex flex-col items-center justify-center"
              onClick={() => handleSaveClick(shapeType)}
            >
              <canvas
                width={100}
                height={100}
                ref={(el) => setCanvasRef(el, shapeType)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ElementsPanel;
