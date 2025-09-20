import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addImageToCanvas } from "@/fabric/fabric-utils";
import { fetchWithAuth } from "@/services/base-service";
import { uploadFileWithAuth } from "@/services/upload-service";
import { useEditorStore } from "@/store/store";
import { Loader, Upload } from "lucide-react";
import { useSession } from "next-auth/react";
import React, { useCallback, useEffect, useState } from "react";

const UploadPanel = () => {
  const { canvas } = useEditorStore();
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userUploads, setUserUploads] = useState([]);

  const { data: session, status } = useSession();

  const fetchUserUploads = useCallback(async () => {
    if (status !== "authenticated" || !session?.idToken) return;
    try {
      setIsLoading(true);
      const res = await fetchWithAuth(`/v1/media`);
      setUserUploads(res.data || []);
    } catch (error) {
    } finally {
      setIsLoading(false);
    }
  }, [status, session.idToken]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchUserUploads(session.user.userId);
    }
  }, [status, fetchUserUploads]);

  const handleFileUpload = async (event) => {
    setIsUploading(true);
    try {
      const result = await uploadFileWithAuth(event.target.files[0]);
      console.log("Upload result:", result);
      setUserUploads((prev) => [result.data, ...prev]);
    } catch (error) {
      console.error("File upload error:", error);
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  };

  const handleAddImage = (imageUrl) => {
    if (!canvas || !imageUrl) return;
    addImageToCanvas(canvas, imageUrl)
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-4 space-y-4">
        <div className="flex gap-2">
          <Label
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-md cursor-pointer transition-colors h-12 font-medium ${
              isUploading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            <Upload className={"w-5 h-5 "} />
            <span> {isLoading ? "Uploading..." : "Upload Files"}</span>
            <Input
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileUpload}
              disabled={isUploading}
            />
          </Label>
        </div>
        <div className="mt-5">
          <h4 className="text-sm text-gray-500 mb-5">Your Uploads</h4>
          {isLoading ? (
            <div className="border p-6 flex rounded-md items-center justify-center">
              <Loader className="w-4 h-4" />
              <p className="font-bold text-sm">Loading your Uploads...</p>
            </div>
          ) : (
            <div>
              {userUploads.length > 0 ? (
                <div className="grid grid-cols-3 gap-4">
                  {userUploads.map((imageData) => (
                    <div
                      key={imageData._id}
                      className={`aspect-auto bg-gray-50 rounded-md overflow-hidden hover:opacity-85 transition-opacity mb-3 cursor-pointer`}
                      onClick={() => handleAddImage(imageData.url)}
                    >
                      <img
                        src={imageData.url}
                        className="w-full h-full object-cover"
                        alt={imageData.name}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div>No Uploads Yet</div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadPanel;
