"use client";

import { getUserDesigns } from "@/services/design-service";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import DesignPreview from "./design-preview";
import { useEditorStore } from "@/store/store";
import DesignList from "./design-list";

const RecentDesigns = () => {
  const { userDesigns } = useEditorStore();
  return (
    <div>
      <h2 className="text-xl font-bold mb-4 ">Recent Designs</h2>
      <DesignList
        listOfDesigns={
          userDesigns && userDesigns.length > 0 ? userDesigns.slice(0, 4) : []
        }
      />
    </div>
  );
};

export default RecentDesigns;
