import { fetchWithAuth } from "./base-service";

export const getuserSubscription = async (req, res) => {
  return await fetchWithAuth("/v1/subscription");
};

export const createPaypalOrder = async () => {
  return await fetchWithAuth("/v1/subscription/create-order", {
    method: "POST",
  });
};
export const capturePaypalOrder = async (orderId) => {
  return await fetchWithAuth("/v1/subscription/capture-order", {
    method: "POST",
    body: {
      orderId,
    },
  });
};
