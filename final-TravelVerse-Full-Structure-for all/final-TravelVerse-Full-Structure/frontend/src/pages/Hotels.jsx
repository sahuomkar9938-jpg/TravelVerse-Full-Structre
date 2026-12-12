import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import WishlistButton from "../components/common/WishlistButton";
import { getHotels } from "../services/hotelService";
import "../styles/hotels.css";

function Hotels() {
  const navigate = useNavigate();

  const [searchData, setSearchData] = useState({
    city: "",
    checkIn: "",
    checkOut: "",
    guests: "2 Guests • 1 Room",
  });

  const [filters, setFilters] = useState({
    maxPrice: 30000,
    minRating: 0,
    breakfastIncluded: false,
    freeCancellation: false,
  });

  // const hotels = [
  //   {
  //     id: 1,
  //     name: "Grand Marina Palace",
  //     city: "Dubai",
  //     area: "Dubai Marina",
  //     rating: 4.8,
  //     reviews: 1284,
  //     price: 12499,
  //     oldPrice: 15999,
  //     image:
  //       "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1600&auto=format&fit=crop",
  //     description:
  //       "Luxury waterfront stay with rooftop pool, skyline views and premium dining.",
  //     amenities: ["Free Breakfast", "Pool", "Free WiFi", "Airport Transfer"],
  //     cancellation: true,
  //     breakfast: true,
  //     type: "Luxury Stay",
  //   },
  //   {
  //     id: 2,
  //     name: "Palm Crown Resort",
  //     city: "Dubai",
  //     area: "Palm Jumeirah",
  //     rating: 4.7,
  //     reviews: 942,
  //     price: 18999,
  //     oldPrice: 22999,
  //     image:
  //       "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1600&auto=format&fit=crop",
  //     description:
  //       "Beachside resort with private access, premium rooms and family-friendly facilities.",
  //     amenities: ["Beach Access", "Breakfast", "Spa", "Free Cancellation"],
  //     cancellation: true,
  //     breakfast: true,
  //     type: "Beach Resort",
  //   },
  //   {
  //     id: 3,
  //     name: "Skyline Business Hotel",
  //     city: "Dubai",
  //     area: "Downtown Dubai",
  //     rating: 4.4,
  //     reviews: 634,
  //     price: 8999,
  //     oldPrice: 11999,
  //     image:
  //       "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1600&auto=format&fit=crop",
  //     description:
  //       "Modern business hotel close to major attractions with fast check-in and city access.",
  //     amenities: ["WiFi", "Gym", "Breakfast", "City View"],
  //     cancellation: false,
  //     breakfast: true,
  //     type: "Business Hotel",
  //   },
  //   {
  //     id: 4,
  //     name: "Royal Orchid Suites",
  //     city: "Dubai",
  //     area: "Bur Dubai",
  //     rating: 4.2,
  //     reviews: 517,
  //     price: 7499,
  //     oldPrice: 9999,
  //     image:
  //       "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1600&auto=format&fit=crop",
  //     description:
  //       "Comfortable suites with spacious rooms, ideal for family and long stays.",
  //     amenities: ["Family Rooms", "Kitchenette", "Breakfast", "Parking"],
  //     cancellation: true,
  //     breakfast: true,
  //     type: "Family Stay",
  //   },
  //   {
  //     id: 5,
  //     name: "Ocean Pearl Residency",
  //     city: "Dubai",
  //     area: "JBR Beach",
  //     rating: 4.6,
  //     reviews: 881,
  //     price: 15499,
  //     oldPrice: 19499,
  //     image:
  //       "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1600&auto=format&fit=crop",
  //     description:
  //       "Elegant hotel near the beach with premium rooms, sea views and romantic ambiance.",
  //     amenities: ["Sea View", "Breakfast", "Pool", "Free WiFi"],
  //     cancellation: true,
  //     breakfast: true,
  //     type: "Premium Hotel",
  //   },
  //   {
  //     id: 6,
  //     name: "City Nest Inn",
  //     city: "Dubai",
  //     area: "Deira",
  //     rating: 4.0,
  //     reviews: 402,
  //     price: 5999,
  //     oldPrice: 7999,
  //     image:
  //       "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1600&auto=format&fit=crop",
  //     description:
  //       "Affordable city hotel with clean rooms, central connectivity and budget-friendly pricing.",
  //     amenities: ["WiFi", "AC", "Room Service", "Front Desk"],
  //     cancellation: false,
  //     breakfast: false,
  //     type: "Budget Stay",
  //   },
  // ];

  const [hotels, setHotels] = useState([]);

  useEffect(() => {
  const loadHotels = async () => {
    try {
      const data = await getHotels();

      const formattedHotels = data.map((hotel) => ({
        id: hotel.id,
        name: hotel.name,
        city: hotel.city,
        area: hotel.location,
        rating: hotel.rating,
        reviews: 500,
        price: hotel.price,
        oldPrice: hotel.price + 2000,
        image: hotel.image,
        description: hotel.description,
        amenities: hotel.amenities
          ? hotel.amenities.split(",")
          : [],
        cancellation:
          hotel.cancellationPolicy &&
          hotel.cancellationPolicy.toLowerCase().includes("free"),
        breakfast: true,
        type: hotel.roomType || "Hotel",
      }));

      console.log("API Data:", data);
console.log("Formatted Hotels:", formattedHotels);


      setHotels(formattedHotels);
    } catch (error) {
      console.error("Failed to load hotels", error);
    }
  };

  loadHotels();
}, []);

  const handleSearchChange = (e) => {
    const { name, value } = e.target;

    setSearchData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const filteredHotels = useMemo(() => {

    console.log("Hotels State:", hotels);
  console.log("Search Data:", searchData);
  
  return hotels.filter((hotel) => {
    const searchText = searchData.city.toLowerCase();

    const matchesCity =
      hotel.city
        ?.toLowerCase()
        .includes(searchText) ||
      hotel.location
        ?.toLowerCase()
        .includes(searchText) ||
      hotel.name
        ?.toLowerCase()
        .includes(searchText);

    const matchesPrice =
      Number(hotel.price) <= Number(filters.maxPrice);

    const matchesRating =
      Number(hotel.rating) >= Number(filters.minRating);

    const matchesBreakfast =
      !filters.breakfastIncluded ||
      hotel.amenities
        ?.toLowerCase()
        .includes("breakfast");

    const matchesCancellation =
      !filters.freeCancellation ||
      hotel.cancellationPolicy
        ?.toLowerCase()
        .includes("free");

    return (
      matchesCity &&
      matchesPrice &&
      matchesRating &&
      matchesBreakfast &&
      matchesCancellation
    );
  });
}, [hotels, searchData, filters]);

const handleBookHotel = (hotel) => {
  const bookingData = {
    itemId: hotel.id,

    bookingType: "HOTEL",

    itemName: hotel.name,

    itemImage: hotel.image,

    hotelName: hotel.name,

    destination: `${hotel.area}, ${hotel.city}`,

    location: `${hotel.area}, ${hotel.city}`,

    city: hotel.city,

    area: hotel.area,

    checkIn: searchData.checkIn || "",

    checkOut: searchData.checkOut || "",

    guests: 2,

    rooms: 1,

    price: hotel.price,

    totalAmount: hotel.price,

    baseFare: hotel.price,

    taxes: 0,

    convenienceFee: 0,

    rating: hotel.rating,

    description: hotel.description,
  };

  sessionStorage.setItem(
    "travelverseCheckout",
    JSON.stringify(bookingData)
  );

  navigate("/checkout", {
    state: {
      bookingData,
    },
  });
};

  return (
    <>
      <Navbar />

      <div className="hotels-page">
        {/* HERO */}
        <section className="hotels-hero">
          <div className="hotels-hero-overlay"></div>

          <div className="hotels-hero-content">
            <span className="hotels-badge">
              Premium Hotels • Best Stays • Instant Booking
            </span>

            <h1>Find the perfect hotel for your next stay</h1>

            <p>
              Compare luxury resorts, family stays and budget hotels with a
              clean travel booking experience built for modern travellers.
            </p>
          </div>

          {/* SEARCH CARD */}
          <div className="hotel-search-card">
            <div className="hotel-search-grid">
              <div className="hotel-search-field">
                <label>City / Area / Hotel</label>
                <input
                  type="text"
                  name="city"
                  placeholder="Search city or hotel..."
                  value={searchData.city}
                  onChange={handleSearchChange}
                />
              </div>

              <div className="hotel-search-field">
                <label>Check In</label>
                <input
                  type="date"
                  name="checkIn"
                  value={searchData.checkIn}
                  onChange={handleSearchChange}
                />
              </div>

              <div className="hotel-search-field">
                <label>Check Out</label>
                <input
                  type="date"
                  name="checkOut"
                  value={searchData.checkOut}
                  onChange={handleSearchChange}
                />
              </div>

              <div className="hotel-search-field">
                <label>Guests & Rooms</label>
                <select
                  name="guests"
                  value={searchData.guests}
                  onChange={handleSearchChange}
                >
                  <option>1 Guest • 1 Room</option>
                  <option>2 Guests • 1 Room</option>
                  <option>2 Guests • 2 Rooms</option>
                  <option>3 Guests • 1 Room</option>
                  <option>4 Guests • 2 Rooms</option>
                </select>
              </div>

              <button className="hotel-search-btn">
                Search Hotels
              </button>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="hotels-results-section">
          <div className="hotels-results-container">
            {/* FILTER PANEL */}
            <aside className="hotel-filter-panel">
              <div className="hotel-filter-card">
                <h3>Filters</h3>

                <div className="hotel-filter-block">
                  <h4>Price Range</h4>

                  <input
                    type="range"
                    min="4000"
                    max="30000"
                    step="500"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      setFilters((prev) => ({
                        ...prev,
                        maxPrice: Number(e.target.value),
                      }))
                    }
                    className="hotel-price-range"
                  />

                  <div className="hotel-price-info">
                    Up to ₹{filters.maxPrice.toLocaleString("en-IN")}
                  </div>
                </div>

                <div className="hotel-filter-block">
                  <h4>Minimum Rating</h4>

                  <div className="rating-filter-list">
                    {[0, 4, 4.5].map((rating) => (
                      <button
                        key={rating}
                        type="button"
                        className={`rating-chip ${
                          filters.minRating === rating ? "active" : ""
                        }`}
                        onClick={() =>
                          setFilters((prev) => ({
                            ...prev,
                            minRating: rating,
                          }))
                        }
                      >
                        {rating === 0 ? "All" : `${rating}+`}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="hotel-filter-block">
                  <h4>Popular Preferences</h4>

                  <label className="hotel-check">
                    <input
                      type="checkbox"
                      checked={filters.breakfastIncluded}
                      onChange={() =>
                        setFilters((prev) => ({
                          ...prev,
                          breakfastIncluded: !prev.breakfastIncluded,
                        }))
                      }
                    />
                    <span>Breakfast Included</span>
                  </label>

                  <label className="hotel-check">
                    <input
                      type="checkbox"
                      checked={filters.freeCancellation}
                      onChange={() =>
                        setFilters((prev) => ({
                          ...prev,
                          freeCancellation: !prev.freeCancellation,
                        }))
                      }
                    />
                    <span>Free Cancellation</span>
                  </label>
                </div>
              </div>
            </aside>

            {/* HOTEL LIST */}
            <div className="hotel-results-panel">
              <div className="hotel-results-topbar">
                <div>
                  <h2>Hotels in {searchData.city}</h2>
                  <p>
                    {filteredHotels.length} hotel
                    {filteredHotels.length !== 1 ? "s" : ""} found
                  </p>
                </div>

                <div className="hotel-sort-box">
                  <span>Sorted by:</span>
                  <strong>Recommended</strong>
                </div>
              </div>

              {filteredHotels.length === 0 ? (
                <div className="no-hotels-card">
                  <div className="no-hotels-icon">🏨</div>
                  <h3>No hotels found</h3>
                  <p>
                    Try changing city, rating or price filters to see more hotel
                    options.
                  </p>
                </div>
              ) : (
                <div className="hotel-results-list">
                  {filteredHotels.map((hotel) => (
                    <div className="hotel-card" key={hotel.id}>
                      <div className="hotel-card-image">
                        <img src={hotel.image} alt={hotel.name} />
                        <span className="hotel-type-badge">
                          {hotel.type}
                        </span>
                      </div>

                      <div className="hotel-card-body">
                        <div className="hotel-card-main">
                          <div className="hotel-info-col">
                            <div className="hotel-top-row">
                              <div>
                                <h3>{hotel.name}</h3>
                                <p>
                                  📍 {hotel.area}, {hotel.city}
                                </p>
                              </div>

                              <div className="hotel-rating">
                                ⭐ {hotel.rating}
                              </div>
                            </div>

                            <p className="hotel-description">
                              {hotel.description}
                            </p>

                            <div className="hotel-amenities">
                              {hotel.amenities.map((item, index) => (
                                <span
                                  key={index}
                                  className="amenity-pill"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>

                            <div className="hotel-review-text">
                              {hotel.reviews}+ guest reviews
                            </div>
                          </div>

                          <div className="hotel-price-col">
                            <span className="hotel-old-price">
                              ₹{hotel.oldPrice.toLocaleString("en-IN")}
                            </span>

                            <h2>
                              ₹{hotel.price.toLocaleString("en-IN")}
                            </h2>

                            <p>per night</p>

                           <div className="hotel-card-actions">

  <WishlistButton
    item={{
      id: hotel.id,
      type: "HOTEL",
      name: hotel.name,
      image: hotel.image,
      location: `${hotel.area}, ${hotel.city}`,
      rating: hotel.rating,
      price: hotel.price,
      description: hotel.description,
    }}
  />

  <button
    className="view-hotel-btn"
    onClick={() =>
      navigate(`/hotels/${hotel.id}`)
    }
  >
    View Details
  </button>

  <button
    className="book-hotel-btn"
    onClick={() =>
      handleBookHotel(hotel)
    }
  >
    Book Now
  </button>

</div>

                            <span className="hotel-tax-note">
                              + taxes & fees
                            </span>
                          </div>
                        </div>

                        <div className="hotel-card-footer">
                          <span>
                            {hotel.breakfast
                              ? "🍽 Breakfast Included"
                              : "Breakfast Extra"}
                          </span>

                          <span>
                            {hotel.cancellation
                              ? "↺ Free Cancellation"
                              : "✖ Non-refundable"}
                          </span>

                          <span>Instant Confirmation</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Hotels;