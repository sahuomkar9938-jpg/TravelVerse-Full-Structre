import api from "./api";

/**
 * Get All Hotels
 */
export const getHotels = async () => {
  const response = await api.get("/hotels");
  return response.data.data;
};

/**
 * Get Hotel By ID
 */
export const getHotelById = async (id) => {
  const response = await api.get(`/hotels/${id}`);
  return response.data.data;
};

/**
 * Create Hotel (Admin)
 */
export const createHotel = async (hotelData) => {
  const response = await api.post("/hotels", hotelData);
  return response.data.data;
};

/**
 * Update Hotel (Admin)
 */
export const updateHotel = async (id, hotelData) => {
  const response = await api.put(`/hotels/${id}`, hotelData);
  return response.data.data;
};

/**
 * Delete Hotel (Admin)
 */
export const deleteHotel = async (id) => {
  await api.delete(`/hotels/${id}`);
};

/**
 * Featured Hotels
 */
export const getFeaturedHotels = async () => {
  const response = await api.get("/hotels/featured");
  return response.data.data;
};

/**
 * Hotels By City
 */
export const getHotelsByCity = async (city) => {
  const response = await api.get(`/hotels/city/${city}`);
  return response.data.data;
};