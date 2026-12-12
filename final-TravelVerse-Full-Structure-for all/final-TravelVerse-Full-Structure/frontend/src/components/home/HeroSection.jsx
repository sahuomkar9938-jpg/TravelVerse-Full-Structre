function HeroSection() {
  return (
    <section className="hero-section">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <h1>
          Explore The World With TravelVerse
        </h1>

        <p>
          Flights, Hotels, Holiday Packages and
          unforgettable travel experiences.
        </p>

        <div className="search-card">

          <div className="search-tabs">

            <button className="active-tab">
              Flights
            </button>

            <button>
              Hotels
            </button>

            <button>
              Packages
            </button>

          </div>

          <div className="search-fields">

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

            <button className="search-btn">
              Search
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;