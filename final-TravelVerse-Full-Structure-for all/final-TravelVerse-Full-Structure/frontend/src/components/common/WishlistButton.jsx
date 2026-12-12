import { useEffect, useState } from "react";
import {
  isInWishlist,
  toggleWishlist,
} from "../../services/wishlistService";

function WishlistButton({ item }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (item?.id) {
      setSaved(isInWishlist(item.id));
    }
  }, [item]);

  const handleClick = () => {
    toggleWishlist(item);
    setSaved(isInWishlist(item.id));
  };

  return (
    <button
      className={`wishlist-btn ${
        saved ? "active" : ""
      }`}
      onClick={handleClick}
      title={
        saved
          ? "Remove from Wishlist"
          : "Add to Wishlist"
      }
    >
      {saved ? "❤️ Saved" : "🤍 Wishlist"}
    </button>
  );
}

export default WishlistButton;