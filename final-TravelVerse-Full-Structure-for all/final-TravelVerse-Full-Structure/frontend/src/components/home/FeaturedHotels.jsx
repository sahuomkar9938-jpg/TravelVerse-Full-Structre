import { useNavigate } from "react-router-dom";
import "../../styles/featuredHotels.css";

function FeaturedHotels() {
  const navigate = useNavigate();

  const hotels = [
    {
      id: "1",
      name: "Grand Ocean Resort",
      city: "Goa",
      country: "India",
      location: "Candolim Beach Road, Goa",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",
      rating: "4.8",
      reviews: "1.9k+ reviews",
      price: "₹6,499",
      oldPrice: "₹8,999",
      badge: "20% OFF",
      amenities: [
        "Free Breakfast",
        "Pool",
        "Beach View",
      ],
      description:
        "Luxury beachside stay with infinity pool, premium rooms and easy access to Goa nightlife.",
      pricePerNight: 6499,
      taxes: 899,
      convenienceFee: 249,
      guests: 2,
      rooms: 1,
      nights: 2,
      checkIn: "2026-07-12",
      checkOut: "2026-07-14",
      roomType: "Deluxe Ocean View Room",
      cancellation:
        "Free cancellation till 24 hours before check-in",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1400&auto=format&fit=crop",
      ],
    },
    {
      id: "2",
      name: "Skyline Palace Hotel",
      city: "Dubai",
      country: "UAE",
      location: "Downtown Dubai, UAE",
      image:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400&auto=format&fit=crop",
      rating: "4.9",
      reviews: "2.6k+ reviews",
      price: "₹12,999",
      oldPrice: "₹16,499",
      badge: "Best Seller",
      amenities: [
        "Airport Transfer",
        "Spa",
        "City View",
      ],
      description:
        "Premium city-center hotel near major attractions with skyline views and luxury hospitality.",
      pricePerNight: 12999,
      taxes: 1499,
      convenienceFee: 299,
      guests: 2,
      rooms: 1,
      nights: 2,
      checkIn: "2026-07-18",
      checkOut: "2026-07-20",
      roomType: "Executive Skyline Room",
      cancellation:
        "Free cancellation till 48 hours before check-in",
      gallery: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1400&auto=format&fit=crop",
      ],
    },
    {
      id: "3",
      name: "Bali Paradise Villas",
      city: "Bali",
      country: "Indonesia",
      location: "Seminyak Beach Area, Bali",
      image:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400&auto=format&fit=crop",
      rating: "4.7",
      reviews: "1.4k+ reviews",
      price: "₹9,499",
      oldPrice: "₹12,999",
      badge: "Limited Deal",
      amenities: [
        "Private Villa",
        "Breakfast",
        "Couple Friendly",
      ],
      description:
        "Romantic tropical villa experience with private pool, curated dining and honeymoon-perfect ambiance.",
      pricePerNight: 9499,
      taxes: 1199,
      convenienceFee: 249,
      guests: 2,
      rooms: 1,
      nights: 3,
      checkIn: "2026-08-02",
      checkOut: "2026-08-05",
      roomType: "Private Pool Villa",
      cancellation:
        "Free cancellation till 72 hours before check-in",
      gallery: [
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=1400&auto=format&fit=crop",
      ],
    },
    {
      id: "4",
      name: "Marina Bay Suites",
      city: "Singapore",
      country: "Singapore",
      location: "Marina Bay, Singapore",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",
      rating: "4.8",
      reviews: "1.7k+ reviews",
      price: "₹14,999",
      oldPrice: "₹18,999",
      badge: "Luxury Stay",
      amenities: [
        "Rooftop Pool",
        "Breakfast",
        "City Access",
      ],
      description:
        "Elegant premium suites near top attractions with rooftop views and world-class hospitality.",
      pricePerNight: 14999,
      taxes: 1699,
      convenienceFee: 299,
      guests: 2,
      rooms: 1,
      nights: 2,
      checkIn: "2026-08-10",
      checkOut: "2026-08-12",
      roomType: "Marina View Premium Suite",
      cancellation:
        "Free cancellation till 48 hours before check-in",
      gallery: [
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1455587734955-081b22074882?q=80&w=1400&auto=format&fit=crop",
      ],
    },
  ];

  const handleViewAllHotels = () => {
    navigate("/hotels");
  };

  const handleOpenHotel = (hotel) => {
    navigate(`/hotels/${hotel.id}`, {
      state: { hotel },
    });
  };

  return (
    <section className="featured-hotels-section">
      <div className="featured-hotels-container">
        {/* Header */}
        <div className="featured-hotels-header">
          <div>
            <span className="section-badge">
              Top Hotel Stays
            </span>
            <h2>Featured Hotels & Luxury Stays</h2>
            <p>
              Discover handpicked hotels, beach
              resorts and luxury stays with the
              best prices, premium amenities and
              unforgettable comfort.
            </p>
          </div>

          <button
            className="view-all-hotels-btn"
            onClick={handleViewAllHotels}
          >
            View All Hotels
          </button>
        </div>

        {/* Grid */}
        <div className="featured-hotels-grid">
          {hotels.map((hotel) => (
            <div
              className="hotel-card"
              key={hotel.id}
              onClick={() => handleOpenHotel(hotel)}
              style={{ cursor: "pointer" }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" ||
                  e.key === " "
                ) {
                  handleOpenHotel(hotel);
                }
              }}
            >
              <div className="hotel-image-wrap">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                />

                <div className="hotel-overlay"></div>

                <span className="hotel-badge">
                  {hotel.badge}
                </span>

                <span className="hotel-rating">
                  ⭐ {hotel.rating}
                </span>
              </div>

              <div className="hotel-content">
                <div className="hotel-top">
                  <div>
                    <h3>{hotel.name}</h3>
                    <p className="hotel-city">
                      {hotel.city}, {hotel.country}
                    </p>
                  </div>
                </div>

                <p className="hotel-description">
                  {hotel.description}
                </p>

                <div className="hotel-amenities">
                  {hotel.amenities.map(
                    (item, index) => (
                      <span
                        key={index}
                        className="amenity-pill"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>

                <div className="hotel-bottom">
                  <div className="hotel-price-box">
                    <span>Starting from / night</span>

                    <div className="hotel-price-row">
                      <h4>{hotel.price}</h4>
                      <del>{hotel.oldPrice}</del>
                    </div>

                    <small>{hotel.reviews}</small>
                  </div>

                  <button
                    className="book-hotel-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenHotel(hotel);
                    }}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedHotels;