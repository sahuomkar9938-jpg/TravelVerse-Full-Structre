function PopularHotels() {
  const hotels = [
    {
      id: 1,
      name: "Luxury Bali Resort",
      price: "₹12,999",
    },
    {
      id: 2,
      name: "Paris Grand Hotel",
      price: "₹15,999",
    },
    {
      id: 3,
      name: "Dubai Palm Resort",
      price: "₹18,999",
    },
  ];

  return (
    <section className="hotels">

      <h2>Popular Hotels</h2>

      <div className="hotel-grid">

        {hotels.map((hotel) => (
          <div
            className="hotel-card"
            key={hotel.id}
          >
            <h3>{hotel.name}</h3>

            <p>{hotel.price}/Night</p>

            <button>
              Book Now
            </button>
          </div>
        ))}

      </div>

    </section>
  );
}

export default PopularHotels;