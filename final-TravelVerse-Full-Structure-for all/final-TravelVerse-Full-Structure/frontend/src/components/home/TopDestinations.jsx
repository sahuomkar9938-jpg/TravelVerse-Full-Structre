const destinations = [
  {
    id: 1,
    name: "Bali",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4",
  },
  {
    id: 2,
    name: "Paris",
    image:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
  },
  {
    id: 3,
    name: "Dubai",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
  },
];

function TopDestinations() {
  return (
    <section className="destinations">

      <h2>Top Destinations</h2>

      <div className="destination-grid">

        {destinations.map((item) => (
          <div
            className="destination-card"
            key={item.id}
          >
            <img
              src={item.image}
              alt={item.name}
            />

            <div className="destination-content">
              <h3>{item.name}</h3>
            </div>
          </div>
        ))}

      </div>

    </section>
  );
}

export default TopDestinations;