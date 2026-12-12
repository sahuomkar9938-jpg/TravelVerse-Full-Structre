import api from "./api";

/**
 * ==========================
 * GET ALL PACKAGES
 * ==========================
 */
export const getPackages = async () => {
  const response = await api.get("/packages");
  return response.data.data;
};

/**
 * ==========================
 * GET PACKAGE BY ID
 * ==========================
 */
export const getPackageById = async (id) => {
  const response = await api.get(`/packages/${id}`);
  return response.data.data;
};

/**
 * ==========================
 * GET FEATURED PACKAGES
 * ==========================
 */
export const getFeaturedPackages = async () => {
  const response = await api.get("/packages/featured");
  return response.data.data;
};

/**
 * ==========================
 * GET PACKAGES BY CATEGORY
 * ==========================
 */
export const getPackagesByCategory = async (category) => {
  const response = await api.get(
    `/packages/category/${category}`
  );

  return response.data.data;
};

/**
 * ==========================
 * CREATE PACKAGE (ADMIN)
 * ==========================
 */
export const createPackage = async (packageData) => {
  const response = await api.post(
    "/packages",
    packageData
  );

  return response.data.data;
};

/**
 * ==========================
 * UPDATE PACKAGE (ADMIN)
 * ==========================
 */
export const updatePackage = async (
  id,
  packageData
) => {
  const response = await api.put(
    `/packages/${id}`,
    packageData
  );

  return response.data.data;
};

/**
 * ==========================
 * DELETE PACKAGE (ADMIN)
 * ==========================
 */
export const deletePackage = async (id) => {
  const response = await api.delete(
    `/packages/${id}`
  );

  return response.data;
};