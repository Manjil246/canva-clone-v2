import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { colorPresets } from "@/config";
import { centerCanvas } from "@/fabric/fabric-utils";
import { useEditorStore } from "@/store/store";
import { set } from "lodash";
import { Check, Palette } from "lucide-react";
import React, { useState } from "react";

const SettingsPanel = () => {
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const { canvas, markAsModified } = useEditorStore();

  const handleColorChange = (e) => {
    const value = e.target.value;
    setBackgroundColor(value);
  };

  const handleApplyChanges = () => {
    if (!canvas) return;
    canvas.set("backgroundColor", backgroundColor);
    canvas.renderAll();
    centerCanvas(canvas);
    markAsModified();
  };

  return (
    <div className="p-4 space-y-6 ">
      <div className="flex items-center space-x-2 mb-4">
        <Palette className="h-5 w-5 text-purple-600" />
        <h3 className="text-lg font-semibold">Choose backgrouond color</h3>
      </div>
      <div className="space-y-2">
        <div className="grid grid-cols-6 mb-2 gap-2">
          {colorPresets.map((color) => (
            <TooltipProvider key={color}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className={`w-8 h-8 rounded-md border transition-transform hover:scale-110 ${
                      color === backgroundColor
                        ? "ring-2 ring-offset-2 ring-primary"
                        : ""
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setBackgroundColor(color)}
                  >
                    {color === backgroundColor && (
                      <Check className="h-4 w-4 text-white mx-auto drop-shadow-md" />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{color}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
        <div className="flex mt-3 space-x-2">
          <div className="relative">
            <Input
              type={"color"}
              value={backgroundColor}
              onChange={(e) => setBackgroundColor(e.target.value)}
              className={"w-12 h-10 p-1 cursor-pointer"}
            />
            <Input
              type={"text"}
              value={backgroundColor}
              onChange={handleColorChange}
              className={"flex-1"}
              placeholder={"#ffffff"}
            />
          </div>
        </div>
        <Separator className="w-full" />
        <Button onClick={handleApplyChanges}>Apply Changes</Button>
      </div>
    </div>
  );
};

export default SettingsPanel;
