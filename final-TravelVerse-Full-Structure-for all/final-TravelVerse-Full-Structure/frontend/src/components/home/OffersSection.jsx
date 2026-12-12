import "../../styles/offers.css";
import {
  FaPlane,
  FaHotel,
  FaGift,
  FaArrowRight,
  FaShieldAlt,
  FaWallet,
  FaHeadset,
  FaTag,
} from "react-icons/fa";

function OffersSection() {
  const offers = [
  {
    id: 1,
    category: "Flights",
    icon: <FaPlane />,
    title: "Amazing Flight Deals",
    subtitle:
      "Domestic & International Flights",

    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop",

    button: "Book Now",

    code: "FLY2000",

    color: "blue",
  },

  {
    id: 2,

    category: "Hotels",

    icon: <FaHotel />,

    title: "Luxury Hotel Stays",

    subtitle:
      "Comfortable stays at best prices",

    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1400&auto=format&fit=crop",

    button: "Explore Hotels",

    code: "HOTEL35",

    color: "green",
  },

  {
    id: 3,

    category: "Packages",

    icon: <FaGift />,

    title: "Holiday Packages",

    subtitle:
      "Handpicked packages for you",

    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400&auto=format&fit=crop",

    button: "View Packages",

    code: "BALI999",

    color: "purple",
  },
];

  const bankOffers = [
  {
    id: 1,

    icon: <FaWallet />,

    title: "10% Instant Discount",

    subtitle:
      "On HDFC Credit Cards • Flights & Hotels",

    code: "HDFC10",

    color: "blue",
  },

  {
    id: 2,

    icon: <FaTag />,

    title: "Flat ₹1500 OFF",

    subtitle:
      "On ICICI Cards for Holiday Packages",

    code: "ICICI1500",

    color: "green",
  },

  {
    id: 3,

    icon: <FaShieldAlt />,

    title: "Extra 12% OFF",

    subtitle:
      "Use TravelVerse Wallet on Hotel Bookings",

    code: "TVWALLET12",

    color: "purple",
  },
];

  return (
    <section className="offers-section">
      <div className="offers-container">
        {/* Header */}
        <div className="offers-header">

  <span className="section-badge">

    ⭐ Best Deals

  </span>

  <h2>

    Trending <span>Offers</span> for You

  </h2>

  <p>

    Save more on flights, hotels and holiday
    packages with exclusive TravelVerse
    limited-time deals and special discounts.

  </p>

  <button className="view-all-offers-btn">

    View All Offers

    <FaArrowRight />

  </button>

</div>

        {/* Main offer cards */}
        <div className="offers-grid">
          {offers.map((offer) => (
            <div
              className="offer-card"
              key={offer.id}
            >
              <div className="offer-image-wrap">
                <img
                  src={offer.image}
                  alt={offer.title}
                />
                <span className="offer-tag">
                  {offer.tag}
                </span>
              </div>

              <div className="offer-content">
                <h3>{offer.title}</h3>
                <p>{offer.desc}</p>

                <div className="offer-bottom">
                  <div className="offer-code-box">
                    <span>Use Code</span>
                    <strong>
                      {offer.code}
                    </strong>
                  </div>

                  <button className="offer-cta-btn">
                    Grab Deal
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bank / coupon strip */}
        <div className="bank-offers-wrapper">
          <div className="bank-offers-title-row">
            <h3>Bank & Coupon Offers</h3>
            <p>
              Additional savings on top of
              existing discounts
            </p>
          </div>

          <div className="bank-offers-grid">
            {bankOffers.map((item) => (
              <div
                className="bank-offer-card"
                key={item.id}
              >
                <div className="bank-offer-icon">
                  💳
                </div>

                <div className="bank-offer-content">
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </div>

                <div className="bank-offer-code">
                  {item.code}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default OffersSection;