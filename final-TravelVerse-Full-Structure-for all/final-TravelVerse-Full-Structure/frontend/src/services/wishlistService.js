const STORAGE_KEY = "travelverseWishlist";

// Get Wishlist
export const getWishlist = () => {
  return JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );
};

// Save Wishlist
const saveWishlist = (wishlist) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(wishlist)
  );
};

// Check if item exists
export const isInWishlist = (id) => {
  const wishlist = getWishlist();

  return wishlist.some(
    (item) => item.id === id
  );
};

// Add Item
export const addToWishlist = (item) => {
  const wishlist = getWishlist();

  const exists = wishlist.find(
    (i) => i.id === item.id
  );

  if (exists) return;

  wishlist.push(item);

  saveWishlist(wishlist);
};

// Remove Item
export const removeFromWishlist = (id) => {
  const wishlist = getWishlist();

  const updated = wishlist.filter(
    (item) => item.id !== id
  );

  saveWishlist(updated);
};

// Toggle Wishlist
export const toggleWishlist = (item) => {
  if (isInWishlist(item.id)) {
    removeFromWishlist(item.id);
  } else {
    addToWishlist(item);
  }
};

// Count
export const getWishlistCount = () => {
  return getWishlist().length;
};

// Clear Wishlist
export const clearWishlist = () => {
  localStorage.removeItem(STORAGE_KEY);
};