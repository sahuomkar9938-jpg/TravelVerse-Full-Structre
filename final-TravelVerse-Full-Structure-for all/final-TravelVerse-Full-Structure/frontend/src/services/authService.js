import axiosInstance from "../api/axiosConfig";

/**
 * ==========================
 * USER REGISTER
 * ==========================
 */
export const register = async (userData) => {
  try {
    const response = await axiosInstance.post(
      "/api/auth/register",
      userData
    );

    return response.data.data;
  } catch (error) {
    throw error;
  }
};

/**
 * ==========================
 * USER LOGIN
 * ==========================
 */
export const loginUser = async ({
  email,
  password,
}) => {
  try {
    const response = await axiosInstance.post(
      "/api/auth/login",
      {
        email,
        password,
      }
    );

    return response.data.data;
  } catch (error) {
    throw error;
  }
};

/**
 * ==========================
 * ADMIN LOGIN
 * ==========================
 */
export const adminLogin = async ({
  email,
  password,
}) => {
  try {
    const response = await axiosInstance.post(
      "/api/auth/admin/login",
      {
        email,
        password,
      }
    );

    return response.data.data;
  } catch (error) {
    throw error;
  }
};

/**
 * ==========================
 * LOGOUT
 * ==========================
 */
export const logout = () => {
  localStorage.removeItem("travelverseToken");
  localStorage.removeItem("travelverseUser");
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("userRole");
};