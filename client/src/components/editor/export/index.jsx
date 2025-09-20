import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import {
  exportAsJson,
  exportAsPDF,
  exportAsPng,
  exportAsSVG,
} from "@/services/export-service";
import { useEditorStore } from "@/store/store";
import {
  Download,
  FileIcon,
  FileImage,
  FileJson,
  Loader,
  Loader2,
} from "lucide-react";
import React from "react";

const ExportModal = ({ isOpen, onClose }) => {
  const { canvas } = useEditorStore();
  const [selectedFormat, setSelectedFormat] = React.useState("png");
  const [isExporting, setIsExporting] = React.useState(false);

  const exportFormats = [
    {
      id: "png",
      name: "PNG IMAGE",
      icon: FileImage,
      description: "High-quality image with transparent background",
    },
    {
      id: "svg",
      name: "SVG VECTOR",
      icon: FileIcon,
      description: "Scalable vector graphic for infinite resizing",
    },
    {
      id: "pdf",
      name: "PDF DOCUMENT",
      icon: FileIcon,
      description: "Portable document format for easy sharing",
    },
    {
      id: "json",
      name: "JSON FILE",
      icon: FileJson,
      description: "Editable JSON file for future modifications",
    },
  ];

  const handleExport = async () => {
    if (!canvas) return;
    setIsExporting(true);
    try {
      let successFlag = false;
      const format = exportFormats.find((f) => f.id === selectedFormat);
      switch (selectedFormat) {
        case "json":
          successFlag = exportAsJson(canvas, format.name);
          break;
        case "png":
          successFlag = exportAsPng(canvas, format.name);
          break;
        case "svg":
          successFlag = exportAsSVG(canvas, format.name);
          break;
        case "pdf":
          successFlag = exportAsPDF(canvas, format.name);
          break;
        default:
          console.error("Unsupported export format:", selectedFormat);
          break;
      }
      if (successFlag) {
        setTimeout(() => {
          onClose();
        }, 500);
      }
    } catch (e) {
      console.error("Error during export:", e);
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`sm:max-w-md`}>
        <DialogHeader>
          <DialogTitle className={`text-xl`}>Export Design</DialogTitle>
        </DialogHeader>
        <div className="py-4">
          <h3 className="text-xs font-medium mb-3">Choose Format</h3>
          <div className="grid grid-cols-2 gap-3">
            {exportFormats.map((format) => {
              return (
                <Card
                  key={format.id}
                  className={cn(
                    "cursor-pointer border transition-colors hover:bg-accent hover:text-accent-foreground",
                    selectedFormat === format?.id
                      ? "border-primary bg-accent"
                      : "border-border"
                  )}
                  onClick={() => setSelectedFormat(format.id)}
                >
                  <CardContent
                    className={"p-4 flex flex-col items-center text-center"}
                  >
                    <format.icon
                      className={cn(
                        "mb-2 h-8 w-8",
                        selectedFormat === format.id
                          ? "text-primary"
                          : "text-muted-foreground"
                      )}
                    />
                    <h4 className="font-medium text-sm">{format.name}</h4>
                    <p className="mt-1 text-muted-foreground font-medium">
                      {format.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
        <DialogFooter className={"sm:justify-between"}>
          <Button onClick={onClose} variant={"outline"}>
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            variant={"default"}
            disabled={isExporting}
            className={"min-w-[120px] bg-purple-700 text-white"}
          >
            {isExporting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 " />
                Exporting...
              </>
            ) : (
              <>
                <Download className="mr-2 h-4 w-4 " />
                Export {selectedFormat.toUpperCase()}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ExportModal;
