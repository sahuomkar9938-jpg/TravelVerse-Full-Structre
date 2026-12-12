import { useNavigate } from "react-router-dom";
import "../../styles/popularDestinations.css";

function PopularDestinations() {
  const navigate = useNavigate();

  const destinations = [
    {
      id: 3,
      name: "Goa",
      country: "India",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1400&auto=format&fit=crop",
      rating: "4.8",
      reviews: "2.4k+ reviews",
      price: "₹14,999",
      duration: "4 Days / 3 Nights",
      season: "Oct - Feb",
      description:
        "Beaches, nightlife, water sports and luxury stays for the perfect coastal getaway.",
    },
    {
      id: 1,
      name: "Bali",
      country: "Indonesia",
      image:
        "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?q=80&w=1400&auto=format&fit=crop",
      rating: "4.9",
      reviews: "3.1k+ reviews",
      price: "₹49,999",
      duration: "6 Days / 5 Nights",
      season: "Apr - Oct",
      description:
        "Tropical beaches, iconic temples, luxury villas and unforgettable honeymoon vibes.",
    },
    {
      id: 2,
      name: "Dubai",
      country: "UAE",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop",
      rating: "4.7",
      reviews: "1.8k+ reviews",
      price: "₹39,999",
      duration: "5 Days / 4 Nights",
      season: "Nov - Mar",
      description:
        "Skyline views, desert adventures, premium shopping and world-class luxury experiences.",
    },
    {
      id: 5,
      name: "Singapore",
      country: "Singapore",
      image:
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1400&auto=format&fit=crop",
      rating: "4.8",
      reviews: "2.1k+ reviews",
      price: "₹44,999",
      duration: "5 Days / 4 Nights",
      season: "Feb - Apr",
      description:
        "Clean city vibes, universal attractions, iconic skyline and premium family experiences.",
    },
    {
      id: 4,
      name: "Paris",
      country: "France",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1400&auto=format&fit=crop",
      rating: "4.9",
      reviews: "4.2k+ reviews",
      price: "₹74,999",
      duration: "7 Days / 6 Nights",
      season: "Apr - Jun",
      description:
        "Romantic streets, Eiffel views, iconic museums and a timeless luxury European escape.",
    },
    {
      id: 7,
      name: "Maldives",
      country: "Maldives",
      image:
        "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?q=80&w=1400&auto=format&fit=crop",
      rating: "4.9",
      reviews: "2.9k+ reviews",
      price: "₹69,999",
      duration: "5 Days / 4 Nights",
      season: "Nov - Apr",
      description:
        "Turquoise waters, overwater villas and unforgettable luxury island experiences.",
    },
  ];

  const handleViewAll = () => {
    navigate("/destinations");
  };

  const handleOpenDestination = (destination) => {
    navigate(`/destinations/${destination.id}`);
  };

  return (
    <section className="popular-destinations-section">
      <div className="popular-destinations-container">
        {/* Header */}
        <div className="destinations-header">
          <div>
            <span className="section-badge">
              Top Destinations
            </span>
            <h2>Popular Destinations to Explore</h2>
            <p>
              Discover handpicked domestic and
              international destinations with
              premium stays, curated itineraries
              and best-value travel packages.
            </p>
          </div>

          <button
            className="view-all-destinations-btn"
            onClick={handleViewAll}
          >
            View All Destinations
          </button>
        </div>

        {/* Grid */}
        <div className="destinations-grid">
          {destinations.map((item) => (
            <div
              className="destination-card"
              key={item.id}
              onClick={() =>
                handleOpenDestination(item)
              }
              style={{ cursor: "pointer" }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" ||
                  e.key === " "
                ) {
                  handleOpenDestination(item);
                }
              }}
            >
              <div className="destination-image-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className="destination-overlay"></div>

                <span className="destination-rating">
                  ⭐ {item.rating}
                </span>

                <div className="destination-top-info">
                  <h3>{item.name}</h3>
                  <p>{item.country}</p>
                </div>
              </div>

              <div className="destination-content">
                <p className="destination-description">
                  {item.description}
                </p>

                <div className="destination-meta">
                  <div className="meta-box">
                    <span>Duration</span>
                    <strong>
                      {item.duration}
                    </strong>
                  </div>

                  <div className="meta-box">
                    <span>Best Season</span>
                    <strong>
                      {item.season}
                    </strong>
                  </div>
                </div>

                <div className="destination-bottom">
                  <div className="destination-price-box">
                    <span>Starting From</span>
                    <h4>{item.price}</h4>
                    <small>{item.reviews}</small>
                  </div>

                  <button
                    className="explore-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenDestination(item);
                    }}
                  >
                    Explore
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

export default PopularDestinations;