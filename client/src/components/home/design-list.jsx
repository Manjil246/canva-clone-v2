import { useRouter } from "next/navigation";
import React from "react";
import DesignPreview from "./design-preview";
import { Loader2, Trash2 } from "lucide-react";
import { deleteDesign } from "@/services/design-service";
import { useEditorStore } from "@/store/store";
import { set } from "lodash";

const DesignList = ({
  isModalView,
  listOfDesigns,
  setShowDesignsModal,
  isLoading,
}) => {
  const router = useRouter();
  const { userDesigns, setUserDesigns } = useEditorStore();

  const handleDeleteDesign = async (e, designId) => {
    e.stopPropagation();
    const response = await deleteDesign(designId);
    if (response.success) {
      const updatedDesigns = userDesigns.filter(
        (design) => design._id !== designId
      );
      setUserDesigns(updatedDesigns);
    }
  };

  if (isLoading) {
    return <Loader2 className="animate-spin mx-auto" />;
  }

  return (
    <div
      className={`${
        isModalView ? "p-4" : ""
      } grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4`}
    >
      {Array.isArray(listOfDesigns) &&
        listOfDesigns.map((design) => (
          <div
            key={design._id}
            onClick={() => {
              setShowDesignsModal && setShowDesignsModal(false);
              router.push(`/editor/${design._id}`);
            }}
            className="group cursor-pointer"
          >
            <div className="w-[300px] h-[300px] rounded-lg mb-2 overflow-hidden transition-shadow group-hover:shadow-md">
              {design?.canvasData && (
                <DesignPreview key={design._id} design={design} />
              )}
            </div>
            <div className="flex justify-between">
              <p className="font-bold text-sm truncate">{design.name}</p>
              <Trash2
                className="w-4 h-4 mr-4"
                onClick={(e) => handleDeleteDesign(e, design?._id)}
              />
            </div>
          </div>
        ))}
      {listOfDesigns && listOfDesigns.length === 0 && (
        <p className="text-gray-500 col-span-full text-center">
          No recent designs found.
        </p>
      )}
    </div>
  );
};

export default DesignList;
