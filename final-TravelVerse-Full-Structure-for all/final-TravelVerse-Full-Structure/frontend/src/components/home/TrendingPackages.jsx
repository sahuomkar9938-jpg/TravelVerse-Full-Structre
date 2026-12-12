import { useNavigate } from "react-router-dom";
import "../../styles/trendingPackages.css";

function TrendingPackages() {
  const navigate = useNavigate();

  const packages = [
    {
      id: 1,
      title: "Goa Beach Escape",
      location: "Goa, India",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1400&auto=format&fit=crop",
      badge: "Most Booked",
      rating: "4.8",
      duration: "4 Days / 3 Nights",
      oldPrice: "₹18,999",
      price: "₹14,999",
      reviews: "1.9k+ reviews",
      inclusions: [
        "Hotel Stay",
        "Breakfast",
        "Airport Transfer",
      ],
      description:
        "A fun-filled beach getaway with resort stay, breakfast and smooth transfers for the perfect Goa holiday.",
    },
    {
      id: 2,
      title: "Bali Honeymoon Retreat",
      location: "Bali, Indonesia",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400&auto=format&fit=crop",
      badge: "Honeymoon Special",
      rating: "4.9",
      duration: "6 Days / 5 Nights",
      oldPrice: "₹62,999",
      price: "₹49,999",
      reviews: "2.8k+ reviews",
      inclusions: [
        "Flights",
        "Luxury Villa",
        "Sightseeing",
      ],
      description:
        "Romantic Bali package with flights, villa stay and curated sightseeing for an unforgettable couple trip.",
    },
    {
      id: 3,
      title: "Dubai Luxury Holiday",
      location: "Dubai, UAE",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop",
      badge: "Limited Deal",
      rating: "4.7",
      duration: "5 Days / 4 Nights",
      oldPrice: "₹47,999",
      price: "₹39,999",
      reviews: "1.5k+ reviews",
      inclusions: [
        "4★ Hotel",
        "Breakfast",
        "Desert Safari",
      ],
      description:
        "Explore Dubai with premium hotel stay, breakfast and thrilling desert safari in one luxury city package.",
    },
    {
      id: 4,
      title: "Singapore Family Fun",
      location: "Singapore",
      image:
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1400&auto=format&fit=crop",
      badge: "Family Deal",
      rating: "4.8",
      duration: "5 Days / 4 Nights",
      oldPrice: "₹69,999",
      price: "₹54,999",
      reviews: "1.7k+ reviews",
      inclusions: [
        "Hotel Stay",
        "Breakfast",
        "Universal Tickets",
      ],
      description:
        "A family-friendly Singapore holiday with top attractions, premium stay and a smooth travel experience.",
    },
  ];

  const handleViewAllPackages = () => {
    navigate("/packages");
  };

  const handleOpenPackage = (pkg) => {
    navigate(`/packages/${pkg.id}`, {
      state: { package: pkg },
    });
  };

  return (
    <section className="trending-packages-section">
      <div className="trending-packages-container">
        {/* Header */}
        <div className="packages-header">
          <div>
            <span className="section-badge">
              Holiday Packages
            </span>
            <h2>Trending Travel Packages</h2>
            <p>
              Explore handpicked domestic and
              international holiday packages with
              flights, hotels, sightseeing and
              unbeatable prices.
            </p>
          </div>

          <button
            className="view-all-packages-btn"
            onClick={handleViewAllPackages}
          >
            View All Packages
          </button>
        </div>

        {/* Grid */}
        <div className="packages-grid">
          {packages.map((item) => (
            <div
              className="package-card"
              key={item.id}
              onClick={() => handleOpenPackage(item)}
              style={{ cursor: "pointer" }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (
                  e.key === "Enter" ||
                  e.key === " "
                ) {
                  handleOpenPackage(item);
                }
              }}
            >
              <div className="package-image-wrap">
                <img
                  src={item.image}
                  alt={item.title}
                />

                <div className="package-overlay"></div>

                <span className="package-badge">
                  {item.badge}
                </span>

                <span className="package-rating">
                  ⭐ {item.rating}
                </span>
              </div>

              <div className="package-content">
                <div className="package-top">
                  <h3>{item.title}</h3>
                  <p className="package-location">
                    {item.location}
                  </p>
                </div>

                <p className="package-description">
                  {item.description}
                </p>

                <div className="package-meta">
                  <div className="package-duration">
                    <span>Duration</span>
                    <strong>
                      {item.duration}
                    </strong>
                  </div>
                </div>

                <div className="package-inclusions">
                  {item.inclusions.map(
                    (inc, index) => (
                      <span
                        key={index}
                        className="inclusion-pill"
                      >
                        {inc}
                      </span>
                    )
                  )}
                </div>

                <div className="package-bottom">
                  <div className="package-price-box">
                    <span>Starting From</span>

                    <div className="package-price-row">
                      <h4>{item.price}</h4>
                      <del>{item.oldPrice}</del>
                    </div>

                    <small>{item.reviews}</small>
                  </div>

                  <button
                    className="view-package-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenPackage(item);
                    }}
                  >
                    View Package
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

export default TrendingPackages;