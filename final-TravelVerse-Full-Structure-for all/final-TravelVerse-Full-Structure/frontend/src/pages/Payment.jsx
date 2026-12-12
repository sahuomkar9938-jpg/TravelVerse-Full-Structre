import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/payment.css";

function Payment() {
  const navigate = useNavigate();

  const [checkoutData, setCheckoutData] = useState(null);
  const [paymentMethod, setPaymentMethod] =
    useState("upi");

  const [loading, setLoading] = useState(false);

  const [upiData, setUpiData] = useState({
    upiId: "",
  });

  const [cardData, setCardData] = useState({
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [netBankingData, setNetBankingData] =
    useState({
      bank: "",
    });

  const [walletData, setWalletData] = useState({
    wallet: "",
  });

  useEffect(() => {
    const savedCheckout = localStorage.getItem(
      "travelverseCheckoutData"
    );

    if (savedCheckout) {
      try {
        setCheckoutData(JSON.parse(savedCheckout));
      } catch (error) {
        console.error("Invalid checkout data", error);
      }
    }
  }, []);

  const bookingItem = checkoutData?.bookingItem;
  const travellerData = checkoutData?.travellerData;
  const pricing = checkoutData?.pricing;

  const totalPayable = useMemo(() => {
    return pricing?.finalAmount || 0;
  }, [pricing]);

  const handleUpiChange = (e) => {
    setUpiData({
      ...upiData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCardChange = (e) => {
    let { name, value } = e.target;

    if (name === "cardNumber") {
      value = value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();
    }

    if (name === "expiry") {
      value = value
        .replace(/\D/g, "")
        .slice(0, 4);

      if (value.length > 2) {
        value = `${value.slice(0, 2)}/${value.slice(
          2
        )}`;
      }
    }

    if (name === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 3);
    }

    setCardData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNetBankingChange = (e) => {
    setNetBankingData({
      ...netBankingData,
      [e.target.name]: e.target.value,
    });
  };

  const handleWalletChange = (e) => {
    setWalletData({
      ...walletData,
      [e.target.name]: e.target.value,
    });
  };

  const validatePayment = () => {
    if (paymentMethod === "upi") {
      if (!upiData.upiId.trim()) {
        alert("Please enter your UPI ID.");
        return false;
      }
    }

    if (paymentMethod === "card") {
      if (
        !cardData.cardName.trim() ||
        !cardData.cardNumber.trim() ||
        !cardData.expiry.trim() ||
        !cardData.cvv.trim()
      ) {
        alert("Please fill all card details.");
        return false;
      }
    }

    if (paymentMethod === "netbanking") {
      if (!netBankingData.bank) {
        alert("Please select a bank.");
        return false;
      }
    }

    if (paymentMethod === "wallet") {
      if (!walletData.wallet) {
        alert("Please select a wallet.");
        return false;
      }
    }

    return true;
  };

  const handlePayment = () => {
    if (!validatePayment()) return;

    setLoading(true);

    const paymentInfo = {
      paymentMethod,
      upiData,
      cardData,
      netBankingData,
      walletData,
      amount: totalPayable,
      paidAt: new Date().toISOString(),
    };

    const bookingSuccessData = {
      bookingItem,
      travellerData,
      pricing,
      paymentInfo,
      bookingId: `TV${Date.now()}`,
      status: "Confirmed",
    };

    setTimeout(() => {
      localStorage.setItem(
        "travelverseBookingSuccess",
        JSON.stringify(bookingSuccessData)
      );

      const existingBookings = JSON.parse(
        localStorage.getItem("travelverseBookings") ||
          "[]"
      );

      existingBookings.unshift(bookingSuccessData);

      localStorage.setItem(
        "travelverseBookings",
        JSON.stringify(existingBookings)
      );

      setLoading(false);
      navigate("/success");
    }, 1600);
  };

  if (!checkoutData || !bookingItem || !pricing) {
    return (
      <>
        <Navbar />

        <div className="payment-empty-page">
          <div className="payment-empty-card">
            <div className="payment-empty-icon">
              💳
            </div>

            <h2>No checkout data found</h2>
            <p>
              Please complete your booking checkout
              first before opening payment page.
            </p>

            <button
              onClick={() => navigate("/checkout")}
            >
              Go to Checkout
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

      <div className="payment-page">
        {/* HERO */}
        <section className="payment-hero">
          <div className="payment-hero-overlay"></div>

          <div className="payment-hero-content">
            <span className="payment-badge">
              Secure Payment • Encrypted Checkout • Trusted Booking
            </span>

            <h1>Complete your payment securely</h1>

            <p>
              Choose your preferred payment method
              and confirm your TravelVerse booking
              safely.
            </p>
          </div>
        </section>

        {/* MAIN */}
        <section className="payment-main">
          <div className="payment-container">
            <div className="payment-layout">
              {/* LEFT */}
              <div className="payment-left">
                <div className="payment-card">
                  <div className="payment-section-head">
                    <span>Payment Methods</span>
                    <h2>Select how you want to pay</h2>
                  </div>

                  {/* Payment Tabs */}
                  <div className="payment-method-tabs">
                    <button
                      className={
                        paymentMethod === "upi"
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setPaymentMethod("upi")
                      }
                    >
                      UPI
                    </button>

                    <button
                      className={
                        paymentMethod === "card"
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setPaymentMethod("card")
                      }
                    >
                      Card
                    </button>

                    <button
                      className={
                        paymentMethod === "netbanking"
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setPaymentMethod(
                          "netbanking"
                        )
                      }
                    >
                      Net Banking
                    </button>

                    <button
                      className={
                        paymentMethod === "wallet"
                          ? "active"
                          : ""
                      }
                      onClick={() =>
                        setPaymentMethod("wallet")
                      }
                    >
                      Wallet
                    </button>
                  </div>

                  {/* UPI */}
                  {paymentMethod === "upi" && (
                    <div className="payment-method-box">
                      <h3>Pay using UPI</h3>
                      <p>
                        Use any UPI app like Google
                        Pay, PhonePe, Paytm or BHIM.
                      </p>

                      <div className="payment-field">
                        <label>UPI ID</label>
                        <input
                          type="text"
                          name="upiId"
                          placeholder="example@upi"
                          value={upiData.upiId}
                          onChange={handleUpiChange}
                        />
                      </div>

                      <div className="payment-upi-apps">
                        <span>Google Pay</span>
                        <span>PhonePe</span>
                        <span>Paytm</span>
                        <span>BHIM</span>
                      </div>
                    </div>
                  )}

                  {/* CARD */}
                  {paymentMethod === "card" && (
                    <div className="payment-method-box">
                      <h3>Pay using Debit / Credit Card</h3>
                      <p>
                        Enter your card details to
                        complete payment securely.
                      </p>

                      <div className="payment-grid">
                        <div className="payment-field payment-full">
                          <label>Name on Card</label>
                          <input
                            type="text"
                            name="cardName"
                            placeholder="Enter card holder name"
                            value={cardData.cardName}
                            onChange={handleCardChange}
                          />
                        </div>

                        <div className="payment-field payment-full">
                          <label>Card Number</label>
                          <input
                            type="text"
                            name="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            value={cardData.cardNumber}
                            onChange={handleCardChange}
                          />
                        </div>

                        <div className="payment-field">
                          <label>Expiry</label>
                          <input
                            type="text"
                            name="expiry"
                            placeholder="MM/YY"
                            value={cardData.expiry}
                            onChange={handleCardChange}
                          />
                        </div>

                        <div className="payment-field">
                          <label>CVV</label>
                          <input
                            type="password"
                            name="cvv"
                            placeholder="123"
                            value={cardData.cvv}
                            onChange={handleCardChange}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* NET BANKING */}
                  {paymentMethod === "netbanking" && (
                    <div className="payment-method-box">
                      <h3>Pay using Net Banking</h3>
                      <p>
                        Select your preferred bank
                        and continue to payment.
                      </p>

                      <div className="payment-field">
                        <label>Select Bank</label>
                        <select
                          name="bank"
                          value={netBankingData.bank}
                          onChange={
                            handleNetBankingChange
                          }
                        >
                          <option value="">
                            Choose a bank
                          </option>
                          <option>
                            State Bank of India
                          </option>
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                          <option>Axis Bank</option>
                          <option>Kotak Bank</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {/* WALLET */}
                  {paymentMethod === "wallet" && (
                    <div className="payment-method-box">
                      <h3>Pay using Wallet</h3>
                      <p>
                        Choose a wallet provider to
                        continue.
                      </p>

                      <div className="payment-field">
                        <label>Select Wallet</label>
                        <select
                          name="wallet"
                          value={walletData.wallet}
                          onChange={handleWalletChange}
                        >
                          <option value="">
                            Choose a wallet
                          </option>
                          <option>Paytm Wallet</option>
                          <option>Amazon Pay</option>
                          <option>Mobikwik</option>
                          <option>Freecharge</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="payment-actions">
                    <button
                      className="payment-back-btn"
                      onClick={() => navigate("/checkout")}
                    >
                      Back to Checkout
                    </button>

                    <button
                      className="payment-pay-btn"
                      onClick={handlePayment}
                      disabled={loading}
                    >
                      {loading
                        ? "Processing Payment..."
                        : `Pay ₹${totalPayable.toLocaleString(
                            "en-IN"
                          )}`}
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <aside className="payment-right">
                {/* ORDER SUMMARY */}
                <div className="payment-summary-card">
                  <div className="payment-summary-top">
                    <span className="payment-summary-pill">
                      Booking Summary
                    </span>
                    <h3>Your Order</h3>
                  </div>

                  <div className="payment-booking-mini">
                    <img
                      src={
                        bookingItem.image ||
                        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop"
                      }
                      alt="booking"
                    />

                    <div>
                      <h4>
                        {bookingItem.hotelName ||
                          bookingItem.packageName ||
                          bookingItem.flightName ||
                          bookingItem.destination}
                      </h4>

                      <p>
                        {bookingItem.bookingType ||
                          "Travel Booking"}
                      </p>

                      {bookingItem.destination && (
                        <span>
                          📍 {bookingItem.destination}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="payment-summary-row">
                    <span>Base Amount</span>
                    <strong>
                      ₹
                      {pricing.baseAmount.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  <div className="payment-summary-row">
                    <span>Taxes & Charges</span>
                    <strong>
                      ₹
                      {pricing.taxes.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  <div className="payment-summary-row">
                    <span>Convenience Fee</span>
                    <strong>
                      ₹
                      {pricing.convenienceFee.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>

                  {pricing.discount > 0 && (
                    <div className="payment-summary-row discount">
                      <span>Discount</span>
                      <strong>
                        - ₹
                        {pricing.discount.toLocaleString(
                          "en-IN"
                        )}
                      </strong>
                    </div>
                  )}

                  <div className="payment-total-row">
                    <span>Total Payable</span>
                    <strong>
                      ₹
                      {pricing.finalAmount.toLocaleString(
                        "en-IN"
                      )}
                    </strong>
                  </div>
                </div>

                {/* TRAVELLER INFO */}
                <div className="payment-summary-card">
                  <div className="payment-section-head small">
                    <span>Traveller Info</span>
                    <h2>Booking Contact</h2>
                  </div>

                  <div className="payment-traveller-list">
                    <div className="payment-traveller-row">
                      <span>Name</span>
                      <strong>
                        {travellerData.fullName}
                      </strong>
                    </div>

                    <div className="payment-traveller-row">
                      <span>Email</span>
                      <strong>
                        {travellerData.email}
                      </strong>
                    </div>

                    <div className="payment-traveller-row">
                      <span>Phone</span>
                      <strong>
                        {travellerData.phone}
                      </strong>
                    </div>

                    <div className="payment-traveller-row">
                      <span>Travellers</span>
                      <strong>
                        {travellerData.travellers}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* SECURITY */}
                <div className="payment-summary-card">
                  <div className="payment-section-head small">
                    <span>Security</span>
                    <h2>Why your payment is safe</h2>
                  </div>

                  <div className="payment-security-list">
                    <div className="payment-security-item">
                      <span>🔒</span>
                      <p>
                        Encrypted payment flow for
                        secure transactions
                      </p>
                    </div>

                    <div className="payment-security-item">
                      <span>🛡️</span>
                      <p>
                        Protected booking details and
                        secure checkout
                      </p>
                    </div>

                    <div className="payment-security-item">
                      <span>✅</span>
                      <p>
                        Trusted booking summary and
                        payment confirmation flow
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

export default Payment;