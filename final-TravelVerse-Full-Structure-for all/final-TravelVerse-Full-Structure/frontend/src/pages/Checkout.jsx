import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { createBooking } from "../services/bookingService";
import "../styles/checkout.css";
import { generateBookingPDF } from "../utils/pdfGenerator";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [bookingData, setBookingData] = useState(
    location.state?.bookingData || null
  );

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    paymentMethod: "UPI",
    specialRequests: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [pageError, setPageError] = useState("");

  // ------------------------------
  // Restore booking data
  // ------------------------------
  useEffect(() => {
    if (location.state?.bookingData) {
      setBookingData(location.state.bookingData);

      sessionStorage.setItem(
        "travelverseCheckout",
        JSON.stringify(location.state.bookingData)
      );

      console.log(
        "Fresh bookingData from navigate state =>",
        location.state.bookingData
      );
      return;
    }

    const savedCheckout =
      sessionStorage.getItem("travelverseCheckout");

    if (savedCheckout) {
      try {
        const parsed = JSON.parse(savedCheckout);
        setBookingData(parsed);

        console.log(
          "Restored bookingData from sessionStorage =>",
          parsed
        );
      } catch (error) {
        console.error(
          "Failed to parse saved checkout data:",
          error
        );
      }
    }
  }, [location.state]);

  // ------------------------------
  // Auto-fill logged-in user
  // ------------------------------
  useEffect(() => {
    const savedUser =
      localStorage.getItem("travelverseUser");

    if (!savedUser) return;

    try {
      const user = JSON.parse(savedUser);

      setFormData((prev) => ({
        ...prev,
        fullName:
          user?.name ||
          user?.fullName ||
          prev.fullName,
        email: user?.email || prev.email,
        phone: user?.phone || prev.phone,
      }));
    } catch (error) {
      console.error(
        "Failed to parse travelverseUser:",
        error
      );
    }
  }, []);

  // ------------------------------
  // Helpers
  // ------------------------------
  const getNormalizedBookingType = (
    type = "PACKAGE"
  ) => {
    const normalized = String(type).trim().toUpperCase();

    if (normalized === "DESTINATION")
      return "PACKAGE";

    return normalized;
  };

  const getDisplayBookingType = (
    type = "PACKAGE"
  ) => {
    const normalized = getNormalizedBookingType(type);

    if (normalized === "PACKAGE") return "Package";
    if (normalized === "FLIGHT") return "Flight";
    if (normalized === "HOTEL") return "Hotel";
    return normalized;
  };

  const getBookingTitle = () => {
    return (
      bookingData?.itemName ||
      bookingData?.title ||
      bookingData?.packageTitle ||
      bookingData?.hotelName ||
      bookingData?.flightName ||
      "Selected Trip"
    );
  };

  const getBookingImage = () => {
    return (
      bookingData?.itemImage ||
      bookingData?.image ||
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop"
    );
  };

  const getGuests = () => {
    return Number(
      bookingData?.guests ||
        bookingData?.travelers ||
        1
    );
  };

  const getRooms = () => {
    return Number(bookingData?.rooms || 1);
  };

  const getTotalAmount = () => {
    // first preference: direct totalAmount if already present
    const directTotal = Number(
      bookingData?.totalAmount || 0
    );

    if (directTotal > 0) return directTotal;

    // fallback for packages / flights / custom data
    const baseFare = Number(
      bookingData?.baseFare ||
        bookingData?.price ||
        0
    );
    const taxes = Number(
      bookingData?.taxes || 0
    );
    const convenienceFee = Number(
      bookingData?.convenienceFee || 0
    );

    return baseFare + taxes + convenienceFee;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (pageError) setPageError("");
  };

  const safeGuests = getGuests();
  const safeRooms = getRooms();
  const safeTotal = getTotalAmount();

  const summaryRows = useMemo(() => {
    if (!bookingData) return [];

    const rows = [
      {
        label: "Booking Type",
        value: getDisplayBookingType(
          bookingData.bookingType
        ),
      },
      {
        label: "Guests",
        value: safeGuests,
      },
      {
        label: "Rooms",
        value: safeRooms,
      },
    ];

    if (bookingData.destination) {
      rows.push({
        label: "Destination",
        value: bookingData.destination,
      });
    }

    if (bookingData.duration) {
      rows.push({
        label: "Duration",
        value: bookingData.duration,
      });
    }

    if (bookingData.date) {
      rows.push({
        label: "Travel Date",
        value: bookingData.date,
      });
    }

    if (bookingData.hotel) {
      rows.push({
        label: "Stay",
        value: bookingData.hotel,
      });
    }

    return rows;
  }, [bookingData, safeGuests, safeRooms]);

  // ------------------------------
  // Submit booking
  // ------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!bookingData) {
      setPageError(
        "No booking data found. Please select a trip/package again."
      );
      return;
    }

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setPageError(
        "Please fill in full name, email and phone number."
      );
      return;
    }

    try {
      setSubmitting(true);
      setPageError("");

      const type = getNormalizedBookingType(
  bookingData.bookingType || "PACKAGE"
);

const payload = {
  bookingType: type,

  hotelId:
    type === "HOTEL"
      ? bookingData.itemId || bookingData.id
      : null,

  flightId:
    type === "FLIGHT"
      ? bookingData.itemId || bookingData.id
      : null,

  packageId:
    type === "PACKAGE"
      ? bookingData.itemId || bookingData.id
      : null,

  bookingTitle:
  getBookingTitle(),

destination:
  bookingData.destination ||
  bookingData.location ||
  (bookingData.area && bookingData.city
    ? `${bookingData.area}, ${bookingData.city}`
    : bookingData.city) ||
  bookingData.to ||
  "",

travelDate:
  bookingData.date ||
  bookingData.checkIn ||
  bookingData.departureDate ||
  "",

travelers: safeGuests,

amount:
  bookingData.baseFare ||
  bookingData.price ||
  bookingData.totalAmount ||
  safeTotal,

 // hotelId:
//   getNormalizedBookingType(bookingData.bookingType) === "HOTEL"
//     ? bookingData.itemId
//     : null,

// flightId:
//   getNormalizedBookingType(bookingData.bookingType) === "FLIGHT"
//     ? bookingData.itemId
//     : null,

// packageId:
//   getNormalizedBookingType(bookingData.bookingType) === "PACKAGE"
//     ? bookingData.itemId
//     : null,

  taxes:
    bookingData.taxes || 0,

  convenienceFee:
    bookingData.convenienceFee || 0,

  paymentMethod:
    formData.paymentMethod,

  notes:
    formData.specialRequests.trim(),

  fullName:
    formData.fullName,

  email:
    formData.email,

  phone:
    formData.phone,

  city: "",

  country: "",
};

      console.log(
        "TravelVerse booking payload =>",
        payload
      );

     // ================================
// CREATE BOOKING
// ================================

const response = await createBooking(payload);

// ================================
// BOOKING ID
// ================================

const bookingId =
  response?.bookingId ||
  response?.id ||
  `TV${Date.now()}`;

// ================================
// COMPLETE BOOKING OBJECT
// ================================

const completedBooking = {
  ...bookingData,
  ...payload,

  bookingId,

  userName: formData.fullName,
  email: formData.email,
  phone: formData.phone,

  status: "CONFIRMED",

  bookingTitle: payload.bookingTitle,
destination: payload.destination,
travelDate: payload.travelDate,
amount: payload.amount,

  bookingDate: new Date().toLocaleString(),
};

// ================================
// SAVE BOOKINGS
// ================================



// ================================
// DOWNLOAD PDF
// ================================

await generateBookingPDF(completedBooking);

// ================================
// CLEAR CHECKOUT
// ================================

sessionStorage.removeItem("travelverseCheckout");

// ================================
// REDIRECT
// ================================

navigate("/bookings", {
  state: {
    bookingSuccess: true,
    bookedItemName: payload.bookingTitle,
  },
});
    } catch (err) {
      console.error("Booking failed:", err);

      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "Booking failed. Please try again.";

      setPageError(message);
    } finally {
      setSubmitting(false);
    }
  };

  // ------------------------------
  // Empty state
  // ------------------------------
  if (!bookingData) {
    return (
      <>
        <Navbar />

        <main className="checkout-page">
          <div className="checkout-empty">
            <h2>No booking selected</h2>
            <p>
              Please go back and select a package,
              hotel or flight before proceeding to
              checkout.
            </p>
            <button
              onClick={() => navigate("/packages")}
            >
              Explore Packages
            </button>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // ------------------------------
  // UI
  // ------------------------------
  return (
    <>
      <Navbar />

      <main className="checkout-page">
        <section className="checkout-hero">
          <div className="checkout-hero-content">
            <span className="checkout-chip">
              Secure Checkout
            </span>
            <h1>
              Confirm your booking with TravelVerse
            </h1>
            <p>
              Review your selected travel plan,
              enter traveler details and complete
              your booking securely.
            </p>
          </div>
        </section>

        <section className="checkout-layout">
          <div className="checkout-form-card">
            <div className="checkout-card-header">
              <h2>Traveler Information</h2>
              <p>
                Fill in your details to complete
                the booking.
              </p>
            </div>

            {pageError && (
              <div className="checkout-error">
                {pageError}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="checkout-grid">
                <div className="checkout-input">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                  />
                </div>

                <div className="checkout-input">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="checkout-input">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="checkout-input">
                  <label>Payment Method</label>
                  <select
                    name="paymentMethod"
                    value={formData.paymentMethod}
                    onChange={handleChange}
                  >
                    <option value="UPI">UPI</option>
                    <option value="CARD">
                      Credit / Debit Card
                    </option>
                    <option value="NET_BANKING">
                      Net Banking
                    </option>
                    <option value="CASHFREE">
                      Wallet / Gateway
                    </option>
                  </select>
                </div>
              </div>

              <div className="checkout-input full-width">
                <label>Special Requests</label>
                <textarea
                  name="specialRequests"
                  placeholder="Any special travel note, room preference or request..."
                  value={formData.specialRequests}
                  onChange={handleChange}
                />
              </div>

              <button
                type="submit"
                className="checkout-submit-btn"
                disabled={submitting}
              >
                {submitting
                  ? "Processing Booking..."
                  : "Confirm Booking"}
              </button>
            </form>
          </div>

          <aside className="checkout-summary-card">
            <div className="checkout-trip-card">
              <img
                src={getBookingImage()}
                alt={getBookingTitle()}
                className="checkout-trip-image"
              />

              <div className="checkout-trip-info">
                <span className="checkout-trip-type">
                  {getDisplayBookingType(
                    bookingData.bookingType
                  )}
                </span>
                <h3>{getBookingTitle()}</h3>
              </div>
            </div>

            <div className="checkout-summary-list">
              {summaryRows.map((row) => (
                <div
                  className="checkout-summary-row"
                  key={row.label}
                >
                  <span>{row.label}</span>
                  <strong>{row.value}</strong>
                </div>
              ))}

              <div className="checkout-summary-row total">
                <span>Total Amount</span>
                <strong>
                  ₹{safeTotal.toLocaleString()}
                </strong>
              </div>
            </div>
          </aside>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Checkout;