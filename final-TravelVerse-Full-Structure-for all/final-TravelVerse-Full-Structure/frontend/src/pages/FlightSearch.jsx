import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

function FlightSearch() {
  return (
    <>
      <Navbar />

      <section className="flight-search-page">

        <h1>Search Flights</h1>

        <div className="flight-search-box">

          <input
            type="text"
            placeholder="From"
          />

          <input
            type="text"
            placeholder="To"
          />

          <input
            type="date"
          />

          <input
            type="number"
            placeholder="Passengers"
          />

          <button>
            Search Flights
          </button>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default FlightSearch;