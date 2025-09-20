"use client";

import AiFeatures from "@/components/home/ai-features";
import HomeBanner from "@/components/home/banner";
import DesignTypes from "@/components/home/design-types";
import DesignModal from "@/components/home/designs-modal";
import HomeHeader from "@/components/home/header";
import RecentDesigns from "@/components/home/recent-designs";
import HomeSidebar from "@/components/home/sidebar";
import PremiumModal from "@/components/subscription/premium-modal";
import { getUserDesigns } from "@/services/design-service";
import { getuserSubscription } from "@/services/subscription-service";
import { useEditorStore } from "@/store/store";
import { useEffect } from "react";

const Home = () => {
  const {
    userDesigns,
    setUserSubscription,
    setUserDesigns,
    showPremiumModal,
    setShowPremiumModal,
    showDesignsModal,
    setShowDesignsModal,
    userDesignsLoading,
    setUserDesignsLoading,
  } = useEditorStore();

  const fetchUserSubscription = async () => {
    const response = await getuserSubscription();
    if (response.success) {
      setUserSubscription(response?.data);
    }
  };

  const fetchDesigns = async () => {
    setUserDesignsLoading(true);
    try {
      const designs = await getUserDesigns();
      setUserDesigns(designs.data);
    } catch (error) {
      console.error("Error fetching designs:", error);
    } finally {
      setUserDesignsLoading(false);
    }
  };

  useEffect(() => {
    fetchUserSubscription();
    fetchDesigns();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <HomeSidebar />
      <div className="flex-1 flex flex-col ml-[72px]">
        <HomeHeader />
        <main className="flex-1 p-6 overflow-y-auto pt-20">
          <HomeBanner />
          <DesignTypes />
          <AiFeatures />
          <RecentDesigns />
        </main>
      </div>
      <PremiumModal
        isOpen={showPremiumModal}
        onClose={() => setShowPremiumModal(false)}
      />
      <DesignModal
        isOpen={showDesignsModal}
        onClose={() => setShowDesignsModal(false)}
        userDesigns={userDesigns}
        setShowDesignsModal={setShowDesignsModal}
        userDesignsLoading={userDesignsLoading}
      />
    </div>
  );
};

export default Home;
