import "../../styles/testimonials.css";

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "Family Traveler",
      trip: "Goa Family Trip",
      rating: 5,
      initials: "RS",
      review:
        "TravelVerse made our Goa family vacation super smooth. Hotel booking, transfers and package details were all well managed. The experience felt premium from start to finish.",
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "Couple Traveler",
      trip: "Bali Honeymoon",
      rating: 5,
      initials: "PP",
      review:
        "We booked our Bali honeymoon package through TravelVerse and it was one of the best decisions. Beautiful stay, easy booking flow and very helpful support team.",
    },
    {
      id: 3,
      name: "Aman Verma",
      role: "International Explorer",
      trip: "Dubai Holiday",
      rating: 4,
      initials: "AV",
      review:
        "The Dubai package looked exactly like the website promise. Great hotel, smooth airport transfers and the pricing was better than other travel platforms I checked.",
    },
  ];

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        {/* Header */}
        <div className="testimonials-header">
          <span className="section-badge">
            Traveler Reviews
          </span>

          <h2>What Travelers Say About Us</h2>

          <p>
            Real reviews from happy travelers
            who booked flights, hotels and
            holiday packages with TravelVerse.
          </p>
        </div>

        {/* Grid */}
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div
              className="testimonial-card"
              key={item.id}
            >
              <div className="testimonial-top">
                <div className="testimonial-user">
                  <div className="testimonial-avatar">
                    {item.initials}
                  </div>

                  <div className="testimonial-user-info">
                    <h3>{item.name}</h3>
                    <p>{item.role}</p>
                  </div>
                </div>

                <div className="testimonial-rating">
                  {"⭐".repeat(item.rating)}
                </div>
              </div>

              <div className="testimonial-trip-tag">
                {item.trip}
              </div>

              <p className="testimonial-review">
                “{item.review}”
              </p>
            </div>
          ))}
        </div>

        {/* Bottom strip */}
        <div className="testimonial-bottom-strip">
          <div className="testimonial-strip-card">
            <h4>4.8/5</h4>
            <p>Average Traveler Rating</p>
          </div>

          <div className="testimonial-strip-card">
            <h4>10K+</h4>
            <p>Verified Travel Bookings</p>
          </div>

          <div className="testimonial-strip-card">
            <h4>95%</h4>
            <p>Customer Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;