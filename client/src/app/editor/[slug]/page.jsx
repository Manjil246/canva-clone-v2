"use client";

import Editor from "@/components/editor";
import { getUserDesigns } from "@/services/design-service";
import { getuserSubscription } from "@/services/subscription-service";
import { useEditorStore } from "@/store/store";
import { useEffect } from "react";

const EditorPage = () => {
  const { setUserSubscription, setUserDesigns } = useEditorStore();

  const fetchUserSubscription = async () => {
    const response = await getuserSubscription();
    if (response.success) {
      setUserSubscription(response?.data);
    }
  };

  const fetchDesigns = async () => {
    try {
      const designs = await getUserDesigns();
      setUserDesigns(designs.data);
    } catch (error) {
      console.error("Error fetching designs:", error);
    }
  };

  useEffect(() => {
    fetchUserSubscription();
    fetchDesigns();
  }, []);

  return <Editor />;
};

export default EditorPage;
