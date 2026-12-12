import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/packages.css";
import WishlistButton from "../components/common/WishlistButton";
import { getPackages } from "../services/packageService";

function Packages() {
  const navigate = useNavigate();

  // const packages = useMemo(
  //   () => [
  //     {
  //       id: 1,
  //       title: "Goa Beach Escape",
  //       destination: "Goa, India",
  //       duration: "4 Days / 3 Nights",
  //       travelers: 2,
  //       hotel: "4 Star Beach Resort",
  //       transport: "Flights + Hotel + Transfers",
  //       image:
  //         "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop",
  //       price: 24999,
  //       taxes: 2499,
  //       convenienceFee: 499,
  //       highlights: [
  //         "Beachfront Stay",
  //         "Airport Pickup",
  //         "Breakfast Included",
  //         "Sightseeing Tour",
  //       ],
  //       description:
  //         "A relaxing Goa getaway with premium stay, local sightseeing and beachside comfort for couples and leisure travelers.",
  //       startDate: "2026-07-18",
  //     },
  //     {
  //       id: 2,
  //       title: "Dubai Luxury Break",
  //       destination: "Dubai, UAE",
  //       duration: "5 Days / 4 Nights",
  //       travelers: 2,
  //       hotel: "5 Star Downtown Hotel",
  //       transport: "Flights + Hotel + Visa Support",
  //       image:
  //         "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1400&auto=format&fit=crop",
  //       price: 68999,
  //       taxes: 5999,
  //       convenienceFee: 799,
  //       highlights: [
  //         "Burj Khalifa Visit",
  //         "Desert Safari",
  //         "Luxury Hotel Stay",
  //         "Breakfast Included",
  //       ],
  //       description:
  //         "Experience Dubai with luxury accommodation, iconic city experiences and curated premium travel support.",
  //       startDate: "2026-08-05",
  //     },
  //     {
  //       id: 3,
  //       title: "Kerala Backwater Retreat",
  //       destination: "Kerala, India",
  //       duration: "6 Days / 5 Nights",
  //       travelers: 2,
  //       hotel: "Houseboat + Resort Stay",
  //       transport: "Hotel + Sightseeing + Transfers",
  //       image:
  //         "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1400&auto=format&fit=crop",
  //       price: 32999,
  //       taxes: 2899,
  //       convenienceFee: 499,
  //       highlights: [
  //         "Houseboat Stay",
  //         "Hill Station Visit",
  //         "Private Transfers",
  //         "Breakfast & Dinner",
  //       ],
  //       description:
  //         "A scenic Kerala holiday covering backwaters, nature stays and peaceful premium experiences for a refreshing escape.",
  //       startDate: "2026-07-28",
  //     },
  //     {
  //       id: 4,
  //       title: "Bali Romantic Getaway",
  //       destination: "Bali, Indonesia",
  //       duration: "6 Days / 5 Nights",
  //       travelers: 2,
  //       hotel: "Private Pool Villa",
  //       transport: "Flights + Villa + Transfers",
  //       image:
  //         "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1400&auto=format&fit=crop",
  //       price: 79999,
  //       taxes: 6499,
  //       convenienceFee: 899,
  //       highlights: [
  //         "Private Villa",
  //         "Airport Transfer",
  //         "Sunset Dinner",
  //         "Ubud Tour",
  //       ],
  //       description:
  //         "A romantic Bali escape with villa stay, curated island experiences and premium comfort for couples.",
  //       startDate: "2026-09-10",
  //     },
  //   ],
  //   []
  // );

  const [packages, setPackages] = useState([]);

  useEffect(() => {
  const loadPackages = async () => {
    try {
      const data = await getPackages();

      const formattedPackages = data.map((pkg) => ({
        id: pkg.id,
        title: pkg.title,
        destination: pkg.destination,
        duration: pkg.duration,
        travelers: 2,
        hotel: pkg.hotel,
        transport: pkg.transport,
        image: pkg.image,
        price: pkg.price,
        taxes: pkg.taxes,
        convenienceFee: 499,
        highlights: pkg.sightseeing
          ? pkg.sightseeing.split(",")
          : [],
        description: pkg.description,
        startDate: "2026-07-20",
      }));

      setPackages(formattedPackages);
    } catch (error) {
      console.error("Failed to load packages", error);
    }
  };

  loadPackages();
}, []);

  const handleBookPackage = (pkg) => {
    const totalAmount =
      Number(pkg.price || 0) +
      Number(pkg.taxes || 0) +
      Number(pkg.convenienceFee || 0);

    const bookingData = {
      // IMPORTANT: checkout/backend compatible fields
      itemId: pkg.id,
      bookingType: "PACKAGE",
      itemName: pkg.title,
      itemImage: pkg.image,
      totalAmount,
      guests: Number(pkg.travelers || 1),
      rooms: 1,
      checkIn: null,
      checkOut: null,

      // extra display fields for checkout / my trips
      title: pkg.title,
      subtitle: `${pkg.destination} • ${pkg.duration} • ${pkg.hotel}`,
      image: pkg.image,
      from: pkg.destination,
      to: pkg.destination,
      date: pkg.startDate,
      travelers: pkg.travelers,
      baseFare: pkg.price,
      taxes: pkg.taxes,
      convenienceFee: pkg.convenienceFee,
      status: "Upcoming",
      packageTitle: pkg.title,
      duration: pkg.duration,
      hotel: pkg.hotel,
      transport: pkg.transport,
      destination: pkg.destination,
      description: pkg.description,
      highlights: pkg.highlights,
    };

    // refresh-safe checkout data
    sessionStorage.removeItem("travelverseCheckout");
    sessionStorage.setItem(
      "travelverseCheckout",
      JSON.stringify(bookingData)
    );

    console.log(
      "Packages page bookingData =>",
      bookingData
    );

    navigate("/checkout", {
      state: { bookingData },
    });
  };

  return (
    <>
      <Navbar />

      <main className="packages-page">
        <div className="packages-shell">
          {/* ================= HERO ================= */}
          <section className="packages-hero">
            <div className="packages-hero-left">
              <span className="packages-chip">
                Holiday Packages
              </span>
              <h1>
                Curated holiday packages for your
                next trip
              </h1>
              <p>
                Explore premium domestic and
                international travel packages with
                flights, hotels, transfers and
                curated experiences — all in one
                booking flow.
              </p>
            </div>

            <div className="packages-hero-right">
              <div className="packages-side-card top">
                <h3>Why book packages?</h3>
                <ul>
                  <li>Better value than separate bookings</li>
                  <li>Flights + hotel + activities bundled</li>
                  <li>Less planning, smoother travel</li>
                  <li>Great for couples, families and vacations</li>
                </ul>
              </div>
            </div>
          </section>

          {/* ================= GRID ================= */}
          <section className="packages-grid">
            {packages.map((pkg) => {
              const total =
                Number(pkg.price || 0) +
                Number(pkg.taxes || 0) +
                Number(pkg.convenienceFee || 0);

              return (
                <div
                  key={pkg.id}
                  className="package-card"
                >
                  <div className="package-image-wrap">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                    />
                    <span className="package-badge">
                      Featured Package
                    </span>
                  </div>

                  <div className="package-content">
                    <div className="package-top">
                      <div>
                        <h2>{pkg.title}</h2>
                        <p>{pkg.description}</p>
                      </div>
                    </div>

                    <div className="package-info-grid">
                      <div>
                        <span>Destination</span>
                        <strong>
                          {pkg.destination}
                        </strong>
                      </div>
                      <div>
                        <span>Duration</span>
                        <strong>
                          {pkg.duration}
                        </strong>
                      </div>
                      <div>
                        <span>Stay</span>
                        <strong>{pkg.hotel}</strong>
                      </div>
                      <div>
                        <span>Travel Date</span>
                        <strong>
                          {pkg.startDate}
                        </strong>
                      </div>
                    </div>

                    <div className="package-highlights">
                      {pkg.highlights.map(
                        (item, index) => (
                          <span
                            key={index}
                            className="highlight-pill"
                          >
                            {item}
                          </span>
                        )
                      )}
                    </div>

                    <div className="package-bottom">
  <div className="package-price-box">
    <h3>
      ₹{total.toLocaleString()}
    </h3>

    <p>
      Package fare ₹
      {Number(pkg.price || 0).toLocaleString()} + taxes
    </p>
  </div>

  <div className="package-action-buttons">

    <WishlistButton
      item={{
        id: pkg.id,
        type: "PACKAGE",
        name: pkg.title,
        image: pkg.image,
        location: pkg.destination,
        rating: 4.9,
        price: total,
        description: pkg.description,
      }}
    />

    <button
      className="package-book-btn"
      onClick={() =>
        handleBookPackage(pkg)
      }
    >
      Book Now
    </button>

  </div>
</div>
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

export default Packages;