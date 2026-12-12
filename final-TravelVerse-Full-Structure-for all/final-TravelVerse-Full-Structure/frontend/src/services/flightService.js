import api from "./api";

/**
 * ==========================
 * GET ALL FLIGHTS
 * ==========================
 */
export const getFlights = async () => {
  const response = await api.get("/flights");
  return response.data.data;
};

/**
 * ==========================
 * GET FLIGHT BY ID
 * ==========================
 */
export const getFlightById = async (id) => {
  const response = await api.get(`/flights/${id}`);
  return response.data.data;
};

/**
 * ==========================
 * SEARCH FLIGHTS
 * ==========================
 */
export const searchFlights = async (from, to) => {
  const response = await api.get("/flights/search", {
    params: {
      from,
      to,
    },
  });

  return response.data.data;
};

/**
 * ==========================
 * CREATE FLIGHT (ADMIN)
 * ==========================
 */
export const createFlight = async (flightData) => {
  const response = await api.post(
    "/flights",
    flightData
  );

  return response.data.data;
};

/**
 * ==========================
 * UPDATE FLIGHT (ADMIN)
 * ==========================
 */
export const updateFlight = async (
  id,
  flightData
) => {
  const response = await api.put(
    `/flights/${id}`,
    flightData
  );

  return response.data.data;
};

/**
 * ==========================
 * DELETE FLIGHT (ADMIN)
 * ==========================
 */
export const deleteFlight = async (id) => {
  const response = await api.delete(
    `/flights/${id}`
  );

  return response.data;
};