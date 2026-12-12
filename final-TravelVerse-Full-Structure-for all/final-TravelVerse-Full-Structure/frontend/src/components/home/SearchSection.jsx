import { useState } from "react";

function SearchSection() {
  const [activeTab, setActiveTab] = useState("flights");

  return (
    <div className="search-wrapper">
      <div className="search-tabs">
        <button
          className={`tab-btn ${
            activeTab === "flights" ? "active" : ""
          }`}
          onClick={() => setActiveTab("flights")}
        >
          ✈ Flights
        </button>

        <button
          className={`tab-btn ${
            activeTab === "hotels" ? "active" : ""
          }`}
          onClick={() => setActiveTab("hotels")}
        >
          🏨 Hotels
        </button>

        <button
          className={`tab-btn ${
            activeTab === "packages" ? "active" : ""
          }`}
          onClick={() => setActiveTab("packages")}
        >
          🎁 Packages
        </button>
      </div>

      {activeTab === "flights" && (
        <div className="search-form">
          <input type="text" placeholder="From" />
          <input type="text" placeholder="To" />
          <input type="date" />
          <button className="search-btn">
            Search Flights
          </button>
        </div>
      )}

      {activeTab === "hotels" && (
        <div className="search-form">
          <input type="text" placeholder="City" />
          <input type="date" />
          <input type="date" />
          <button className="search-btn">
            Search Hotels
          </button>
        </div>
      )}

      {activeTab === "packages" && (
        <div className="search-form">
          <input
            type="text"
            placeholder="Destination"
          />
          <input type="date" />
          <button className="search-btn">
            Search Packages
          </button>
        </div>
      )}
    </div>
  );
}

export default SearchSection;