import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/package-details.css";

/**
 * IMPORTANT:
 * UI intentionally same rakha gaya hai.
 * Sirf booking flow ko checkout + backend compatible
 * aur refresh-safe banaya gaya hai.
 */

const PACKAGE_DATA = [
  {
    id: 1,
    title: "Bali Luxury Escape",
    destination: "Bali, Indonesia",
    price: "₹48,999",
    priceValue: 48999,
    duration: "5 Nights / 6 Days",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    hotel: "5-Star Beach Resort",
    transfer: "Airport Pickup Included",
    meals: "Breakfast + Dinner",
    description:
      "Experience a luxury tropical getaway in Bali with premium beachfront stays, guided island experiences and curated wellness moments.",
    highlights: [
      "Luxury beach resort stay",
      "Private airport transfer",
      "Daily breakfast & dinner",
      "Ubud + beachside sightseeing",
    ],
  },
  {
    id: 2,
    title: "Dubai Premium Holiday",
    destination: "Dubai, UAE",
    price: "₹62,499",
    priceValue: 62499,
    duration: "4 Nights / 5 Days",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
    hotel: "Downtown Luxury Hotel",
    transfer: "Private Transfer Included",
    meals: "Breakfast Included",
    description:
      "Discover Dubai’s luxury skyline, desert adventures and premium hospitality with a curated city holiday experience.",
    highlights: [
      "Luxury downtown hotel",
      "Desert safari experience",
      "Private airport transfer",
      "City sightseeing access",
    ],
  },
  {
    id: 3,
    title: "Swiss Alps Honeymoon",
    destination: "Switzerland",
    price: "₹1,24,999",
    priceValue: 124999,
    duration: "6 Nights / 7 Days",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    hotel: "Mountain View Chalet",
    transfer: "Rail Pass + Pickup",
    meals: "Breakfast Included",
    description:
      "A romantic Switzerland escape across scenic alpine towns, premium stays and unforgettable mountain experiences.",
    highlights: [
      "Swiss alpine resort stay",
      "Scenic rail connectivity",
      "Romantic honeymoon package",
      "Mountain excursions included",
    ],
  },
  {
    id: 4,
    title: "Thailand Island Discovery",
    destination: "Phuket + Krabi",
    price: "₹39,999",
    priceValue: 39999,
    duration: "5 Nights / 6 Days",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1200&q=80",
    hotel: "Beachfront Resort",
    transfer: "Shared Airport Transfer",
    meals: "Breakfast Included",
    description:
      "Relax on Thailand’s island beaches with tropical stays, local island hopping and scenic sunset experiences.",
    highlights: [
      "Phuket + Krabi stay",
      "Island excursion access",
      "Beachfront resort",
      "Breakfast included",
    ],
  },
];

function PackageDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const packageId = Number(id);

  const selectedPackage = useMemo(() => {
    return (
      PACKAGE_DATA.find((item) => item.id === packageId) ||
      PACKAGE_DATA[0]
    );
  }, [packageId]);

  const [guests, setGuests] = useState(2);
  const [rooms, setRooms] = useState(1);

  const safePriceValue = Number(
    selectedPackage?.priceValue || 0
  );

  const totalAmount = useMemo(() => {
    return safePriceValue * guests;
  }, [safePriceValue, guests]);

  const handleBookPackage = () => {
    if (!selectedPackage) return;

    const bookingData = {
      bookingType: "PACKAGE",
      itemId: selectedPackage.id,
      itemName: selectedPackage.title,
      itemImage: selectedPackage.image,

      checkIn: null,
      checkOut: null,

      guests,
      rooms,
      totalAmount,

      destination: selectedPackage.destination,
      duration: selectedPackage.duration,
      rating: selectedPackage.rating,
      hotel: selectedPackage.hotel,
      transfer: selectedPackage.transfer,
      meals: selectedPackage.meals,
      description: selectedPackage.description,
      packagePrice: selectedPackage.price,
      priceValue: safePriceValue,
    };

    // IMPORTANT:
    // refresh-safe checkout flow
    sessionStorage.setItem(
      "travelverseCheckout",
      JSON.stringify(bookingData)
    );

    navigate("/checkout", {
      state: { bookingData },
    });
  };

  if (!selectedPackage) {
    return (
      <>
        <Navbar />
        <main className="package-details-page">
          <div className="package-details-empty">
            <h2>Package not found</h2>
            <p>
              The selected package could not be
              found.
            </p>
            <button
              onClick={() => navigate("/packages")}
            >
              Back to Packages
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="package-details-page">
        <section className="package-details-hero">
          <div className="package-details-hero-content">
            <span className="package-details-chip">
              Holiday Package
            </span>
            <h1>{selectedPackage.title}</h1>
            <p>
              Explore {selectedPackage.destination} with a premium
              TravelVerse package experience.
            </p>
          </div>
        </section>

        <section className="package-details-shell">
          <div className="package-details-main">
            <div className="package-banner-card">
              <img
                src={selectedPackage.image}
                alt={selectedPackage.title}
                className="package-banner-image"
              />

              <div className="package-banner-overlay">
                <div className="package-banner-badge">
                  ⭐ {selectedPackage.rating}
                </div>
                <div className="package-banner-price">
                  {selectedPackage.price}
                </div>
              </div>
            </div>

            <div className="package-content-card">
              <div className="package-section-head">
                <h2>About this package</h2>
                <p>
                  Premium itinerary curated for
                  travelers looking for comfort,
                  sightseeing and a memorable holiday
                  experience.
                </p>
              </div>

              <p className="package-description">
                {selectedPackage.description}
              </p>

              <div className="package-info-grid">
                <div className="package-info-item">
                  <span>Destination</span>
                  <strong>
                    {selectedPackage.destination}
                  </strong>
                </div>

                <div className="package-info-item">
                  <span>Duration</span>
                  <strong>
                    {selectedPackage.duration}
                  </strong>
                </div>

                <div className="package-info-item">
                  <span>Hotel</span>
                  <strong>
                    {selectedPackage.hotel}
                  </strong>
                </div>

                <div className="package-info-item">
                  <span>Meals</span>
                  <strong>
                    {selectedPackage.meals}
                  </strong>
                </div>

                <div className="package-info-item">
                  <span>Transfers</span>
                  <strong>
                    {selectedPackage.transfer}
                  </strong>
                </div>

                <div className="package-info-item">
                  <span>Package Rating</span>
                  <strong>
                    {selectedPackage.rating} / 5
                  </strong>
                </div>
              </div>
            </div>

            <div className="package-content-card">
              <div className="package-section-head">
                <h2>Highlights</h2>
                <p>
                  What makes this package worth
                  booking through TravelVerse.
                </p>
              </div>

              <div className="package-highlights-list">
                {selectedPackage.highlights?.map(
                  (item, index) => (
                    <div
                      className="package-highlight-item"
                      key={index}
                    >
                      <span>✓</span>
                      <p>{item}</p>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          <aside className="package-booking-sidebar">
            <div className="package-booking-card">
              <div className="package-booking-head">
                <h3>Book this package</h3>
                <p>
                  Review your guest count and proceed
                  to secure checkout.
                </p>
              </div>

              <div className="package-booking-price">
                <span>Starting from</span>
                <strong>{selectedPackage.price}</strong>
              </div>

              <div className="package-booking-input">
                <label>Guests</label>
                <select
                  value={guests}
                  onChange={(e) =>
                    setGuests(Number(e.target.value))
                  }
                >
                  <option value={1}>1 Guest</option>
                  <option value={2}>2 Guests</option>
                  <option value={3}>3 Guests</option>
                  <option value={4}>4 Guests</option>
                  <option value={5}>5 Guests</option>
                  <option value={6}>6 Guests</option>
                </select>
              </div>

              <div className="package-booking-input">
                <label>Rooms</label>
                <select
                  value={rooms}
                  onChange={(e) =>
                    setRooms(Number(e.target.value))
                  }
                >
                  <option value={1}>1 Room</option>
                  <option value={2}>2 Rooms</option>
                  <option value={3}>3 Rooms</option>
                  <option value={4}>4 Rooms</option>
                </select>
              </div>

              <div className="package-booking-total">
                <span>Total Package Amount</span>
                <strong>
                  ₹{Number(totalAmount).toLocaleString()}
                </strong>
              </div>

              <button
                className="package-book-btn"
                onClick={handleBookPackage}
              >
                Continue to Checkout
              </button>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default PackageDetails;