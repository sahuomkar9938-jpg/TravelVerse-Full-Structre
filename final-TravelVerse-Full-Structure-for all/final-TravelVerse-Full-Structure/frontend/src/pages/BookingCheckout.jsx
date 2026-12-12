import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/bookingCheckout.css";

function BookingCheckout() {
  const navigate = useNavigate();

  const [bookingItem, setBookingItem] = useState(null);

  const [travellerData, setTravellerData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    travellers: "1 Traveller",
    specialRequest: "",
  });

  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [couponMessage, setCouponMessage] = useState("");

  useEffect(() => {
    const savedBooking = localStorage.getItem(
      "travelverseSelectedBookingItem"
    );

    if (savedBooking) {
      try {
        setBookingItem(JSON.parse(savedBooking));
      } catch (error) {
        console.error("Invalid booking data", error);
      }
    }
  }, []);

  const baseAmount = useMemo(() => {
    if (!bookingItem?.amount) return 0;

    const numeric = bookingItem.amount
      .replace(/[₹,]/g, "")
      .trim();

    return Number(numeric) || 0;
  }, [bookingItem]);

  const taxes = Math.round(baseAmount * 0.12);
  const convenienceFee = baseAmount > 0 ? 499 : 0;

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;

    if (appliedCoupon === "TRAVEL10") {
      return Math.min(
        Math.round(baseAmount * 0.1),
        5000
      );
    }

    if (appliedCoupon === "WELCOME5") {
      return Math.min(
        Math.round(baseAmount * 0.05),
        2500
      );
    }

    return 0;
  }, [appliedCoupon, baseAmount]);

  const finalAmount =
    baseAmount + taxes + convenienceFee - discount;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTravellerData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();

    if (!code) {
      setCouponMessage("Please enter a coupon code.");
      setAppliedCoupon("");
      return;
    }

    if (code === "TRAVEL10") {
      setAppliedCoupon("TRAVEL10");
      setCouponMessage(
        "TRAVEL10 applied successfully. 10% discount added."
      );
      return;
    }

    if (code === "WELCOME5") {
      setAppliedCoupon("WELCOME5");
      setCouponMessage(
        "WELCOME5 applied successfully. 5% discount added."
      );
      return;
    }

    setAppliedCoupon("");
    setCouponMessage("Invalid coupon code.");
  };

  const handleProceedPayment = (e) => {
    e.preventDefault();

    if (
      !travellerData.fullName ||
      !travellerData.email ||
      !travellerData.phone ||
      !travellerData.city
    ) {
      alert("Please fill all required traveller details.");
      return;
    }

    const checkoutData = {
      bookingItem,
      travellerData,
      pricing: {
        baseAmount,
        taxes,
        convenienceFee,
        discount,
        finalAmount,
      },
      appliedCoupon,
    };

    localStorage.setItem(
      "travelverseCheckoutData",
      JSON.stringify(checkoutData)
    );

    navigate("/payment");
  };

  if (!bookingItem) {
    return (
      <>
        <Navbar />

        <div className="checkout-empty-page">
          <div className="checkout-empty-card">
            <div className="checkout-empty-icon">
              ✈
            </div>

            <h2>No booking selected</h2>

            <p>
              Please choose a flight, hotel or package
              first before opening checkout.
            </p>

            <button
              onClick={() => navigate("/")}
            >
              Back to Home
            </button>
          </div>
        </div>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="booking-checkout-page">
        {/* HERO */}
        <section className="checkout-hero">
          <div className="checkout-hero-overlay"></div>

          <div className="checkout-hero-content">
            <span className="checkout-badge">
              Secure Booking • Smart Checkout • Fast Payment
            </span>

            <h1>Complete your booking checkout</h1>

            <p>
              Review your selected travel plan, fill
              traveller details and continue to payment
              securely.
            </p>
          </div>
        </section>

        {/* MAIN */}
        <section className="checkout-main">
          <div className="checkout-container">
            <div className="checkout-layout">
              {/* LEFT */}
              <div className="checkout-left">
                {/* SELECTED BOOKING */}
                <div className="checkout-card">
                  <div className="checkout-section-head">
                    <span>Selected Booking</span>
                    <h2>Your chosen travel plan</h2>
                  </div>

                  <div className="selected-booking-card">
                    <div className="selected-booking-image">
                      <img
                        src={
                          bookingItem.image ||
                          "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop"
                        }
                        alt={
                          bookingItem.hotelName ||
                          bookingItem.packageName ||
                          bookingItem.flightName ||
                          bookingItem.destination
                        }
                      />
                    </div>

                    <div className="selected-booking-content">
                      <div className="selected-booking-top">
                        <span className="selected-booking-type">
                          {bookingItem.bookingType ||
                            "Travel Booking"}
                        </span>

                        {bookingItem.rating && (
                          <span className="selected-booking-rating">
                            ⭐ {bookingItem.rating}
                          </span>
                        )}
                      </div>

                      <h3>
                        {bookingItem.hotelName ||
                          bookingItem.packageName ||
                          bookingItem.flightName ||
                          bookingItem.destination ||
                          "Travel Booking"}
                      </h3>

                      <p className="selected-booking-destination">
                        📍{" "}
                        {bookingItem.destination ||
                          "Selected destination"}
                      </p>

                      <div className="selected-booking-meta">
                        {bookingItem.duration && (
                          <span>
                            {bookingItem.duration}
                          </span>
                        )}

                        {bookingItem.roomInfo && (
                          <span>
                            {bookingItem.roomInfo}
                          </span>
                        )}

                        {bookingItem.checkIn && (
                          <span>
                            Check In:{" "}
                            {bookingItem.checkIn}
                          </span>
                        )}

                        {bookingItem.checkOut && (
                          <span>
                            Check Out:{" "}
                            {bookingItem.checkOut}
                          </span>
                        )}

                        {bookingItem.hotel && (
                          <span>
                            Stay: {bookingItem.hotel}
                          </span>
                        )}
                      </div>

                      <div className="selected-booking-price">
                        ₹
                        {baseAmount.toLocaleString(
                          "en-IN"
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* TRAVELLER FORM */}
                <div className="checkout-card">
                  <div className="checkout-section-head">
                    <span>Traveller Details</span>
                    <h2>Fill your booking information</h2>
                  </div>

                  <form
                    className="traveller-form"
                    onSubmit={handleProceedPayment}
                  >
                    <div className="traveller-grid">
                      <div className="traveller-field">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Enter full name"
                          value={travellerData.fullName}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="traveller-field">
                        <label>Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter email address"
                          value={travellerData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="traveller-field">
                        <label>Phone Number *</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Enter phone number"
                          value={travellerData.phone}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="traveller-field">
                        <label>City *</label>
                        <input
                          type="text"
                          name="city"
                          placeholder="Enter your city"
                          value={travellerData.city}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="traveller-field traveller-full">
                        <label>Travellers</label>
                        <select
                          name="travellers"
                          value={travellerData.travellers}
                          onChange={handleChange}
                        >
                          <option>1 Traveller</option>
                          <option>2 Travellers</option>
                          <option>3 Travellers</option>
                          <option>4 Travellers</option>
                          <option>5+ Travellers</option>
                        </select>
                      </div>

                      <div className="traveller-field traveller-full">
                        <label>Special Request</label>
                        <textarea
                          name="specialRequest"
                          placeholder="Any special request, note or preference..."
                          value={
                            travellerData.specialRequest
                          }
                          onChange={handleChange}
                          rows="4"
                        ></textarea>
                      </div>
                    </div>

                    <div className="checkout-form-actions">
                      <button
                        type="button"
                        className="checkout-back-btn"
                        onClick={() => navigate(-1)}
                      >
                        Back
                      </button>

                      <button
                        type="submit"
                        className="checkout-continue-btn"
                      >
                        Continue to Payment
                      </button>
                    </div>
                  </form>
                </div>
              </div>

              {/* RIGHT */}
              <aside className="checkout-right">
                {/* PRICE SUMMARY */}
                <div className="checkout-summary-card">
                  <div className="checkout-summary-top">
                    <span className="checkout-summary-pill">
                      Booking Summary
                    </span>
                    <h3>Price Details</h3>
                  </div>

                  <div className="checkout-summary-row">
                    <span>Base Fare / Package Price</span>
                    <strong>
                      ₹
                      {baseAmount.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  <div className="checkout-summary-row">
                    <span>Taxes & Charges</span>
                    <strong>
                      ₹
                      {taxes.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <div className="checkout-summary-row">
                    <span>Convenience Fee</span>
                    <strong>
                      ₹
                      {convenienceFee.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  {discount > 0 && (
                    <div className="checkout-summary-row discount">
                      <span>Discount</span>
                      <strong>
                        - ₹
                        {discount.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>
                  )}

                  <div className="checkout-total-row">
                    <span>Total Payable</span>
                    <strong>
                      ₹
                      {finalAmount.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                </div>

                {/* COUPON */}
                <div className="checkout-summary-card">
                  <div className="checkout-section-head small">
                    <span>Offers</span>
                    <h2>Apply Coupon</h2>
                  </div>

                  <div className="coupon-box">
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) =>
                        setCouponCode(e.target.value)
                      }
                    />

                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                    >
                      Apply
                    </button>
                  </div>

                  {couponMessage && (
                    <p
                      className={`coupon-message ${
                        appliedCoupon
                          ? "success"
                          : "error"
                      }`}
                    >
                      {couponMessage}
                    </p>
                  )}

                  <div className="coupon-suggestions">
                    <div className="coupon-suggestion-card">
                      <h4>TRAVEL10</h4>
                      <p>
                        Get 10% off up to ₹5000
                      </p>
                    </div>

                    <div className="coupon-suggestion-card">
                      <h4>WELCOME5</h4>
                      <p>
                        Get 5% off up to ₹2500
                      </p>
                    </div>
                  </div>
                </div>

                {/* TRUST CARD */}
                <div className="checkout-summary-card">
                  <div className="checkout-section-head small">
                    <span>Why book with us</span>
                    <h2>TravelVerse Promise</h2>
                  </div>

                  <div className="checkout-trust-list">
                    <div className="checkout-trust-item">
                      <span>✔</span>
                      <p>
                        Secure payment flow with clean
                        booking experience
                      </p>
                    </div>

                    <div className="checkout-trust-item">
                      <span>✔</span>
                      <p>
                        Premium flights, hotels and
                        holiday packages
                      </p>
                    </div>

                    <div className="checkout-trust-item">
                      <span>✔</span>
                      <p>
                        Smart checkout with instant
                        booking summary
                      </p>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default BookingCheckout;