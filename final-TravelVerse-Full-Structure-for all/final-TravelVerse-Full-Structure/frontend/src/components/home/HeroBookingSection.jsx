import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/heroBooking.css";

function HeroBookingSection() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("flights");

  const [flightForm, setFlightForm] = useState({
    from: "Delhi",
    to: "Goa",
    departure: "",
    returnDate: "",
    travellers: "1 Traveller",
    travelClass: "Economy",
  });

  const [hotelForm, setHotelForm] = useState({
    city: "Dubai",
    checkIn: "",
    checkOut: "",
    rooms: "1 Room",
    guests: "1 Guest",
  });

  const [packageForm, setPackageForm] = useState({
    destination: "Bali",
    month: "June",
    duration: "3-5 Days",
    budget: "₹10k - ₹25k",
  });

  const handleFlightChange = (field, value) => {
    setFlightForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleHotelChange = (field, value) => {
    setHotelForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePackageChange = (field, value) => {
    setPackageForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFlightSearch = () => {
    navigate("/flight-search", {
      state: {
        searchType: "flight",
        ...flightForm,
      },
    });
  };

  const handleHotelSearch = () => {
    navigate("/hotels", {
      state: {
        searchType: "hotel",
        ...hotelForm,
      },
    });
  };

  const handlePackageSearch = () => {
    navigate("/packages", {
      state: {
        searchType: "package",
        ...packageForm,
      },
    });
  };

  return (
    <section className="hero-booking-section">
      <div className="hero-overlay"></div>

      <div className="hero-booking-container">
        {/* HERO TEXT */}
        <div className="hero-content">
          <span className="hero-badge">
            Explore • Book • Travel
          </span>

          <h1>
            Book Flights, Hotels & Holiday
            Packages
            <br />
            with <span>TravelVerse</span>
          </h1>

          <p>
            Discover destinations, compare
            prices and book your next trip
            with a premium travel experience.
          </p>

          {/* optional clickable hero quick actions */}
          <div className="hero-quick-actions">
            <button
              type="button"
              className="hero-quick-btn"
              onClick={() => navigate("/flights")}
            >
              Explore Flights
            </button>

            <button
              type="button"
              className="hero-quick-btn secondary"
              onClick={() => navigate("/packages")}
            >
              View Packages
            </button>
          </div>
        </div>

        {/* SEARCH BOX */}
        <div className="booking-search-box">
          {/* TABS */}
          <div className="booking-tabs">
            <button
              type="button"
              className={
                activeTab === "flights"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() =>
                setActiveTab("flights")
              }
            >
              ✈ Flights
            </button>

            <button
              type="button"
              className={
                activeTab === "hotels"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() =>
                setActiveTab("hotels")
              }
            >
              🏨 Hotels
            </button>

            <button
              type="button"
              className={
                activeTab === "packages"
                  ? "tab-btn active"
                  : "tab-btn"
              }
              onClick={() =>
                setActiveTab("packages")
              }
            >
              🎁 Packages
            </button>
          </div>

          {/* FLIGHTS TAB */}
          {activeTab === "flights" && (
            <div className="booking-form-grid flights-grid">
              <div className="booking-field">
                <label>From</label>
                <input
                  type="text"
                  placeholder="Delhi"
                  value={flightForm.from}
                  onChange={(e) =>
                    handleFlightChange(
                      "from",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>To</label>
                <input
                  type="text"
                  placeholder="Goa"
                  value={flightForm.to}
                  onChange={(e) =>
                    handleFlightChange(
                      "to",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Departure</label>
                <input
                  type="date"
                  value={flightForm.departure}
                  onChange={(e) =>
                    handleFlightChange(
                      "departure",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Return</label>
                <input
                  type="date"
                  value={flightForm.returnDate}
                  onChange={(e) =>
                    handleFlightChange(
                      "returnDate",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Travellers</label>
                <select
                  value={flightForm.travellers}
                  onChange={(e) =>
                    handleFlightChange(
                      "travellers",
                      e.target.value
                    )
                  }
                >
                  <option>1 Traveller</option>
                  <option>2 Travellers</option>
                  <option>3 Travellers</option>
                  <option>4+ Travellers</option>
                </select>
              </div>

              <div className="booking-field">
                <label>Class</label>
                <select
                  value={flightForm.travelClass}
                  onChange={(e) =>
                    handleFlightChange(
                      "travelClass",
                      e.target.value
                    )
                  }
                >
                  <option>Economy</option>
                  <option>
                    Premium Economy
                  </option>
                  <option>Business</option>
                  <option>First Class</option>
                </select>
              </div>

              <button
                type="button"
                className="hero-search-btn"
                onClick={handleFlightSearch}
              >
                Search Flights
              </button>
            </div>
          )}

          {/* HOTELS TAB */}
          {activeTab === "hotels" && (
            <div className="booking-form-grid hotels-grid">
              <div className="booking-field">
                <label>City / Hotel</label>
                <input
                  type="text"
                  placeholder="Dubai"
                  value={hotelForm.city}
                  onChange={(e) =>
                    handleHotelChange(
                      "city",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Check In</label>
                <input
                  type="date"
                  value={hotelForm.checkIn}
                  onChange={(e) =>
                    handleHotelChange(
                      "checkIn",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Check Out</label>
                <input
                  type="date"
                  value={hotelForm.checkOut}
                  onChange={(e) =>
                    handleHotelChange(
                      "checkOut",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Rooms</label>
                <select
                  value={hotelForm.rooms}
                  onChange={(e) =>
                    handleHotelChange(
                      "rooms",
                      e.target.value
                    )
                  }
                >
                  <option>1 Room</option>
                  <option>2 Rooms</option>
                  <option>3 Rooms</option>
                </select>
              </div>

              <div className="booking-field">
                <label>Guests</label>
                <select
                  value={hotelForm.guests}
                  onChange={(e) =>
                    handleHotelChange(
                      "guests",
                      e.target.value
                    )
                  }
                >
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>

              <button
                type="button"
                className="hero-search-btn"
                onClick={handleHotelSearch}
              >
                Search Hotels
              </button>
            </div>
          )}

          {/* PACKAGES TAB */}
          {activeTab === "packages" && (
            <div className="booking-form-grid packages-grid">
              <div className="booking-field">
                <label>Destination</label>
                <input
                  type="text"
                  placeholder="Bali"
                  value={packageForm.destination}
                  onChange={(e) =>
                    handlePackageChange(
                      "destination",
                      e.target.value
                    )
                  }
                />
              </div>

              <div className="booking-field">
                <label>Departure Month</label>
                <select
                  value={packageForm.month}
                  onChange={(e) =>
                    handlePackageChange(
                      "month",
                      e.target.value
                    )
                  }
                >
                  <option>June</option>
                  <option>July</option>
                  <option>August</option>
                  <option>September</option>
                </select>
              </div>

              <div className="booking-field">
                <label>Duration</label>
                <select
                  value={packageForm.duration}
                  onChange={(e) =>
                    handlePackageChange(
                      "duration",
                      e.target.value
                    )
                  }
                >
                  <option>3-5 Days</option>
                  <option>5-7 Days</option>
                  <option>7-10 Days</option>
                </select>
              </div>

              <div className="booking-field">
                <label>Budget</label>
                <select
                  value={packageForm.budget}
                  onChange={(e) =>
                    handlePackageChange(
                      "budget",
                      e.target.value
                    )
                  }
                >
                  <option>₹10k - ₹25k</option>
                  <option>₹25k - ₹50k</option>
                  <option>₹50k - ₹1L</option>
                  <option>₹1L+</option>
                </select>
              </div>

              <button
                type="button"
                className="hero-search-btn"
                onClick={handlePackageSearch}
              >
                Search Packages
              </button>
            </div>
          )}
        </div>

        {/* TRUST STRIP */}
        <div className="hero-trust-strip">
          <div
            className="trust-item"
            onClick={() => navigate("/about")}
            style={{ cursor: "pointer" }}
          >
            <h3>10K+</h3>
            <p>Happy Travelers</p>
          </div>

          <div
            className="trust-item"
            onClick={() => navigate("/hotels")}
            style={{ cursor: "pointer" }}
          >
            <h3>500+</h3>
            <p>Hotels & Resorts</p>
          </div>

          <div
            className="trust-item"
            onClick={() => navigate("/packages")}
            style={{ cursor: "pointer" }}
          >
            <h3>150+</h3>
            <p>Holiday Packages</p>
          </div>

          <div
            className="trust-item"
            onClick={() => navigate("/contact")}
            style={{ cursor: "pointer" }}
          >
            <h3>24/7</h3>
            <p>Travel Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBookingSection;