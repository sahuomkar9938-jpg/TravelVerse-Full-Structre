import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/flightResults.css";

function FlightResults() {
  const navigate = useNavigate();
  const location = useLocation();

  // optional data from FlightSearch page
  const searchData = location.state || {
    from: "Delhi",
    to: "Goa",
    departureDate: "2026-07-12",
    travelers: 1,
    travelClass: "Economy",
  };

  const [sortBy, setSortBy] = useState("recommended");
  const [selectedStops, setSelectedStops] = useState("all");

  const flights = useMemo(() => {
    return [
      {
        id: 1,
        airline: "IndiGo",
        airlineCode: "6E",
        flightNo: "6E 2451",
        from: searchData.from,
        to: searchData.to,
        departureTime: "06:10",
        arrivalTime: "08:45",
        duration: "2h 35m",
        date: searchData.departureDate,
        stops: "Non-stop",
        classType: searchData.travelClass,
        travelers: searchData.travelers,
        baseFare: 4999,
        taxes: 899,
        convenienceFee: 249,
        image:
          "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1400&auto=format&fit=crop",
      },
      {
        id: 2,
        airline: "Air India",
        airlineCode: "AI",
        flightNo: "AI 982",
        from: searchData.from,
        to: searchData.to,
        departureTime: "09:20",
        arrivalTime: "12:05",
        duration: "2h 45m",
        date: searchData.departureDate,
        stops: "Non-stop",
        classType: searchData.travelClass,
        travelers: searchData.travelers,
        baseFare: 5799,
        taxes: 999,
        convenienceFee: 249,
        image:
          "https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?q=80&w=1400&auto=format&fit=crop",
      },
      {
        id: 3,
        airline: "Vistara",
        airlineCode: "UK",
        flightNo: "UK 771",
        from: searchData.from,
        to: searchData.to,
        departureTime: "14:40",
        arrivalTime: "17:35",
        duration: "2h 55m",
        date: searchData.departureDate,
        stops: "1 Stop",
        classType: searchData.travelClass,
        travelers: searchData.travelers,
        baseFare: 4699,
        taxes: 950,
        convenienceFee: 249,
        image:
          "https://images.unsplash.com/photo-1504198458649-3128b932f49b?q=80&w=1400&auto=format&fit=crop",
      },
      {
        id: 4,
        airline: "Akasa Air",
        airlineCode: "QP",
        flightNo: "QP 1304",
        from: searchData.from,
        to: searchData.to,
        departureTime: "18:15",
        arrivalTime: "20:50",
        duration: "2h 35m",
        date: searchData.departureDate,
        stops: "Non-stop",
        classType: searchData.travelClass,
        travelers: searchData.travelers,
        baseFare: 5299,
        taxes: 920,
        convenienceFee: 249,
        image:
          "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=1400&auto=format&fit=crop",
      },
    ];
  }, [searchData]);

  const processedFlights = useMemo(() => {
    let result = [...flights];

    if (selectedStops !== "all") {
      result = result.filter((flight) =>
        selectedStops === "nonstop"
          ? flight.stops === "Non-stop"
          : flight.stops !== "Non-stop"
      );
    }

    if (sortBy === "price-low") {
      result.sort(
        (a, b) =>
          a.baseFare + a.taxes + a.convenienceFee -
          (b.baseFare + b.taxes + b.convenienceFee)
      );
    } else if (sortBy === "duration") {
      result.sort((a, b) => {
        const getMinutes = (duration) => {
          const [hoursPart, minutesPart] = duration
            .replace("m", "")
            .split("h");
          const hours = parseInt(hoursPart.trim() || 0);
          const minutes = parseInt(minutesPart.trim() || 0);
          return hours * 60 + minutes;
        };
        return (
          getMinutes(a.duration) - getMinutes(b.duration)
        );
      });
    }

    return result;
  }, [flights, sortBy, selectedStops]);

  const handleBookNow = (flight) => {
    const bookingData = {
      id: flight.id,
      bookingType: "Flight",
      title: `${flight.from} to ${flight.to}`,
      subtitle: `${flight.airline} • ${flight.flightNo} • ${flight.classType} • ${flight.stops}`,
      image: flight.image,
      from: flight.from,
      to: flight.to,
      date: flight.date,
      travelers: flight.travelers,
      baseFare: flight.baseFare,
      taxes: flight.taxes,
      convenienceFee: flight.convenienceFee,
      status: "Upcoming",
      airline: flight.airline,
      flightNo: flight.flightNo,
      departureTime: flight.departureTime,
      arrivalTime: flight.arrivalTime,
      duration: flight.duration,
      stops: flight.stops,
      classType: flight.classType,
    };

    navigate("/checkout", {
      state: { bookingData },
    });
  };

  return (
    <>
      <Navbar />

      <main className="flight-results-page">
        <div className="flight-results-shell">
          {/* ================= TOP HEADER ================= */}
          <section className="flight-results-topbar">
            <div className="flight-results-topbar-left">
              <span className="flight-chip">
                Flight Results
              </span>
              <h1>
                Best flights for {searchData.from} to{" "}
                {searchData.to}
              </h1>
              <p>
                Compare airline options, fares,
                timings and duration. Select the
                flight that fits your trip and move
                directly to secure checkout.
              </p>

              <div className="search-summary-strip">
                <div>
                  <span>Route</span>
                  <strong>
                    {searchData.from} → {searchData.to}
                  </strong>
                </div>
                <div>
                  <span>Date</span>
                  <strong>
                    {searchData.departureDate}
                  </strong>
                </div>
                <div>
                  <span>Travelers</span>
                  <strong>{searchData.travelers}</strong>
                </div>
                <div>
                  <span>Class</span>
                  <strong>
                    {searchData.travelClass}
                  </strong>
                </div>
              </div>
            </div>

            <div className="flight-results-topbar-right">
              <div className="flight-side-top-card">
                <h3>Smart booking tips</h3>
                <ul>
                  <li>Morning flights usually have better on-time performance</li>
                  <li>Non-stop options save travel time</li>
                  <li>Book early for lower fares and better seat choices</li>
                  <li>Compare fare + duration before confirming</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ================= FILTER BAR ================= */}
          <section className="flight-filter-bar">
            <div className="filter-group">
              <label>Sort By</label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
              >
                <option value="recommended">
                  Recommended
                </option>
                <option value="price-low">
                  Price: Low to High
                </option>
                <option value="duration">
                  Shortest Duration
                </option>
              </select>
            </div>

            <div className="filter-group">
              <label>Stops</label>
              <select
                value={selectedStops}
                onChange={(e) =>
                  setSelectedStops(e.target.value)
                }
              >
                <option value="all">All Flights</option>
                <option value="nonstop">
                  Non-stop
                </option>
                <option value="stop">
                  1 Stop / More
                </option>
              </select>
            </div>

            <div className="results-count-box">
              <strong>{processedFlights.length}</strong>
              <span>Flights Found</span>
            </div>
          </section>

          {/* ================= RESULTS LIST ================= */}
          <section className="flight-results-list">
            {processedFlights.map((flight) => {
              const total =
                flight.baseFare +
                flight.taxes +
                flight.convenienceFee;

              return (
                <div
                  key={flight.id}
                  className="flight-result-card"
                >
                  <div className="flight-airline-block">
                    <div className="airline-logo-circle">
                      {flight.airlineCode}
                    </div>
                    <div>
                      <h3>{flight.airline}</h3>
                      <p>{flight.flightNo}</p>
                    </div>
                  </div>

                  <div className="flight-route-block">
                    <div className="route-time-box">
                      <h4>{flight.departureTime}</h4>
                      <span>{flight.from}</span>
                    </div>

                    <div className="route-middle-box">
                      <span className="duration">
                        {flight.duration}
                      </span>
                      <div className="route-line">
                        <span></span>
                      </div>
                      <small>{flight.stops}</small>
                    </div>

                    <div className="route-time-box">
                      <h4>{flight.arrivalTime}</h4>
                      <span>{flight.to}</span>
                    </div>
                  </div>

                  <div className="flight-meta-block">
                    <div className="meta-pill">
                      {flight.classType}
                    </div>
                    <div className="meta-pill light">
                      {flight.date}
                    </div>
                  </div>

                  <div className="flight-price-block">
                    <h2>₹{total}</h2>
                    <p>
                      Base ₹{flight.baseFare} + Taxes ₹
                      {flight.taxes}
                    </p>
                    <button
                      onClick={() =>
                        handleBookNow(flight)
                      }
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              );
            })}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default FlightResults;