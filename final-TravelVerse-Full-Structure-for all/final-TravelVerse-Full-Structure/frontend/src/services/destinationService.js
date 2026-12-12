import api from "./api";

/**
 * Get All Destinations
 */
export const getAllDestinations = async () => {
  const response = await api.get("/destinations");
  return response.data.data;
};

/**
 * Get Destination By ID
 */
export const getDestinationById = async (id) => {
  const response = await api.get(`/destinations/${id}`);
  return response.data.data;
};