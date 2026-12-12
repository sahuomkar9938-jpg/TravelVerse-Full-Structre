import { useMemo } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/hotelDetails.css";

function HotelDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();

  const hotelFromState = location.state?.hotel || null;

  const hotels = [
    {
      id: "1",
      name: "Grand Ocean Resort",
      city: "Goa",
      country: "India",
      location: "Candolim Beach Road, Goa",
      rating: 4.8,
      reviews: "1.9k+ reviews",
      numericReviews: 1900,
      price: "₹6,499",
      pricePerNight: 6499,
      oldPrice: "₹8,999",
      taxes: 899,
      convenienceFee: 249,
      guests: 2,
      rooms: 1,
      nights: 2,
      checkIn: "2026-07-12",
      checkOut: "2026-07-14",
      badge: "20% OFF",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1400&auto=format&fit=crop",
      ],
      description:
        "Luxury beachside stay with infinity pool, premium rooms and easy access to Goa nightlife.",
      roomType: "Deluxe Ocean View Room",
      cancellation:
        "Free cancellation till 24 hours before check-in",
      amenities: [
        "Free Breakfast",
        "Pool",
        "Beach View",
        "Free Wi-Fi",
        "Airport Transfer",
        "Spa & Wellness",
      ],
    },
    {
      id: "2",
      name: "Skyline Palace Hotel",
      city: "Dubai",
      country: "UAE",
      location: "Downtown Dubai, UAE",
      rating: 4.9,
      reviews: "2.6k+ reviews",
      numericReviews: 2600,
      price: "₹12,999",
      pricePerNight: 12999,
      oldPrice: "₹16,499",
      taxes: 1299,
      convenienceFee: 349,
      guests: 2,
      rooms: 1,
      nights: 2,
      checkIn: "2026-07-18",
      checkOut: "2026-07-20",
      badge: "Best Seller",
      image:
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1400&auto=format&fit=crop",
      ],
      description:
        "Premium city-center hotel near major attractions with skyline views and luxury hospitality.",
      roomType: "Executive Skyline Room",
      cancellation:
        "Free cancellation till 48 hours before check-in",
      amenities: [
        "Airport Transfer",
        "Spa",
        "City View",
        "Free Wi-Fi",
        "Breakfast Included",
        "Rooftop Lounge",
      ],
    },
    {
      id: "3",
      name: "Bali Paradise Villas",
      city: "Bali",
      country: "Indonesia",
      location: "Seminyak Beach Area, Bali",
      rating: 4.7,
      reviews: "1.4k+ reviews",
      numericReviews: 1400,
      price: "₹9,499",
      pricePerNight: 9499,
      oldPrice: "₹12,999",
      taxes: 999,
      convenienceFee: 299,
      guests: 2,
      rooms: 1,
      nights: 3,
      checkIn: "2026-08-02",
      checkOut: "2026-08-05",
      badge: "Limited Deal",
      image:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?q=80&w=1400&auto=format&fit=crop",
      ],
      description:
        "Romantic tropical villa experience with private pool, curated dining and honeymoon-perfect ambiance.",
      roomType: "Private Pool Villa",
      cancellation:
        "Free cancellation till 72 hours before check-in",
      amenities: [
        "Private Villa",
        "Breakfast",
        "Couple Friendly",
        "Private Pool",
        "Airport Pickup",
        "Free Wi-Fi",
      ],
    },
    {
      id: "4",
      name: "Marina Bay Suites",
      city: "Singapore",
      country: "Singapore",
      location: "Marina Bay, Singapore",
      rating: 4.8,
      reviews: "1.7k+ reviews",
      numericReviews: 1700,
      price: "₹14,999",
      pricePerNight: 14999,
      oldPrice: "₹18,999",
      taxes: 1499,
      convenienceFee: 349,
      guests: 2,
      rooms: 1,
      nights: 2,
      checkIn: "2026-08-10",
      checkOut: "2026-08-12",
      badge: "Luxury Stay",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1400&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1400&auto=format&fit=crop",
      ],
      description:
        "Elegant premium suites near top attractions with rooftop views and world-class hospitality.",
      roomType: "Luxury Bay View Suite",
      cancellation:
        "Free cancellation till 48 hours before check-in",
      amenities: [
        "Rooftop Pool",
        "Breakfast",
        "City Access",
        "Bay View",
        "Gym Access",
        "Free Wi-Fi",
      ],
    },
  ];

  const hotel = useMemo(() => {
    if (hotelFromState) {
      return {
        id: String(hotelFromState.id),
        name: hotelFromState.name,
        city:
          hotelFromState.city ||
          hotelFromState.location?.split(",")[0] ||
          "Travel Destination",
        country:
          hotelFromState.country ||
          hotelFromState.location?.split(",")[1]?.trim() ||
          "",
        location:
          hotelFromState.location ||
          hotelFromState.city ||
          "Prime Location",
        rating:
          Number(hotelFromState.rating) || 4.7,
        reviews:
          hotelFromState.reviews ||
          "1k+ reviews",
        numericReviews: 1200,
        price:
          hotelFromState.price || "₹9,999",
        pricePerNight:
          Number(
            String(
              hotelFromState.price || "9999"
            ).replace(/[^\d]/g, "")
          ) || 9999,
        oldPrice:
          hotelFromState.oldPrice || "₹12,999",
        taxes: 999,
        convenienceFee: 249,
        guests: 2,
        rooms: 1,
        nights: 2,
        checkIn: "2026-07-12",
        checkOut: "2026-07-14",
        badge:
          hotelFromState.badge || "Featured",
        image: hotelFromState.image,
        gallery: [
          hotelFromState.image,
          hotelFromState.image,
          hotelFromState.image,
        ],
        description:
          hotelFromState.description ||
          "Premium hotel stay with comfort, convenience and great amenities.",
        roomType: "Premium Deluxe Room",
        cancellation:
          "Free cancellation till 24 hours before check-in",
        amenities:
          hotelFromState.amenities || [
            "Free Wi-Fi",
            "Breakfast Included",
            "Airport Transfer",
          ],
      };
    }

    const foundHotel = hotels.find(
      (item) => String(item.id) === String(id)
    );

    return foundHotel || hotels[0];
  }, [hotelFromState, id]);

  const totalAmount =
    hotel.pricePerNight * hotel.nights +
    hotel.taxes +
    hotel.convenienceFee;

  const handleBookHotel = () => {
    const bookingData = {
      id: hotel.id,
      bookingType: "Hotel",
      title: hotel.name,
      subtitle: `${hotel.city} • ${hotel.roomType} • ${hotel.guests} Guests`,
      image: hotel.image,
      from: hotel.city,
      to: hotel.city,
      date: hotel.checkIn,
      travelers: hotel.guests,
      baseFare:
        hotel.pricePerNight * hotel.nights,
      taxes: hotel.taxes,
      convenienceFee:
        hotel.convenienceFee,
      status: "Upcoming",
      hotelName: hotel.name,
      roomType: hotel.roomType,
      checkIn: hotel.checkIn,
      checkOut: hotel.checkOut,
      nights: hotel.nights,
      guests: hotel.guests,
      rooms: hotel.rooms,
      location: hotel.location,
    };

    navigate("/checkout", {
      state: { bookingData },
    });
  };

  return (
    <>
      <Navbar />

      <main className="hotel-details-page">
        <div className="hotel-details-shell">
          {/* HERO */}
          <section className="hotel-hero">
            <div className="hotel-hero-left">
              <span className="hotel-chip">
                Hotel Details
              </span>

              <h1>{hotel.name}</h1>

              <p>{hotel.description}</p>

              <div className="hotel-meta-row">
                <div>
                  <span>Location</span>
                  <strong>
                    {hotel.location}
                  </strong>
                </div>

                <div>
                  <span>Rating</span>
                  <strong>
                    {hotel.rating} ★ (
                    {hotel.reviews})
                  </strong>
                </div>

                <div>
                  <span>Room Type</span>
                  <strong>
                    {hotel.roomType}
                  </strong>
                </div>
              </div>
            </div>

            <div className="hotel-hero-right">
              <div className="hotel-price-card">
                <span className="price-label">
                  Starting From
                </span>

                <h2>
                  ₹{hotel.pricePerNight}/night
                </h2>

                <p>
                  Total stay price for{" "}
                  {hotel.nights} nights:
                  <strong>
                    {" "}
                    ₹{totalAmount}
                  </strong>
                </p>

                <button
                  onClick={handleBookHotel}
                >
                  Book This Hotel
                </button>
              </div>
            </div>
          </section>

          {/* GALLERY */}
          <section className="hotel-gallery-grid">
            <div className="gallery-main">
              <img
                src={hotel.gallery[0]}
                alt={hotel.name}
              />
            </div>

            <div className="gallery-side">
              {hotel.gallery
                .slice(1)
                .map((img, index) => (
                  <div
                    key={index}
                    className="gallery-thumb"
                  >
                    <img
                      src={img}
                      alt={`${hotel.name}-${index}`}
                    />
                  </div>
                ))}
            </div>
          </section>

          {/* MAIN GRID */}
          <section className="hotel-main-grid">
            {/* LEFT */}
            <div className="hotel-left-column">
              <div className="hotel-card">
                <div className="hotel-card-header">
                  <div>
                    <span className="section-chip">
                      Stay Overview
                    </span>
                    <h2>
                      Property information
                    </h2>
                    <p>
                      Review hotel
                      highlights, stay
                      details and included
                      benefits before you
                      continue to checkout.
                    </p>
                  </div>
                </div>

                <div className="hotel-info-grid">
                  <div>
                    <span>Check-In</span>
                    <strong>
                      {hotel.checkIn}
                    </strong>
                  </div>

                  <div>
                    <span>Check-Out</span>
                    <strong>
                      {hotel.checkOut}
                    </strong>
                  </div>

                  <div>
                    <span>Guests</span>
                    <strong>
                      {hotel.guests}
                    </strong>
                  </div>

                  <div>
                    <span>Rooms</span>
                    <strong>
                      {hotel.rooms}
                    </strong>
                  </div>

                  <div>
                    <span>Nights</span>
                    <strong>
                      {hotel.nights}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Cancellation
                    </span>
                    <strong>
                      {
                        hotel.cancellation
                      }
                    </strong>
                  </div>
                </div>
              </div>

              <div className="hotel-card">
                <div className="hotel-card-header">
                  <div>
                    <span className="section-chip">
                      Amenities
                    </span>
                    <h2>
                      What this stay
                      offers
                    </h2>
                    <p>
                      Essential and
                      premium facilities
                      included with your
                      stay.
                    </p>
                  </div>
                </div>

                <div className="amenities-grid">
                  {hotel.amenities.map(
                    (item, index) => (
                      <div
                        key={index}
                        className="amenity-pill"
                      >
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="hotel-card">
                <div className="hotel-card-header">
                  <div>
                    <span className="section-chip">
                      Room Experience
                    </span>
                    <h2>
                      {hotel.roomType}
                    </h2>
                    <p>
                      Spacious room
                      experience curated
                      for comfort,
                      relaxation and a
                      premium stay
                      experience.
                    </p>
                  </div>
                </div>

                <div className="room-highlight-box">
                  <div className="room-highlight-item">
                    <h4>
                      Premium Comfort
                    </h4>
                    <p>
                      Modern interiors,
                      elegant bedding and
                      a calm environment
                      for a relaxing stay.
                    </p>
                  </div>

                  <div className="room-highlight-item">
                    <h4>
                      Flexible Stay
                    </h4>
                    <p>
                      Smooth check-in
                      experience with
                      support, room
                      assistance and
                      flexible
                      cancellation
                      options.
                    </p>
                  </div>

                  <div className="room-highlight-item">
                    <h4>
                      Ideal for Travelers
                    </h4>
                    <p>
                      Suitable for
                      couples, solo
                      travelers and
                      family trips with
                      balanced comfort
                      and value.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <aside className="hotel-right-column">
              <div className="hotel-side-card">
                <span className="section-chip">
                  Fare Summary
                </span>

                <h3>Price breakdown</h3>

                <div className="summary-list">
                  <div>
                    <span>
                      Room Price ×{" "}
                      {hotel.nights} nights
                    </span>
                    <strong>
                      ₹
                      {hotel.pricePerNight *
                        hotel.nights}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Taxes & Charges
                    </span>
                    <strong>
                      ₹{hotel.taxes}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Convenience Fee
                    </span>
                    <strong>
                      ₹
                      {
                        hotel.convenienceFee
                      }
                    </strong>
                  </div>

                  <div className="summary-total">
                    <span>
                      Total Amount
                    </span>
                    <strong>
                      ₹{totalAmount}
                    </strong>
                  </div>
                </div>
              </div>

              <div className="hotel-side-card highlight-card">
                <span className="section-chip dark-chip">
                  Reserve Now
                </span>

                <h3>
                  Continue to secure
                  checkout
                </h3>

                <p>
                  We’ll take you to
                  checkout with this
                  hotel’s room, dates and
                  stay pricing already
                  selected.
                </p>

                <button
                  className="hotel-book-btn"
                  onClick={handleBookHotel}
                >
                  Book This Stay
                </button>
              </div>
            </aside>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default HotelDetails;