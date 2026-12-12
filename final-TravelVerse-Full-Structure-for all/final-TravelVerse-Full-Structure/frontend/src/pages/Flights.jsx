import { useEffect, useMemo, useState } from "react";
import { getFlights } from "../services/flightService";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/flights.css";
import WishlistButton from "../components/common/WishlistButton";

function Flights() {
  const navigate = useNavigate();

  const [searchForm, setSearchForm] = useState({
  from: "",
  to: "",
  departureDate: "",
  travellers: "2 Travellers",
  cabin: "Economy",
});

  const [filters, setFilters] = useState({
    nonStopOnly: false,
    refundableOnly: false,
    maxPrice: 50000,
    airlines: [],
    sortBy: "best",
  });

  // const flightsData = [
  //   {
  //     id: 1,
  //     airline: "IndiGo",
  //     airlineCode: "6E",
  //     from: "Bhubaneswar",
  //     to: "Dubai",
  //     departTime: "06:20",
  //     arriveTime: "12:35",
  //     duration: "8h 15m",
  //     via: "Via Delhi",
  //     stops: 1,
  //     refundable: false,
  //     meal: "Free meal / priority support",
  //     baggage: "15kg Check-in",
  //     rating: 4.2,
  //     price: 18499,
  //     oldPrice: 21999,
  //     badge: "Lowest Fare",
  //     badgeClass: "blue",
  //   },
  //   {
  //     id: 2,
  //     airline: "Air India",
  //     airlineCode: "AI",
  //     from: "Bhubaneswar",
  //     to: "Dubai",
  //     departTime: "09:10",
  //     arriveTime: "15:50",
  //     duration: "6h 40m",
  //     via: "Direct",
  //     stops: 0,
  //     refundable: true,
  //     meal: "Meal included",
  //     baggage: "25kg Check-in",
  //     rating: 4.5,
  //     price: 22300,
  //     oldPrice: 24999,
  //     badge: "Best Comfort",
  //     badgeClass: "green",
  //   },
  //   {
  //     id: 3,
  //     airline: "Emirates",
  //     airlineCode: "EK",
  //     from: "Bhubaneswar",
  //     to: "Dubai",
  //     departTime: "13:25",
  //     arriveTime: "19:30",
  //     duration: "6h 05m",
  //     via: "Direct",
  //     stops: 0,
  //     refundable: true,
  //     meal: "Premium meal + lounge access",
  //     baggage: "30kg Check-in",
  //     rating: 4.8,
  //     price: 31499,
  //     oldPrice: 34999,
  //     badge: "Premium Pick",
  //     badgeClass: "gold",
  //   },
  //   {
  //     id: 4,
  //     airline: "Vistara",
  //     airlineCode: "UK",
  //     from: "Bhubaneswar",
  //     to: "Dubai",
  //     departTime: "17:05",
  //     arriveTime: "23:55",
  //     duration: "6h 50m",
  //     via: "Via Mumbai",
  //     stops: 1,
  //     refundable: true,
  //     meal: "Hot meal + extra legroom",
  //     baggage: "20kg Check-in",
  //     rating: 4.4,
  //     price: 25600,
  //     oldPrice: 27999,
  //     badge: "Popular Choice",
  //     badgeClass: "purple",
  //   },
  //   {
  //     id: 5,
  //     airline: "SpiceJet",
  //     airlineCode: "SG",
  //     from: "Bhubaneswar",
  //     to: "Dubai",
  //     departTime: "21:15",
  //     arriveTime: "05:10",
  //     duration: "7h 55m",
  //     via: "Via Ahmedabad",
  //     stops: 1,
  //     refundable: false,
  //     meal: "Value fare",
  //     baggage: "15kg Check-in",
  //     rating: 4.0,
  //     price: 16999,
  //     oldPrice: 19999,
  //     badge: "Budget Deal",
  //     badgeClass: "orange",
  //   },
  //   {
  //     id: 6,
  //     airline: "Qatar Airways",
  //     airlineCode: "QR",
  //     from: "Bhubaneswar",
  //     to: "Dubai",
  //     departTime: "23:10",
  //     arriveTime: "07:20",
  //     duration: "8h 10m",
  //     via: "Via Doha",
  //     stops: 1,
  //     refundable: true,
  //     meal: "Premium meal / baggage flex",
  //     baggage: "30kg Check-in",
  //     rating: 4.9,
  //     price: 36200,
  //     oldPrice: 38999,
  //     badge: "Luxury",
  //     badgeClass: "dark",
  //   },
  // ];

  const [flightsData, setFlightsData] = useState([]);

  useEffect(() => {
  const loadFlights = async () => {
    try {
      const data = await getFlights();

      const formattedFlights = data.map((flight) => ({
        id: flight.id,
        airline: flight.airline,
        airlineCode: flight.flightNumber,
        from: flight.fromCity,
        to: flight.toCity,
        departTime: flight.departureTime,
        arriveTime: flight.arrivalTime,
        duration: flight.duration,
        via: "Direct",
        stops: 0,
        refundable: true,
        meal: "Meal Included",
        baggage: flight.baggage,
        rating: 4.5,
        price: flight.price,
        oldPrice: flight.price + 2000,
        badge: "Best Fare",
        badgeClass: "blue",
      }));

      setFlightsData(formattedFlights);
    } catch (err) {
      console.error("Failed to load flights", err);
    }
  };

  loadFlights();
}, []);

  const availableAirlines = [
    "IndiGo",
    "Air India",
    "Emirates",
    "Vistara",
    "SpiceJet",
    "Qatar Airways",
  ];

  const popularRoutes = [
    "Delhi → Dubai",
    "Mumbai → Bangkok",
    "Bhubaneswar → Singapore",
    "Kolkata → Bali",
    "Bengaluru → London",
  ];

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const handleSearchInput = (field, value) => {
    setSearchForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAirlineToggle = (airline) => {
    setFilters((prev) => {
      const exists = prev.airlines.includes(airline);

      return {
        ...prev,
        airlines: exists
          ? prev.airlines.filter((item) => item !== airline)
          : [...prev.airlines, airline],
      };
    });
  };

  const filteredFlights = useMemo(() => {
    let result = [...flightsData];

    result = result.filter((flight) => {
  const fromMatch =
    !searchForm.from ||
    flight.from
      .toLowerCase()
      .includes(searchForm.from.toLowerCase());

  const toMatch =
    !searchForm.to ||
    flight.to
      .toLowerCase()
      .includes(searchForm.to.toLowerCase());

  return fromMatch && toMatch;
});

    if (filters.nonStopOnly) {
      result = result.filter((flight) => flight.stops === 0);
    }

    if (filters.refundableOnly) {
      result = result.filter((flight) => flight.refundable);
    }

    result = result.filter(
      (flight) => flight.price <= filters.maxPrice
    );

    if (filters.airlines.length > 0) {
      result = result.filter((flight) =>
        filters.airlines.includes(flight.airline)
      );
    }

    if (filters.sortBy === "priceLow") {
      result.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === "priceHigh") {
      result.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === "duration") {
      result.sort((a, b) => {
        const getMinutes = (timeString) => {
          const [hours, mins] = timeString
            .replace("m", "")
            .split("h")
            .map((item) => item.trim());

          return Number(hours) * 60 + Number(mins);
        };

        return getMinutes(a.duration) - getMinutes(b.duration);
      });
    } else {
      result.sort((a, b) => a.price - b.price);
    }

    return result;
  }, [filters, searchForm]);

  const handleBookFlight = (flight) => {
    const bookingData = {
      id: flight.id,
      bookingType: "Flight",
      title: `${flight.airline} Flight`,
      airline: flight.airline,
      flightNumber: flight.airlineCode,
      from: flight.from,
      to: flight.to,
      departureTime: flight.departTime,
      arrivalTime: flight.arriveTime,
      duration: flight.duration,
      via: flight.via,
      stops: flight.stops,
      baggage: flight.baggage,
      refundable: flight.refundable,
      meal: flight.meal,
      rating: flight.rating,
      amount: flight.price,
      oldPrice: flight.oldPrice,
      travellers: searchForm.travellers,
      cabin: searchForm.cabin,
      departureDate: searchForm.departureDate,
      status: "Upcoming",
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
    };

    localStorage.setItem(
      "travelverseSelectedBookingItem",
      JSON.stringify(bookingData)
    );

    navigate("/checkout", {
      state: {
        bookingData,
      },
    });
  };

  const handleSearchFlights = () => {
    document
      .querySelector(".flights-results-section")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  return (
    <>
      <Navbar />

      <main className="flights-page">
        {/* HERO SEARCH */}
        <section className="flights-hero">
          <div className="flights-hero-top">
            <span className="hero-mini-badge">
              Flight Deals • Instant Booking • Best Fares
            </span>

            <h1>Book flights at unbeatable prices</h1>
            <p>
              Compare airlines, choose the best timings, and book your next trip
              with a clean professional travel experience.
            </p>
          </div>

          <div className="flight-search-panel">
            <div className="flight-search-grid">
              <div className="flight-search-field">
                <label>From</label>
                <div className="field-box">
                  <span className="field-icon">🛫</span>
                  <input
                    type="text"
                    value={searchForm.from}
                    onChange={(e) =>
                      handleSearchInput("from", e.target.value)
                    }
                    placeholder="Departure city"
                  />
                </div>
              </div>

              <div className="flight-search-field">
                <label>To</label>
                <div className="field-box">
                  <span className="field-icon">🛬</span>
                  <input
                    type="text"
                    value={searchForm.to}
                    onChange={(e) =>
                      handleSearchInput("to", e.target.value)
                    }
                    placeholder="Arrival city"
                  />
                </div>
              </div>

              <div className="flight-search-field">
                <label>Departure</label>
                <div className="field-box">
                  <span className="field-icon">🗓️</span>
                  <input
                    type="date"
                    value={searchForm.departureDate}
                    onChange={(e) =>
                      handleSearchInput("departureDate", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="flight-search-field">
                <label>Travellers</label>
                <div className="field-box">
                  <span className="field-icon">👤</span>
                  <select
                    value={searchForm.travellers}
                    onChange={(e) =>
                      handleSearchInput("travellers", e.target.value)
                    }
                  >
                    <option>1 Traveller</option>
                    <option>2 Travellers</option>
                    <option>3 Travellers</option>
                    <option>4 Travellers</option>
                  </select>
                </div>
              </div>

              <div className="flight-search-field">
                <label>Cabin</label>
                <div className="field-box">
                  <span className="field-icon">🛋️</span>
                  <select
                    value={searchForm.cabin}
                    onChange={(e) =>
                      handleSearchInput("cabin", e.target.value)
                    }
                  >
                    <option>Economy</option>
                    <option>Premium Economy</option>
                    <option>Business</option>
                    <option>First Class</option>
                  </select>
                </div>
              </div>

              <button
                className="search-flight-btn"
                onClick={handleSearchFlights}
              >
                Search Flights
              </button>
            </div>

            <div className="popular-routes-row">
              <span className="popular-routes-title">
                Popular routes:
              </span>

              <div className="popular-routes-list">
                {popularRoutes.map((route) => (
                  <button
                    key={route}
                    className="route-chip"
                    onClick={() => {
                      const [from, to] = route
                        .split("→")
                        .map((item) => item.trim());

                      setSearchForm((prev) => ({
                        ...prev,
                        from,
                        to,
                      }));

                      setTimeout(() => {
                        document
                          .querySelector(
                            ".flights-results-section"
                          )
                          ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                      }, 100);
                    }}
                  >
                    {route}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESULTS */}
        <section className="flights-results-section">
          {/* FILTER SIDEBAR */}
          <aside className="flights-filter-card">
            <div className="filter-header">
              <h2>Filters</h2>
              <div className="filter-icon-box">☰</div>
            </div>

            <div className="filter-group">
              <h4>Stops</h4>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={filters.nonStopOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      nonStopOnly: e.target.checked,
                    }))
                  }
                />
                <span>Non-stop only</span>
              </label>
            </div>

            <div className="filter-group">
              <h4>Refund</h4>
              <label className="check-row">
                <input
                  type="checkbox"
                  checked={filters.refundableOnly}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      refundableOnly: e.target.checked,
                    }))
                  }
                />
                <span>Refundable flights only</span>
              </label>
            </div>

            <div className="filter-group">
              <div className="range-header">
                <h4>Price Range</h4>
                <span>{formatCurrency(filters.maxPrice)}</span>
              </div>

              <input
                className="price-range-slider"
                type="range"
                min="10000"
                max="50000"
                step="500"
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    maxPrice: Number(e.target.value),
                  }))
                }
              />

              <div className="range-values">
                <span>₹10,000</span>
                <span>₹50,000</span>
              </div>
            </div>

            <div className="filter-group">
              <h4>Airlines</h4>
              <div className="airline-filter-list">
                {availableAirlines.map((airline) => (
                  <label className="check-row" key={airline}>
                    <input
                      type="checkbox"
                      checked={filters.airlines.includes(airline)}
                      onChange={() => handleAirlineToggle(airline)}
                    />
                    <span>{airline}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* RESULTS AREA */}
          <div className="flights-results-content">
            <div className="results-toolbar">
              <div>
                <h2>
                  Flights from {searchForm.from} to {searchForm.to}
                </h2>
                <p>{filteredFlights.length} flights found</p>
              </div>

              <div className="sort-box">
                <label>Sorted by:</label>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({
                      ...prev,
                      sortBy: e.target.value,
                    }))
                  }
                >
                  <option value="best">Best Value</option>
                  <option value="priceLow">Price: Low to High</option>
                  <option value="priceHigh">Price: High to Low</option>
                  <option value="duration">Shortest Duration</option>
                </select>
              </div>
            </div>

            <div className="flight-results-list">
              {filteredFlights.map((flight) => (
                <article key={flight.id} className="flight-result-card">
                  {/* top row */}
                  <div className="flight-card-top">
                    <span className={`flight-badge ${flight.badgeClass}`}>
                      {flight.badge}
                    </span>

                    <div className="flight-top-right">
                      <span className="feature-pill small-pill">
                        🧳 {flight.baggage}
                      </span>
                      <span className="rating-chip">
                        ⭐ {flight.rating}
                      </span>
                    </div>
                  </div>

                  {/* main row */}
                  <div className="flight-card-main">
                    {/* airline */}
                    <div className="flight-airline-col">
                      <div className="airline-logo-box">
                        {flight.airlineCode}
                      </div>

                      <div className="airline-meta">
                        <h3>{flight.airline}</h3>
                        <p>
                          {searchForm.cabin} • Flight {flight.airlineCode}
                        </p>
                      </div>
                    </div>

                    {/* time section */}
                    <div className="flight-time-col">
                      <div className="flight-time-block">
                        <h3>{flight.departTime}</h3>
                        <p>{flight.from}</p>
                      </div>

                      <div className="flight-journey-line">
                        <span className="journey-duration">
                          {flight.duration}
                        </span>

                        <div className="journey-line-wrap">
                          <span className="dot"></span>
                          <span className="line"></span>
                          <span className="dot"></span>
                        </div>

                        <div className="journey-subinfo">
                          <span>{flight.via}</span>
                          <span
                            className={
                              flight.stops === 0
                                ? "stop-chip non-stop"
                                : "stop-chip"
                            }
                          >
                            {flight.stops === 0
                              ? "Non Stop"
                              : `${flight.stops} Stop`}
                          </span>
                        </div>
                      </div>

                      <div className="flight-time-block align-right">
                        <h3>{flight.arriveTime}</h3>
                        <p>{flight.to}</p>
                      </div>
                    </div>

                    {/* price */}
                    <div className="flight-price-col">
                      <h2>{formatCurrency(flight.price)}</h2>
                      <p className="old-price">
                        {formatCurrency(flight.oldPrice)}
                      </p>
                      <span className="per-traveller">
                        per traveller
                      </span>

                      <>
  <WishlistButton
    item={{
      id: flight.id,
      type: "FLIGHT",
      name: `${flight.from} → ${flight.to}`,
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
      location: `${flight.from} → ${flight.to}`,
      rating: flight.rating,
      price: flight.price,
      description: `${flight.airline} • ${flight.duration}`,
    }}
  />

  <button
    className="book-flight-btn"
    onClick={() => handleBookFlight(flight)}
  >
    Book Flight
  </button>
</>
                    </div>
                  </div>

                  {/* bottom features */}
                  <div className="flight-features-row">
                    <span className="feature-pill">
                      {flight.refundable
                        ? "✔ Refundable"
                        : "✖ Non Refundable"}
                    </span>

                    <span className="feature-pill">
                      {flight.meal}
                    </span>

                    <span className="feature-pill">
                      {flight.stops === 0
                        ? "Direct Flight"
                        : `${flight.stops} Stop`}
                    </span>
                  </div>
                </article>
              ))}

              {filteredFlights.length === 0 && (
                <div className="empty-flight-state">
                  <h3>No flights match your search / filters</h3>
                  <p>
                    Try changing the route, airline, refundable option, stops,
                    or price range.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default Flights;