import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { brushSizes, drawingPanelColorPresets } from "@/config";
import {
  toggleDrawingMode,
  toggleEraserMode,
  updateDrawingBrush,
} from "@/fabric/fabric-utils";
import { useEditorStore } from "@/store/store";
import {
  Droplets,
  EraserIcon,
  Minus,
  Paintbrush,
  Palette,
  Pencil,
  Plus,
} from "lucide-react";
import React, { useState } from "react";

const DrawingPanel = () => {
  const { canvas } = useEditorStore();
  const [isDrawing, setIsDrawing] = useState(false);
  const [isErasing, setIsErasing] = useState(false);
  const [drawingColor, setDrawingColor] = useState("#000000");
  const [brushWidth, setBrushWidth] = useState(5);
  const [drawingOpacity, setDrawingOpacity] = useState(100);
  const [activeTab, setActiveTab] = useState("colors");

  const handleToggleDrawingMode = () => {
    if (!canvas) return;
    const newDrawingMode = !isDrawing;
    setIsDrawing(newDrawingMode);
    if (newDrawingMode && isErasing) {
      setIsErasing(false);
    }
    toggleDrawingMode(canvas, newDrawingMode, drawingColor, brushWidth);
  };

  const handleDrawingColorChange = (color) => {
    setDrawingColor(color);
    if (canvas && isDrawing && !isErasing) {
      updateDrawingBrush(canvas, { color });
    }
  };

  const handleBrushWidthChange = (value) => {
    const newWidth = value[0];
    setBrushWidth(newWidth);
    if (canvas && isDrawing) {
      updateDrawingBrush(canvas, {
        width: isErasing ? newWidth * 2 : newWidth,
      });
    }
  };

  const handleDrawingOpacityChange = (value) => {
    const newOpacity = value[0];
    setDrawingOpacity(newOpacity);
    if (canvas && isDrawing) {
      updateDrawingBrush(canvas, { opacity: newOpacity / 100 });
    }
  };

  const handleToggleErasing = () => {
    if (!canvas && !isDrawing) return;
    const newErasingState = !isErasing;
    setIsErasing(newErasingState);
    toggleEraserMode(canvas, newErasingState, drawingColor, brushWidth * 2);
  };

  return (
    <div className="p-4">
      <div className="space-y-5">
        <Button
          variant={isDrawing ? "default" : "outline"}
          className="w-full py-6 group transition-all"
          size="lg"
          onClick={handleToggleDrawingMode}
        >
          <Pencil
            className={`mr-2 h-5 w-5 ${
              isDrawing ? "animate-bounce" : "hover:animate-bounce"
            }`}
          />
          <span className="font-medium ">
            {isDrawing ? "Exit Drawing Mode" : "Enter Drawing Mode"}
          </span>
        </Button>
        {isDrawing && (
          <Tabs
            defaultValue="colors"
            className="w-full"
            value={activeTab}
            onValueChange={setActiveTab}
          >
            <TabsList className={"grid grid-cols-3 mb-4"}>
              <TabsTrigger value="colors">
                <Palette className="mr-2 w-4 h-4" /> Colors
              </TabsTrigger>
              <TabsTrigger value="brush">
                <Paintbrush className="mr-2 w-4 h-4" /> Brush
              </TabsTrigger>
              <TabsTrigger value="tools">
                <EraserIcon className="mr-2 w-4 h-4" /> Tools
              </TabsTrigger>
            </TabsList>
            <TabsContent value="colors">
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <Label>Color Palette</Label>
                  <div
                    className="h-6 w-6 rounded-full bordr shadow-sm"
                    style={{ backgroundColor: drawingColor }}
                  />
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {drawingPanelColorPresets.map((color) => (
                    <div key={color}>
                      <button
                        className={`h-10 w-10 rounded-full border transition-transform hover:scale-110 ${
                          color === drawingColor
                            ? "ring-2 ring-offset-2 ring-primary"
                            : ""
                        }`}
                        style={{ backgroundColor: color }}
                        onClick={() => handleDrawingColorChange(color)}
                      />
                    </div>
                  ))}
                </div>
                <div className="flex mt-5 space-x-2">
                  <div className="relative">
                    <Input
                      type={"color"}
                      value={drawingColor}
                      onChange={(e) => handleDrawingColorChange(e.target.value)}
                      className={"w-12 h-10 p-1 cursor-pointer"}
                      disabled={isErasing}
                    />
                    <Input
                      type={"text"}
                      value={drawingColor}
                      onChange={(e) => handleDrawingColorChange(e.target.value)}
                      className={`flex-1`}
                      disabled={isErasing}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="brush" className="space-y-4">
              <div className="space-y-3">
                <Label className="block text-sm font-semibold">
                  Brush Size
                </Label>
                <div className="flex items-center space-x-3">
                  <Minus className="w-4 h-4 text-gray-500" />
                  <Slider
                    value={[brushWidth]}
                    min={1}
                    max={30}
                    step={1}
                    onValueChange={handleBrushWidthChange}
                    className={"flex-1"}
                  />
                  <Plus className="w-4 h-4 text-gray-500" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {brushSizes.map((size) => (
                    <Button
                      key={size.value}
                      variant={
                        size.value === brushWidth ? "default" : "outline"
                      }
                      className="px-2 py-1 h-auto "
                      onClick={() => handleBrushWidthChange([size.value])}
                    >
                      {size.label}
                    </Button>
                  ))}
                </div>
                <div className="space-y-2 mt-4">
                  <div className="flex justify-between">
                    <Label className={"font-medium"}>
                      <Droplets className="mr-2 w-4 h-4" />
                      Opacity
                    </Label>
                    <span className="text-sm font-medium">
                      {drawingOpacity}%
                    </span>
                  </div>
                  <Slider
                    value={[drawingOpacity]}
                    min={0}
                    max={100}
                    step={1}
                    onValueChange={handleDrawingOpacityChange}
                  />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="tools">
              <Button
                onClick={handleToggleErasing}
                variant={isErasing ? "destructive" : "outline"}
                className={"w-full py-6 "}
                size={"lg"}
              >
                <EraserIcon className="mr-2 w-4 h-4" />
                {isErasing ? "Disable Eraser" : "Enable Eraser"}
              </Button>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
};

export default DrawingPanel;
