import { Button } from "@/components/ui/button";
import { textPresets } from "@/config";
import { addTextToCanvas } from "@/fabric/fabric-utils";
import { useEditorStore } from "@/store/store";
import { Type } from "lucide-react";
import React from "react";

const TextPanel = () => {
  const { canvas } = useEditorStore();

  const handleAddDefaultTextBox = () => {
    if (!canvas) return;
    addTextToCanvas(canvas, "Double click to edit");
  };

  const handleAddCustomTextBox = (preset) => {
    if (!canvas) return;
    addTextToCanvas(canvas, preset.text, preset);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-4">
        <Button
          onClick={handleAddDefaultTextBox}
          className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-whiter rounded-md flex items-center justify-center transition-colors"
        >
          <Type className="h-5 w-5 mr-2 " />
          <span className="font-medium">Add a Textbox</span>
        </Button>
        <div className="pt-2">
          <h4 className="text-lg font-medium text-gray-800 mb-4">
            Default text styles
          </h4>
          <div className="space-y-4">
            {textPresets.map((preset, index) => (
              <button
                key={index}
                className="w-full p-3 bg-white border border-gray-200 rounded-md hover:border-gray-50 text-left"
                style={{
                  fontSize: Math.min(preset.fontSize / 1.8, 24) + "px",
                  fontWeight: preset.fontWeight,
                  fontStyle: preset.fontStyle || "normal",
                  fontFamily: preset.fontFamily || "Arial, sans-serif",
                }}
                onClick={() => handleAddCustomTextBox(preset)}
              >
                {preset.text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextPanel;
