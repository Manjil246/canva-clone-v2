import { designTypes } from "@/config";
import { saveDesign } from "@/services/design-service";
import { useEditorStore } from "@/store/store";
import { useRouter } from "next/navigation";
import React from "react";
import { toast } from "sonner";

const DesignTypes = () => {
  const { userSubscription, userDesigns } = useEditorStore();
  const [loading, setLoading] = React.useState(false);

  const router = useRouter();

  const handleCreateNewDesign = async (designType) => {
    if (userDesigns.length >= 5 && !userSubscription?.isPremium) {
      toast.error("Upgrade to premium to create more than 5 designs");
      return;
    }
    if (loading) return;
    try {
      setLoading(true);
      const initialDesignData = {
        name: designType.label,
        canvasData: null,
        width: designType.width,
        height: designType.height,
        category: designType.label,
      };
      const newDesign = await saveDesign(initialDesignData);
      if (newDesign && newDesign.success) {
        console.log("New design created:", newDesign);
        router.push(`/editor/${newDesign?.design?._id}`);
      } else {
        throw new Error("Failed to create new design");
      }
    } catch (error) {
      console.error("Error creating new design:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4 mt-12 justify-center">
      {designTypes.map((type, index) => {
        return (
          <div
            key={index}
            className="flex flex-col items-center cursor-pointer"
            onClick={() => handleCreateNewDesign(type)}
          >
            <div
              className={`${type.bgColor} w-14 h-14 rounded-full flex items-center justify-center mb-2`}
            >
              {type.icon}
            </div>
            <span className="text-xs text-center">{type.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default DesignTypes;
