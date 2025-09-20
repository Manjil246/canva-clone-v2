"use client";

import { Button } from "@/components/ui/button";
import { XCircle, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

function SubscriptionCancel() {
  const router = useRouter();

  const handleGoHome = () => {
    router.push("/");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-gray-50">
      <div className="w-full max-w-md rounded-lg border bg-white p-8 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <XCircle className="h-16 w-16 text-red-500 mb-4" />

          <h1 className="text-2xl font-bold mb-2 text-gray-900">
            Payment Cancelled
          </h1>
          <p className="text-gray-600 mb-6">
            Your payment has been cancelled. No charges have been made to your
            account.
          </p>

          <Button
            onClick={handleGoHome}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SubscriptionCancel;
