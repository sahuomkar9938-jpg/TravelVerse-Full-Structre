import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/about.css";

function About() {
  const navigate = useNavigate();

  const stats = [
    {
      id: 1,
      value: "50K+",
      label: "Happy Travelers",
      text: "Travelers exploring domestic and international destinations with TravelVerse.",
    },
    {
      id: 2,
      value: "120+",
      label: "Destinations",
      text: "Handpicked destinations, beach escapes, mountain retreats and city getaways.",
    },
    {
      id: 3,
      value: "5K+",
      label: "Hotels & Stays",
      text: "Premium hotels, budget stays, resorts and curated accommodation options.",
    },
    {
      id: 4,
      value: "24x7",
      label: "Travel Support",
      text: "Round-the-clock booking, cancellation and trip assistance support.",
    },
  ];

  const features = [
    {
      icon: "✈️",
      title: "Flights, Hotels & Packages in One Place",
      text: "Search, compare and book flights, hotels and holiday packages from a single travel platform experience.",
    },
    {
      icon: "💳",
      title: "Smooth Booking & Payment Experience",
      text: "TravelVerse focuses on a clean booking flow with professional checkout, offers, payment and confirmation pages.",
    },
    {
      icon: "🎁",
      title: "Deals, Offers & Seasonal Campaigns",
      text: "Unlock discounts on flights, hotels and holiday packages with promo campaigns and special travel offers.",
    },
    {
      icon: "📞",
      title: "Support That Feels Reliable",
      text: "From booking help to refund and cancellation guidance, TravelVerse aims to deliver a dependable support experience.",
    },
  ];

  const team = [
    {
      id: 1,
      name: "Aarav Sharma",
      role: "Founder & Product Lead",
      desc: "Focused on building a modern travel platform that combines booking convenience with a premium user experience.",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Ananya Verma",
      role: "Head of Travel Partnerships",
      desc: "Works on destination planning, hotel collaborations and better travel experiences for users.",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Rohan Mehta",
      role: "Customer Experience Manager",
      desc: "Ensures smoother booking support, trip assistance and customer-first service operations.",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <Navbar />

      <div className="about-page">
        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-overlay"></div>

          <div className="about-hero-content">
            <span className="about-badge">
              About TravelVerse • Our Story • Travel Experience Platform
            </span>

            <h1>Building better journeys for modern travelers</h1>

            <p>
              TravelVerse is designed to bring flights, hotels,
              holiday packages, travel offers and booking support
              into one professional platform experience. Our goal
              is simple: make planning and booking trips feel
              easier, faster and more premium.
            </p>
          </div>
        </section>

        {/* MAIN */}
        <section className="about-main">
          <div className="about-container">
            {/* STORY SECTION */}
            <div className="about-story-grid">
              <div className="about-story-left">
                <div className="about-section-head">
                  <span>Our Story</span>
                  <h2>Travel planning should feel exciting, not complicated</h2>
                </div>

                <p className="about-story-text">
                  TravelVerse was imagined as a travel booking platform where
                  users can discover destinations, compare hotels, explore
                  flights, unlock offers and manage bookings from one clean
                  interface. Instead of making users jump across multiple
                  pages and confusing booking flows, TravelVerse focuses on a
                  more organized, modern and user-friendly experience.
                </p>

                <p className="about-story-text">
                  Whether someone is planning a weekend trip, a family holiday,
                  a honeymoon getaway or an international escape, the idea is
                  to offer a complete travel ecosystem with destination
                  discovery, booking assistance, notifications, offers and
                  support — all under one brand experience.
                </p>

                <div className="about-story-actions">
                  <button onClick={() => navigate("/destinations")}>
                    Explore Destinations
                  </button>

                  <button
                    className="secondary"
                    onClick={() => navigate("/packages")}
                  >
                    View Packages
                  </button>
                </div>
              </div>

              <div className="about-story-right">
                <div className="about-story-image-card large">
                  <img
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop"
                    alt="TravelVerse beach travel"
                  />
                </div>

                <div className="about-story-image-row">
                  <div className="about-story-image-card small">
                    <img
                      src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?q=80&w=1200&auto=format&fit=crop"
                      alt="Travel planning"
                    />
                  </div>

                  <div className="about-story-image-card small">
                    <img
                      src="https://images.unsplash.com/photo-1488085061387-422e29b40080?q=80&w=1200&auto=format&fit=crop"
                      alt="Travel luggage"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* STATS */}
            <div className="about-stats-grid">
              {stats.map((item) => (
                <div className="about-stat-card" key={item.id}>
                  <h3>{item.value}</h3>
                  <h4>{item.label}</h4>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            {/* WHY CHOOSE US */}
            <div className="about-features-section">
              <div className="about-section-head center">
                <span>Why Choose TravelVerse</span>
                <h2>Designed to feel like a complete travel platform</h2>
              </div>

              <div className="about-features-grid">
                {features.map((item, index) => (
                  <div className="about-feature-card" key={index}>
                    <div className="about-feature-icon">
                      {item.icon}
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* MISSION + VISION */}
            <div className="about-mission-grid">
              <div className="about-mission-card">
                <span className="mission-pill">Our Mission</span>
                <h2>Make trip planning smarter, simpler and more enjoyable</h2>
                <p>
                  We want TravelVerse to feel like a modern travel companion —
                  a place where users can explore destinations, book faster,
                  discover deals and manage trips without friction.
                </p>
              </div>

              <div className="about-mission-card">
                <span className="mission-pill">Our Vision</span>
                <h2>Create a trusted travel ecosystem for every type of traveler</h2>
                <p>
                  From solo travelers and students to families and luxury
                  explorers, our vision is to build a platform that supports
                  every stage of the travel journey with clarity and confidence.
                </p>
              </div>
            </div>

            {/* TEAM */}
            <div className="about-team-section">
              <div className="about-section-head center">
                <span>Our Team</span>
                <h2>The people shaping the TravelVerse experience</h2>
              </div>

              <div className="about-team-grid">
                {team.map((member) => (
                  <div className="about-team-card" key={member.id}>
                    <div className="about-team-image">
                      <img
                        src={member.image}
                        alt={member.name}
                      />
                    </div>

                    <div className="about-team-content">
                      <h3>{member.name}</h3>
                      <h4>{member.role}</h4>
                      <p>{member.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="about-cta-section">
              <div className="about-cta-content">
                <span className="about-cta-pill">
                  Start Your Next Journey
                </span>

                <h2>Ready to explore your next destination with TravelVerse?</h2>

                <p>
                  Discover flights, hotels, holiday packages, offers and
                  destination ideas — all from one travel platform.
                </p>

                <div className="about-cta-actions">
                  <button onClick={() => navigate("/flights")}>
                    Book Flights
                  </button>

                  <button
                    className="secondary"
                    onClick={() => navigate("/offers")}
                  >
                    View Offers
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default About;