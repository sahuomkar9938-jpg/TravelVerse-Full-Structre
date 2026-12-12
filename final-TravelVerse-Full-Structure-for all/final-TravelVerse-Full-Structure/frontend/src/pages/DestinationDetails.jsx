import { useEffect, useMemo, useState } from "react";
import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import { getDestinationById } from "../services/destinationService";
import "../styles/destinationDetails.css";

function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const destinationFromState =
    location.state?.destination || null;

  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fallbackDestinations = useMemo(
    () => [
      {
        id: 1,
        name: "Bali",
        country: "Indonesia",
        region: "Asia",
        rating: 4.8,
        bestTime: "Apr - Oct",
        price: "₹49,999",
        duration: "6D / 5N",
        category: "Beach • Honeymoon • Luxury",
        pickup: "Airport pickup included",
        description:
          "Bali is a tropical paradise known for its scenic beaches, private villas, iconic temples, lush rice terraces and unforgettable sunsets.",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1600&auto=format&fit=crop",
        ],
        highlights: [
          "Stay in premium resort / villa accommodation",
          "Sunset beach experiences & island sightseeing",
          "Temple visits, cultural shows and local exploration",
          "Private airport transfers and guided assistance",
          "Perfect for honeymoon, leisure and luxury trips",
        ],
        inclusions: [
          "Hotel stay",
          "Daily breakfast",
          "Airport pickup & drop",
          "Sightseeing transfers",
          "Selected guided tours",
        ],
        itinerary: [
          {
            day: "Day 1",
            title: "Arrival in Bali",
            desc: "Arrival at Bali airport, private transfer to hotel/resort, check-in and leisure evening near the beach.",
          },
          {
            day: "Day 2",
            title: "Ubud & Temple Tour",
            desc: "Visit Ubud, Tegallalang rice terraces, traditional art markets and iconic temple attractions.",
          },
          {
            day: "Day 3",
            title: "Water Activities & Beach Day",
            desc: "Enjoy water sports, beach relaxation, café hopping and sunset experience at a premium beach club.",
          },
        ],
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
        category: "Luxury • City Escape • Family",
        pickup: "Airport pickup included",
        description:
          "Dubai offers a perfect mix of luxury shopping, futuristic skyline, desert adventures and premium entertainment.",
        image:
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1582672060674-bc2bd808a8a3?q=80&w=1600&auto=format&fit=crop",
        ],
        highlights: [
          "Burj Khalifa, Dubai Mall and premium city attractions",
          "Desert safari with cultural evening and dinner",
          "Luxury hotel stay with city access",
        ],
        inclusions: [
          "Hotel stay",
          "Breakfast",
          "Airport transfer",
          "Desert safari",
        ],
        itinerary: [
          {
            day: "Day 1",
            title: "Arrival in Dubai",
            desc: "Arrival, hotel transfer, check-in and relaxed evening exploring the city surroundings.",
          },
          {
            day: "Day 2",
            title: "Dubai City Tour",
            desc: "Visit iconic attractions including Burj Khalifa area, Dubai Marina and shopping districts.",
          },
        ],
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
        category: "Beach • Weekend • Friends Trip",
        pickup: "Station / airport pickup available",
        description:
          "Goa is one of India’s most loved beach destinations, known for beach shacks, nightlife, water sports and coastal vibe.",
        image:
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1600&auto=format&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
        ],
        highlights: [
          "Beach stay with nightlife access",
          "North Goa sightseeing & water sports options",
          "Budget-friendly and group friendly destination",
        ],
        inclusions: [
          "Hotel stay",
          "Breakfast",
          "Pickup assistance",
        ],
        itinerary: [
          {
            day: "Day 1",
            title: "Arrival in Goa",
            desc: "Check-in, relax at the resort and enjoy a beachside evening.",
          },
          {
            day: "Day 2",
            title: "North Goa Tour",
            desc: "Visit popular beaches, forts, cafés and enjoy optional water sports.",
          },
        ],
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
        category: "Romantic • Europe • Luxury",
        pickup: "Airport pickup included",
        description:
          "Paris is the city of romance, fashion and timeless architecture.",
        image:
          "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1600&auto=format&fit=crop",
        gallery: [
          "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=1600&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=1600&auto=format&fit=crop",
        ],
        highlights: [
          "Romantic city escape with iconic landmarks",
          "Premium stay in central Paris zone",
          "Museum, shopping and café experiences",
        ],
        inclusions: [
          "Hotel stay",
          "Breakfast",
          "Airport transfer",
        ],
        itinerary: [
          {
            day: "Day 1",
            title: "Arrival in Paris",
            desc: "Hotel transfer, check-in and evening city walk.",
          },
          {
            day: "Day 2",
            title: "Iconic Paris Tour",
            desc: "Explore Eiffel Tower area, Seine surroundings and major city highlights.",
          },
        ],
      },
    ],
    []
  );

  const parseCommaList = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value;

    return String(value)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  };

  const parseItinerary = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value;

    return String(value)
      .split(";")
      .map((item) => item.trim())
      .filter(Boolean)
      .map((row, index) => {
        const [day, title, desc] = row.split("|");
        return {
          day: day?.trim() || `Day ${index + 1}`,
          title: title?.trim() || "Travel Plan",
          desc: desc?.trim() || "Details will be shared soon.",
        };
      });
  };

  const buildDestination = (rawData) => {
    const fallback =
      fallbackDestinations.find(
        (item) =>
          Number(item.id) === Number(rawData?.id)
      ) || {};

    const image =
      rawData?.image ||
      fallback.image ||
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop";

    const gallery = parseCommaList(
      rawData?.gallery
    );

    const highlights = parseCommaList(
      rawData?.highlights
    );

    const inclusions = parseCommaList(
      rawData?.inclusions
    );

    const itinerary = parseItinerary(
      rawData?.itinerary
    );

    return {
      id: rawData?.id || fallback.id,
      name:
        rawData?.name ||
        fallback.name ||
        "Destination",
      country:
        rawData?.country ||
        fallback.country ||
        "Unknown",
      region:
        rawData?.region ||
        fallback.region ||
        "International",
      rating:
        Number(rawData?.rating) ||
        fallback.rating ||
        4.7,
      bestTime:
        rawData?.bestTime ||
        rawData?.best_time ||
        fallback.bestTime ||
        "Best season varies",
      price:
        rawData?.price ||
        fallback.price ||
        "₹29,999",
      duration:
        rawData?.duration ||
        fallback.duration ||
        "5D / 4N",
      badge:
        rawData?.badge ||
        fallback.badge ||
        "Popular",
      category:
        rawData?.category ||
        fallback.category ||
        "Premium Travel Experience",
      pickup:
        rawData?.pickup ||
        fallback.pickup ||
        "Pickup assistance available",
      description:
        rawData?.description ||
        fallback.description ||
        "A premium travel experience with sightseeing, comfortable stay and curated activities.",
      image,
      gallery:
        gallery.length > 0
          ? gallery
          : fallback.gallery || [image],
      highlights:
        highlights.length > 0
          ? highlights
          : fallback.highlights || [
              "Curated sightseeing experience",
              "Comfortable stay with travel support",
              "Ideal for couples, family or leisure trips",
            ],
      inclusions:
        inclusions.length > 0
          ? inclusions
          : fallback.inclusions || [
              "Hotel stay",
              "Breakfast",
              "Travel assistance",
            ],
      itinerary:
        itinerary.length > 0
          ? itinerary
          : fallback.itinerary || [
              {
                day: "Day 1",
                title: "Arrival",
                desc: "Arrival, check-in and leisure time.",
              },
              {
                day: "Day 2",
                title: "Local Exploration",
                desc: "Explore key attractions and enjoy local experiences.",
              },
            ],
    };
  };

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getDestinationById(id);
        setDestination(buildDestination(data));
      } catch (err) {
        console.error(
          "Failed to fetch destination details:",
          err
        );

        if (destinationFromState) {
          setDestination(
            buildDestination(destinationFromState)
          );
          setError(
            "Live destination details load nahi hua. Temporary fallback details show ho rahe hain."
          );
        } else {
          const fallback =
            fallbackDestinations.find(
              (item) =>
                Number(item.id) === Number(id)
            );

          if (fallback) {
            setDestination(fallback);
            setError(
              "Live destination details load nahi hua. Fallback data show ho raha hai."
            );
          } else {
            setDestination(null);
            setError("Destination not found.");
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [
    id,
    destinationFromState,
    fallbackDestinations,
  ]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="destination-details-notfound">
          <div className="destination-details-notfound-card">
            <h2>Loading destination...</h2>
            <p>
              Destination details load ho raha
              hai, please wait.
            </p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!destination) {
    return (
      <>
        <Navbar />
        <div className="destination-details-notfound">
          <div className="destination-details-notfound-card">
            <h2>Destination not found</h2>
            <p>
              The destination you are looking
              for does not exist or has been
              removed.
            </p>
            <button
              onClick={() =>
                navigate("/destinations")
              }
            >
              Back to Destinations
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const handleBookNow = () => {
    const numericPrice =
      Number(
        String(destination.price || "").replace(
          /[^\d]/g,
          ""
        )
      ) || 0;

    const selectedDestinationBooking = {
      // backend compatible payload fields
      itemId: destination.id,
      bookingType: "DESTINATION",
      itemName: `${destination.name} Premium Package`,
      itemImage: destination.image || "",
      totalAmount: numericPrice,

      // checkout display / UI support fields
      id: destination.id,
      title: `${destination.name} Premium Package`,
      subtitle: `${destination.country} • ${destination.duration}`,
      packageName: `${destination.name} Premium Package`,
      destination: `${destination.name}, ${destination.country}`,
      amount: destination.price,
      image: destination.image || "",
      baseFare: numericPrice,
      taxes: 0,
      convenienceFee: 0,
      status: "Upcoming",

      // booking defaults
      guests: 1,
      rooms: 1,
      checkIn: null,
      checkOut: null,
      paymentMethod: "",
      specialRequests: "",
    };

    localStorage.setItem(
      "travelverseSelectedBookingItem",
      JSON.stringify(selectedDestinationBooking)
    );

    navigate("/checkout", {
      state: {
        bookingData:
          selectedDestinationBooking,
      },
    });
  };

  return (
    <>
      <Navbar />

      <div className="destination-details-page">
        {error && (
          <div
            style={{
              maxWidth: "1200px",
              margin: "20px auto 0",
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

        {/* HERO */}
        <section
          className="destination-details-hero"
          style={{
            backgroundImage: `url(${destination.image})`,
          }}
        >
          <div className="destination-details-hero-overlay"></div>

          <div className="destination-details-hero-content">
            <span className="details-badge">
              {destination.category}
            </span>

            <h1>{destination.name}</h1>

            <div className="details-subinfo">
              <span>
                📍 {destination.country}
              </span>
              <span>
                ⭐ {destination.rating}
              </span>
              <span>
                🗓 {destination.duration}
              </span>
              <span>
                🌤 {destination.bestTime}
              </span>
            </div>

            <p>{destination.description}</p>
          </div>
        </section>

        {/* MAIN */}
        <section className="destination-details-main">
          <div className="destination-details-container">
            <div className="destination-details-grid">
              {/* LEFT */}
              <div className="destination-details-left">
                {/* OVERVIEW */}
                <div className="details-card">
                  <div className="details-section-head">
                    <span>Overview</span>
                    <h2>
                      Why visit {destination.name}?
                    </h2>
                  </div>

                  <p className="details-overview-text">
                    {destination.description}
                  </p>

                  <div className="destination-meta-grid">
                    <div className="destination-meta-box">
                      <span>Best Time</span>
                      <strong>
                        {destination.bestTime}
                      </strong>
                    </div>

                    <div className="destination-meta-box">
                      <span>Trip Duration</span>
                      <strong>
                        {destination.duration}
                      </strong>
                    </div>

                    <div className="destination-meta-box">
                      <span>Travel Style</span>
                      <strong>
                        {destination.category}
                      </strong>
                    </div>

                    <div className="destination-meta-box">
                      <span>Transfer</span>
                      <strong>
                        {destination.pickup}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* HIGHLIGHTS */}
                <div className="details-card">
                  <div className="details-section-head">
                    <span>Trip Highlights</span>
                    <h2>
                      What makes this destination
                      special
                    </h2>
                  </div>

                  <div className="details-highlight-list">
                    {destination.highlights.map(
                      (item, index) => (
                        <div
                          className="highlight-item"
                          key={index}
                        >
                          <div className="highlight-icon">
                            ✔
                          </div>
                          <p>{item}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* INCLUSIONS */}
                <div className="details-card">
                  <div className="details-section-head">
                    <span>
                      Package Inclusions
                    </span>
                    <h2>
                      What’s included in your trip
                    </h2>
                  </div>

                  <div className="inclusion-grid">
                    {destination.inclusions.map(
                      (item, index) => (
                        <div
                          className="inclusion-box"
                          key={index}
                        >
                          <span>✓</span>
                          <p>{item}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* ITINERARY */}
                <div className="details-card">
                  <div className="details-section-head">
                    <span>Itinerary</span>
                    <h2>
                      Day-wise travel plan for{" "}
                      {destination.name}
                    </h2>
                  </div>

                  <div className="itinerary-list">
                    {destination.itinerary.map(
                      (day, index) => (
                        <div
                          className="itinerary-item"
                          key={index}
                        >
                          <div className="itinerary-day">
                            {day.day}
                          </div>

                          <div className="itinerary-content">
                            <h3>{day.title}</h3>
                            <p>{day.desc}</p>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* GALLERY */}
                <div className="details-card">
                  <div className="details-section-head">
                    <span>Gallery</span>
                    <h2>
                      A quick visual feel of{" "}
                      {destination.name}
                    </h2>
                  </div>

                  <div className="destination-gallery-grid">
                    {destination.gallery.map(
                      (img, index) => (
                        <div
                          className="gallery-card"
                          key={index}
                        >
                          <img
                            src={img}
                            alt={`${destination.name} ${
                              index + 1
                            }`}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>

              {/* RIGHT SIDEBAR */}
              <aside className="destination-details-right">
                <div className="booking-summary-card">
                  <div className="booking-summary-top">
                    <span className="summary-pill">
                      Premium Package
                    </span>
                    <h3>
                      {destination.name} Getaway
                    </h3>
                    <p>
                      {destination.country} •{" "}
                      {destination.duration}
                    </p>
                  </div>

                  <div className="summary-price-block">
                    <span>Starting from</span>
                    <h2>{destination.price}</h2>
                    <p>
                      per person / package pricing
                      may vary by date
                    </p>
                  </div>

                  <div className="summary-points-list">
                    <div className="summary-point">
                      <span>✔</span>
                      <p>
                        Handpicked stay & travel
                        support
                      </p>
                    </div>
                    <div className="summary-point">
                      <span>✔</span>
                      <p>
                        Flexible booking flow with
                        instant confirmation
                      </p>
                    </div>
                    <div className="summary-point">
                      <span>✔</span>
                      <p>
                        Perfect for leisure,
                        honeymoon or family trips
                      </p>
                    </div>
                  </div>

                  <button
                    className="details-book-btn"
                    onClick={handleBookNow}
                  >
                    Book This Destination
                  </button>

                  <button
                    className="details-secondary-btn"
                    onClick={() =>
                      navigate("/packages")
                    }
                  >
                    Explore More Packages
                  </button>
                </div>

                <div className="quick-facts-card">
                  <h3>Quick Facts</h3>

                  <div className="quick-fact-row">
                    <span>Destination</span>
                    <strong>
                      {destination.name}
                    </strong>
                  </div>

                  <div className="quick-fact-row">
                    <span>Country</span>
                    <strong>
                      {destination.country}
                    </strong>
                  </div>

                  <div className="quick-fact-row">
                    <span>Rating</span>
                    <strong>
                      ⭐ {destination.rating}
                    </strong>
                  </div>

                  <div className="quick-fact-row">
                    <span>Best Time</span>
                    <strong>
                      {destination.bestTime}
                    </strong>
                  </div>

                  <div className="quick-fact-row">
                    <span>Duration</span>
                    <strong>
                      {destination.duration}
                    </strong>
                  </div>

                  <div className="quick-fact-row">
                    <span>Category</span>
                    <strong>
                      {destination.category}
                    </strong>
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

export default DestinationDetails;