import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { addImageToCanvas } from "@/fabric/fabric-utils";
import { generateImageFromAI } from "@/services/upload-service";
import { useEditorStore } from "@/store/store";
import { Loader, Sparkles, Wand2 } from "lucide-react";
import React, { useState } from "react";

const AIPanel = () => {
  const { canvas } = useEditorStore();

  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedContent, setGeneratedContent] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const handlePromptChange = (e) => {
    setPrompt(e.target.value);
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedContent(null);
    setUploadSuccess(false);
    try {
      await generateImage(prompt);
    } catch (error) {
      console.error("Error generating AI image:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateImage = async (prompt) => {
    const response = await generateImageFromAI(prompt);
    if (response && response?.data?.url) {
      setGeneratedContent(response?.data?.url);
    }
  };

  const handleAddAIImageToCanvas = () => {
    if (!canvas || !generatedContent) return;
    addImageToCanvas(canvas, generatedContent);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex items-center space-x-2 mb-2">
          <Wand2 className="h-5 w-5 text-purple-500" />
          <h3 className="text-lg font-semibold">AI Image Generator</h3>
        </div>
        <div className="space-y-2">
          <Textarea
            value={prompt}
            onChange={handlePromptChange}
            placeholder="e.g., A cute dog image..."
            className={"min-h-[200px] resize-none"}
            disabled={isLoading}
          />
          <Button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className={"w-full"}
            size={"lg"}
          >
            {isLoading ? (
              <>
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Image
              </>
            )}
          </Button>
        </div>
      </div>
      {isLoading && (
        <div className=" border rounded-md text-gray-50 p-6 flex-col items-center justify-center">
          <Loader className="w-8 h-8 animate-spin text-purple-500 mb-3" />
          <p className="text-sm text-center text-gray-600">
            Generating image...
          </p>
        </div>
      )}
      {generatedContent && !isLoading && (
        <div className="space-y-2 p-4">
          <div className="border rounded-md overflow-hidden">
            <img src={generatedContent} className="w-full h-auto" />
          </div>
          <div className="">
            <Button
              onClick={handleAddAIImageToCanvas}
              className={`flex-1`}
              variant={uploadSuccess ? "outline" : "default"}
              disabled={isUploading}
            >
              Add to Canvas
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIPanel;
