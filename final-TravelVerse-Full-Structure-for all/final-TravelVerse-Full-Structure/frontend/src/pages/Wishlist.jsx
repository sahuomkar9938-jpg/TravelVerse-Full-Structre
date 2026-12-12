import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import {
  getWishlist,
  removeFromWishlist,
} from "../services/wishlistService";

import "../styles/wishlist.css";

function Wishlist() {
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = () => {
    const data = getWishlist();
    setWishlist(data);
  };

  const filteredWishlist = useMemo(() => {
    return wishlist.filter((item) => {
      const matchSearch =
        item.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.location
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchFilter =
        filter === "ALL"
          ? true
          : item.type === filter;

      return matchSearch && matchFilter;
    });
  }, [wishlist, search, filter]);

  const totalItems = wishlist.length;

  const totalHotels = wishlist.filter(
    (i) => i.type === "HOTEL"
  ).length;

  const totalFlights = wishlist.filter(
    (i) => i.type === "FLIGHT"
  ).length;

  const totalPackages = wishlist.filter(
    (i) => i.type === "PACKAGE"
  ).length;

  const handleRemove = (id) => {
    removeFromWishlist(id);
    loadWishlist();
  };

  const handleView = (item) => {
    switch (item.type) {
      case "HOTEL":
        navigate(`/hotels/${item.id}`);
        break;

      case "FLIGHT":
        navigate(`/flight/${item.id}`);
        break;

      case "PACKAGE":
        navigate(`/packages/${item.id}`);
        break;

      case "DESTINATION":
        navigate(`/destinations/${item.id}`);
        break;

      default:
        break;
    }
  };

  const handleBook = (item) => {
    navigate("/checkout", {
      state: item,
    });
  };

  return (
    <>
      <Navbar />

      <div className="wishlist-page">

        {/* HERO */}

        <section className="wishlist-hero">
          <div className="wishlist-hero-overlay"></div>

          <div className="wishlist-hero-content">

            <span className="wishlist-badge">
              ❤️ My Wishlist
            </span>

            <h1>
              Save your favourite trips
            </h1>

            <p>
              Manage your favourite hotels,
              destinations, flights and
              holiday packages from one place.
            </p>

          </div>
        </section>

        <main className="wishlist-main">

          <div className="wishlist-container">

            {/* STATS */}

            <div className="wishlist-stats-grid">

              <div className="wishlist-stat-card">
                <div className="wishlist-stat-icon">
                  ❤️
                </div>

                <div>
                  <h3>{totalItems}</h3>
                  <p>Total Saved</p>
                </div>
              </div>

              <div className="wishlist-stat-card">
                <div className="wishlist-stat-icon blue">
                  🏨
                </div>

                <div>
                  <h3>{totalHotels}</h3>
                  <p>Hotels</p>
                </div>
              </div>

              <div className="wishlist-stat-card">
                <div className="wishlist-stat-icon green">
                  ✈️
                </div>

                <div>
                  <h3>{totalFlights}</h3>
                  <p>Flights</p>
                </div>
              </div>

              <div className="wishlist-stat-card">
                <div className="wishlist-stat-icon orange">
                  🎒
                </div>

                <div>
                  <h3>{totalPackages}</h3>
                  <p>Packages</p>
                </div>
              </div>

            </div>

            {/* SEARCH */}

            <div className="wishlist-toolbar">

              <div className="wishlist-search-box">

                <input
                  type="text"
                  placeholder="Search wishlist..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                />

              </div>

              <div className="wishlist-filter-group">

                <button
                  className={
                    filter === "ALL"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("ALL")
                  }
                >
                  All
                </button>

                <button
                  className={
                    filter === "HOTEL"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("HOTEL")
                  }
                >
                  Hotels
                </button>

                <button
                  className={
                    filter === "FLIGHT"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("FLIGHT")
                  }
                >
                  Flights
                </button>

                <button
                  className={
                    filter === "PACKAGE"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("PACKAGE")
                  }
                >
                  Packages
                </button>

                <button
                  className={
                    filter === "DESTINATION"
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter("DESTINATION")
                  }
                >
                  Destinations
                </button>

              </div>

            </div>
                        {/* EMPTY STATE */}

            {filteredWishlist.length === 0 ? (

              <div className="wishlist-empty-card">

                <div className="wishlist-empty-icon">
                  ❤️
                </div>

                <h2>No Wishlist Items</h2>

                <p>
                  You haven't added anything to
                  your wishlist yet.
                </p>

                <button
                  onClick={() =>
                    navigate("/hotels")
                  }
                >
                  Explore Hotels
                </button>

              </div>

            ) : (

              <div className="wishlist-grid">

                {filteredWishlist.map((item) => (

                  <div
                    key={item.id}
                    className="wishlist-card"
                  >

                    <div className="wishlist-card-image">

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <button
                        className="wishlist-remove-btn"
                        onClick={() =>
                          handleRemove(item.id)
                        }
                      >
                        ❤️
                      </button>

                    </div>

                    <div className="wishlist-card-content">

                      <div className="wishlist-card-top">

                        <span className="wishlist-type-pill">
                          {item.type}
                        </span>

                        <span className="wishlist-rating-pill">

                          ⭐ {item.rating || 4.8}

                        </span>

                      </div>

                      <h3>{item.name}</h3>

                      <p className="wishlist-location">

                        📍{" "}
                        {item.location ||
                          item.city ||
                          item.destination ||
                          "Travel Destination"}

                      </p>

                      <p className="wishlist-description">

                        {item.description ||
                          "Experience premium travel with TravelVerse."}

                      </p>

                      <div className="wishlist-tags">

                        <span>

                          ₹
                          {item.price?.toLocaleString?.() ??
                            item.price}

                        </span>

                        <span>

                          {item.category ||
                            item.type}

                        </span>

                      </div>

                      <div className="wishlist-actions">

                        <button
                          className="wishlist-explore-btn"
                          onClick={() =>
                            handleView(item)
                          }
                        >
                          View Details
                        </button>

                        <button
                          className="wishlist-explore-btn"
                          onClick={() =>
                            handleBook(item)
                          }
                        >
                          Book Now
                        </button>

                        <button
                          className="wishlist-delete-btn"
                          onClick={() =>
                            handleRemove(item.id)
                          }
                        >
                          Remove
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            )}
                    </div>
      </main>
    </div>

    <Footer />
    </>
  );
}

export default Wishlist;