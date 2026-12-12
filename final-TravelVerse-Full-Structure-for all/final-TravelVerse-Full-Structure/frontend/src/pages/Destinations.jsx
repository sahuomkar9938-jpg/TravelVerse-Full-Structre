import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { getAllDestinations } from "../services/destinationService";
import "../styles/destinations.css";
import WishlistButton from "../components/common/WishlistButton";

function Destinations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("All");
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fallbackDestinations = [
    {
      id: 1,
      name: "Bali",
      country: "Indonesia",
      region: "Asia",
      rating: 4.8,
      bestTime: "Apr - Oct",
      price: "₹49,999",
      duration: "6D / 5N",
      description:
        "A tropical paradise known for beaches, luxury resorts, rice terraces and beautiful sunsets.",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400&auto=format&fit=crop",
      badge: "Top Pick",
      category: "Beach • Honeymoon • Luxury",
      pickup: "Airport pickup included",
      highlights:
        "Stay in premium resort / villa accommodation,Sunset beach experiences & island sightseeing,Temple visits, cultural shows and local exploration",
      inclusions:
        "Hotel stay,Daily breakfast,Airport pickup & drop,Sightseeing transfers",
      itinerary:
        "Day 1|Arrival in Bali|Arrival at Bali airport, private transfer to hotel.;Day 2|Ubud & Temple Tour|Visit Ubud and rice terraces.;Day 3|Beach Day|Enjoy water sports and sunset beach time.",
      gallery:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop,https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 2,
      name: "Dubai",
      country: "UAE",
      region: "Middle East",
      rating: 4.7,
      bestTime: "Nov - Mar",
      price: "₹39,999",
      duration: "5D / 4N",
      description:
        "Luxury shopping, desert safaris, iconic skyscrapers and unforgettable nightlife.",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop",
      badge: "Luxury",
      category: "Luxury • City Escape • Family",
      pickup: "Airport pickup included",
      highlights:
        "Burj Khalifa and skyline views,Desert safari and dinner,Premium city stay",
      inclusions:
        "Hotel stay,Breakfast,Airport transfer,Desert safari",
      itinerary:
        "Day 1|Arrival in Dubai|Arrival and hotel transfer.;Day 2|City Tour|Visit Dubai city attractions.;Day 3|Desert Safari|Enjoy dune bashing and cultural dinner.",
      gallery:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop,https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Goa",
      country: "India",
      region: "India",
      rating: 4.6,
      bestTime: "Oct - Feb",
      price: "₹14,999",
      duration: "4D / 3N",
      description:
        "A beach destination filled with vibrant nightlife, water sports, seafood and coastal charm.",
      image:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1400&auto=format&fit=crop",
      badge: "Weekend",
      category: "Beach • Weekend • Friends Trip",
      pickup: "Station / airport pickup available",
      highlights:
        "Beach stay and nightlife,North Goa sightseeing,Water sports and seafood",
      inclusions:
        "Hotel stay,Breakfast,Pickup assistance,Local sightseeing support",
      itinerary:
        "Day 1|Arrival in Goa|Check-in and relax.;Day 2|North Goa Tour|Visit beaches and forts.;Day 3|Leisure|Shopping and nightlife.",
      gallery:
        "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1600&auto=format&fit=crop,https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Paris",
      country: "France",
      region: "Europe",
      rating: 4.9,
      bestTime: "Apr - Jun",
      price: "₹74,999",
      duration: "7D / 6N",
      description:
        "The city of romance, fashion, art and timeless architecture with iconic landmarks.",
      image:
        "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1400&auto=format&fit=crop",
      badge: "Romantic",
      category: "Romantic • Europe • Luxury",
      pickup: "Airport pickup included",
      highlights:
        "Eiffel Tower and iconic landmarks,Romantic cafes and shopping,Premium European holiday",
      inclusions:
        "Hotel stay,Breakfast,Airport transfer",
      itinerary:
        "Day 1|Arrival in Paris|Hotel transfer and leisure.;Day 2|Paris Highlights|Explore Eiffel Tower area.;Day 3|Museums & Shopping|Enjoy Paris culture and shopping.",
      gallery:
        "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1600&auto=format&fit=crop,https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1600&auto=format&fit=crop",
    },
  ];

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getAllDestinations();

        if (Array.isArray(data) && data.length > 0) {
          setDestinations(data);
        } else {
          setDestinations(fallbackDestinations);
        }
      } catch (err) {
        console.error("Failed to fetch destinations:", err);
        setError("Live destination data load nahi ho paya. Fallback data show ho raha hai.");
        setDestinations(fallbackDestinations);
      } finally {
        setLoading(false);
      }
    };

    fetchDestinations();
  }, []);

  const allRegions = useMemo(() => {
    const dynamicRegions = destinations
      .map((item) => item.region)
      .filter(Boolean);

    return ["All", ...new Set(dynamicRegions)];
  }, [destinations]);

  const filteredDestinations = useMemo(() => {
    return destinations.filter((item) => {
      const matchesSearch =
        item.name
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        item.country
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesRegion =
        selectedRegion === "All" ||
        item.region === selectedRegion;

      return matchesSearch && matchesRegion;
    });
  }, [destinations, searchTerm, selectedRegion]);

  const trendingDestinations = useMemo(() => {
    return [...destinations]
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
  }, [destinations]);

  return (
    <>
      <Navbar />

      <div className="destinations-page">
        {/* HERO */}
        <section className="destinations-hero">
          <div className="destinations-hero-overlay"></div>

          <div className="destinations-hero-content">
            <span className="destinations-badge">
              Explore the world with TravelVerse
            </span>

            <h1>Discover your next dream destination</h1>

            <p>
              Explore handpicked destinations, premium holiday experiences and
              unforgettable journeys crafted for modern travellers.
            </p>
          </div>

          {/* SEARCH CARD */}
          <div className="destination-search-card">
            <div className="destination-search-left">
              <label>Search Destination</label>
              <input
                type="text"
                placeholder="Search by city or country..."
                value={searchTerm}
                onChange={(e) =>
                  setSearchTerm(e.target.value)
                }
              />
            </div>

            <div className="destination-search-right">
              <label>Region</label>
              <select
                value={selectedRegion}
                onChange={(e) =>
                  setSelectedRegion(e.target.value)
                }
              >
                {allRegions.map((region) => (
                  <option
                    key={region}
                    value={region}
                  >
                    {region}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="destination-stats-section">
          <div className="destination-stats-grid">
            <div className="destination-stat-card">
              <h3>{destinations.length}+</h3>
              <p>Premium Destinations</p>
            </div>

            <div className="destination-stat-card">
              <h3>{Math.max(allRegions.length - 1, 1)}+</h3>
              <p>Regions Covered</p>
            </div>

            <div className="destination-stat-card">
              <h3>18k+</h3>
              <p>Happy Travellers</p>
            </div>

            <div className="destination-stat-card">
              <h3>4.8/5</h3>
              <p>Average Experience Rating</p>
            </div>
          </div>
        </section>

        {error && (
          <div
            style={{
              maxWidth: "1200px",
              margin: "0 auto 20px",
              background: "#fff4e5",
              color: "#8a5300",
              border: "1px solid #ffd59e",
              padding: "14px 18px",
              borderRadius: "14px",
            }}
          >
            {error}
          </div>
        )}

        {/* TRENDING */}
        <section className="trending-destinations-section">
          <div className="section-head">
            <div>
              <span className="section-mini-tag">
                Trending Now
              </span>
              <h2>
                Most loved destinations this season
              </h2>
            </div>
            <p>
              Discover the most popular places travellers are booking right now.
            </p>
          </div>

          {loading ? (
            <div className="no-destination-card">
              <div className="no-destination-icon">⏳</div>
              <h3>Loading destinations...</h3>
              <p>Please wait while we fetch live travel destinations.</p>
            </div>
          ) : (
            <div className="trending-grid">
              {trendingDestinations.map((item) => (
                <Link
                  to={`/destinations/${item.id}`}
                  state={{ destination: item }}
                  className="trending-card"
                  key={item.id}
                  style={{ textDecoration: "none" }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="trending-overlay"></div>

                  <div className="trending-content">
                    <span className="trending-pill">
                      {item.badge || "Trending"}
                    </span>
                    <h3>{item.name}</h3>
                    <p>
                      {item.country} • {item.duration}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* ALL DESTINATIONS */}
        <section className="all-destinations-section">
          <div className="section-head">
            <div>
              <span className="section-mini-tag">
                Browse Destinations
              </span>
              <h2>
                Find the perfect trip for your next journey
              </h2>
            </div>
            <p>
              Choose from beach escapes, city breaks, luxury vacations and
              romantic getaways.
            </p>
          </div>

          <div className="destination-filter-tabs">
            {allRegions.map((region) => (
              <button
                key={region}
                className={`destination-filter-btn ${
                  selectedRegion === region
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setSelectedRegion(region)
                }
              >
                {region}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="no-destination-card">
              <div className="no-destination-icon">✈️</div>
              <h3>Loading destination list...</h3>
              <p>Live destination data load ho raha hai.</p>
            </div>
          ) : filteredDestinations.length === 0 ? (
            <div className="no-destination-card">
              <div className="no-destination-icon">
                🌍
              </div>
              <h3>No destination found</h3>
              <p>
                Try changing the region or searching with a different keyword.
              </p>
            </div>
          ) : (
            <div className="destinations-grid">
              {filteredDestinations.map((item) => (
                <div
                  className="destination-card"
                  key={item.id}
                >
                  <div className="destination-image-wrap">
                    <img
                      src={item.image}
                      alt={item.name}
                    />
                    <span className="destination-card-badge">
                      {item.badge || "Popular"}
                    </span>
                  </div>

                  <div className="destination-card-body">
                    <div className="destination-card-top">
                      <div>
                        <h3>{item.name}</h3>
                        <p>📍 {item.country}</p>
                      </div>

                      <div className="destination-rating">
                        ⭐ {item.rating}
                      </div>
                    </div>

                    <p className="destination-description">
                      {item.description}
                    </p>

                    <div className="destination-info-grid">
                      <div className="destination-info-box">
                        <span>Best Time</span>
                        <strong>
                          {item.bestTime}
                        </strong>
                      </div>

                      <div className="destination-info-box">
                        <span>Trip Duration</span>
                        <strong>
                          {item.duration}
                        </strong>
                      </div>
                    </div>

                    <div className="destination-card-footer">

  <div>
    <span className="price-label">
      Starting From
    </span>

    <h4>{item.price}</h4>
  </div>

  <div className="destination-action-buttons">

    <WishlistButton
      item={{
        id: item.id,
        type: "DESTINATION",
        name: item.name,
        image: item.image,
        location: item.country,
        rating: item.rating,
        price: item.price,
        description: item.description,
      }}
    />

    <Link
      to={`/destinations/${item.id}`}
      state={{ destination: item }}
      className="explore-destination-btn"
    >
      Explore
    </Link>

  </div>

</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <Footer />
    </>
  );
}

export default Destinations;