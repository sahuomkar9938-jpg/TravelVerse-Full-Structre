import api from "./api";

/**
 * ======================================
 * CREATE BOOKING
 * ======================================
 */
export const createBooking = async (bookingData) => {

  const response = await api.post(
    "/bookings",
    bookingData
  );

  return response.data.data;
};

/**
 * ======================================
 * GET MY BOOKINGS
 * ======================================
 */
export const getBookings = async () => {

  const response = await api.get(
    "/bookings"
  );

  return response.data.data;
};

/**
 * ======================================
 * GET BOOKING BY ID
 * ======================================
 */
export const getBookingById = async (id) => {

  const response = await api.get(
    `/bookings/${id}`
  );

  return response.data.data;
};

/**
 * ======================================
 * CANCEL BOOKING
 * ======================================
 */
export const cancelBooking = async (id) => {

  const response = await api.patch(
    `/bookings/${id}/cancel`
  );

  return response.data.data;
};

/**
 * ======================================
 * ADMIN : GET ALL BOOKINGS
 * ======================================
 */
export const getAllBookings = async () => {

  const response = await api.get(
    "/bookings/admin/all"
  );

  return response.data.data;
};

/**
 * ======================================
 * ADMIN : UPDATE BOOKING
 * ======================================
 */
export const updateBookingStatus = async (
  id,
  booking
) => {

  const response = await api.put(
    `/bookings/admin/${id}`,
    booking
  );

  return response.data.data;
};

/**
 * ======================================
 * ADMIN : UPDATE PAYMENT STATUS
 * ======================================
 */
export const updatePaymentStatus = async (
  id,
  paymentStatus
) => {

  const response = await api.put(
    `/bookings/admin/${id}`,
    {
      paymentStatus,
    }
  );

  return response.data.data;
};

/**
 * ======================================
 * ADMIN : DELETE BOOKING
 * ======================================
 */
export const deleteBooking = async (id) => {

  const response = await api.delete(
    `/bookings/admin/${id}`
  );

  return response.data.data;
};