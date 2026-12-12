import "../../styles/whyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: "💸",
      title: "Best Price Guarantee",
      description:
        "Get competitive prices on flights, hotels and holiday packages with special TravelVerse deals.",
    },
    {
      id: 2,
      icon: "🔒",
      title: "Secure Payments",
      description:
        "Pay confidently with secure checkout, trusted payment gateways and smooth booking protection.",
    },
    {
      id: 3,
      icon: "🕒",
      title: "24/7 Travel Support",
      description:
        "Our travel support team is always available to help with bookings, changes and trip assistance.",
    },
    {
      id: 4,
      icon: "🏨",
      title: "Handpicked Hotels",
      description:
        "Stay at top-rated hotels, beach resorts and premium properties carefully selected for comfort.",
    },
    {
      id: 5,
      icon: "🎁",
      title: "Curated Holiday Packages",
      description:
        "Explore specially designed family, honeymoon and luxury packages with the best inclusions.",
    },
    {
      id: 6,
      icon: "⚡",
      title: "Easy & Fast Booking",
      description:
        "Book flights, hotels and packages in a few clicks with a smooth and user-friendly experience.",
    },
  ];

  return (
    <section className="why-choose-section">
      <div className="why-choose-container">
        {/* Header */}
        <div className="why-choose-header">
          <span className="section-badge">
            Why TravelVerse
          </span>

          <h2>
            Why Travelers Choose
            TravelVerse
          </h2>

          <p>
            From unbeatable travel deals to
            secure bookings and premium
            stays, TravelVerse is designed to
            make every trip smoother, safer
            and more memorable.
          </p>
        </div>

        {/* Features Grid */}
        <div className="why-choose-grid">
          {features.map((item) => (
            <div
              className="why-card"
              key={item.id}
            >
              <div className="why-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom Trust Strip */}
        <div className="why-bottom-strip">
          <div className="why-strip-card">
            <h4>10K+</h4>
            <p>Happy Travelers</p>
          </div>

          <div className="why-strip-card">
            <h4>500+</h4>
            <p>Hotels & Resorts</p>
          </div>

          <div className="why-strip-card">
            <h4>150+</h4>
            <p>Holiday Packages</p>
          </div>

          <div className="why-strip-card">
            <h4>24/7</h4>
            <p>Customer Support</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;