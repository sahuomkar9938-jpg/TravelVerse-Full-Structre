import { useState } from "react";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import "../styles/contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const faqs = [
    {
      question: "How can I change or cancel my booking?",
      answer:
        "You can manage your booking from the My Bookings page. Open the booking and use the available cancellation or booking management options.",
    },
    {
      question: "When will I receive booking confirmation?",
      answer:
        "Booking confirmation is usually generated immediately after successful payment and is visible in your Success page and My Bookings dashboard.",
    },
    {
      question: "Can I contact support for hotel, flight or package issues?",
      answer:
        "Yes. Use the support form below or contact our travel support team through phone or email for booking, refund or travel assistance.",
    },
    {
      question: "Do you provide 24x7 travel support?",
      answer:
        "Yes, TravelVerse support is designed to help with booking, payment and trip-related queries around the clock.",
    },
  ];

  const offices = [
    {
      city: "Bhubaneswar",
      address:
        "TravelVerse Tower, Jaydev Vihar, Bhubaneswar, Odisha 751013",
      phone: "+91 98765 43210",
      email: "bhubaneswar@travelverse.com",
      timing: "Mon - Sat • 9:00 AM - 8:00 PM",
    },
    {
      city: "Bengaluru",
      address:
        "TravelVerse Business Hub, MG Road, Bengaluru, Karnataka 560001",
      phone: "+91 91234 56789",
      email: "bengaluru@travelverse.com",
      timing: "Mon - Sat • 9:00 AM - 8:00 PM",
    },
    {
      city: "Mumbai",
      address:
        "TravelVerse Corporate Centre, Andheri East, Mumbai, Maharashtra 400059",
      phone: "+91 99887 76655",
      email: "mumbai@travelverse.com",
      timing: "Mon - Sat • 9:00 AM - 8:00 PM",
    },
  ];

  const supportOptions = [
    {
      icon: "📞",
      title: "Call Support",
      text: "Talk to our travel support team for urgent booking, cancellation or payment issues.",
    },
    {
      icon: "✉️",
      title: "Email Assistance",
      text: "Share detailed travel queries, refund concerns or package issues with our support desk.",
    },
    {
      icon: "💬",
      title: "Booking Help",
      text: "Need help with hotel, flight or package bookings? Our team can guide you step by step.",
    },
    {
      icon: "🧾",
      title: "Refund & Payment Help",
      text: "Get support for payment confirmation, failed transactions and refund related queries.",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      alert(
        "Please fill Full Name, Email, Subject and Message."
      );
      return;
    }

    const savedMessages = JSON.parse(
      localStorage.getItem("travelverseSupportMessages") ||
        "[]"
    );

    const supportRequest = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toISOString(),
      status: "Open",
    };

    savedMessages.unshift(supportRequest);

    localStorage.setItem(
      "travelverseSupportMessages",
      JSON.stringify(savedMessages)
    );

    setSubmitted(true);

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <div className="contact-page">
        {/* HERO */}
        <section className="contact-hero">
          <div className="contact-hero-overlay"></div>

          <div className="contact-hero-content">
            <span className="contact-badge">
              Support Center • Contact TravelVerse • Help Desk
            </span>

            <h1>We’re here to help with every trip</h1>

            <p>
              Contact TravelVerse for booking support,
              cancellations, payment assistance,
              hotel/flight queries and travel guidance.
              Our support team is ready to help you.
            </p>
          </div>
        </section>

        {/* MAIN */}
        <section className="contact-main">
          <div className="contact-container">
            {/* SUPPORT OPTIONS */}
            <div className="contact-support-grid">
              {supportOptions.map((item, index) => (
                <div
                  className="contact-support-card"
                  key={index}
                >
                  <div className="contact-support-icon">
                    {item.icon}
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>

            {/* CONTACT LAYOUT */}
            <div className="contact-layout">
              {/* LEFT */}
              <div className="contact-left">
                <div className="contact-card">
                  <div className="contact-section-head">
                    <span>Send Us a Message</span>
                    <h2>Travel support request form</h2>
                  </div>

                  <p className="contact-section-text">
                    Share your booking issue, travel
                    query or support request and our
                    team will get back to you as soon
                    as possible.
                  </p>

                  {submitted && (
                    <div className="contact-success-box">
                      Your support request has been
                      submitted successfully. Our team
                      will contact you soon.
                    </div>
                  )}

                  <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                  >
                    <div className="contact-form-grid">
                      <div className="contact-field">
                        <label>Full Name *</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                        />
                      </div>

                      <div className="contact-field">
                        <label>Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                        />
                      </div>

                      <div className="contact-field">
                        <label>Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                        />
                      </div>

                      <div className="contact-field">
                        <label>Subject *</label>
                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="Booking issue / refund / hotel support"
                        />
                      </div>

                      <div className="contact-field contact-field-full">
                        <label>Message *</label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          rows="6"
                          placeholder="Describe your issue or travel query..."
                        ></textarea>
                      </div>
                    </div>

                    <div className="contact-form-actions">
                      <button type="submit">
                        Submit Support Request
                      </button>
                    </div>
                  </form>
                </div>

                {/* FAQ */}
                <div className="contact-card">
                  <div className="contact-section-head">
                    <span>Frequently Asked Questions</span>
                    <h2>Quick help for common queries</h2>
                  </div>

                  <div className="contact-faq-list">
                    {faqs.map((faq, index) => (
                      <div
                        className="contact-faq-item"
                        key={index}
                      >
                        <h3>{faq.question}</h3>
                        <p>{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <aside className="contact-right">
                {/* CONTACT INFO */}
                <div className="contact-side-card">
                  <div className="contact-section-head small">
                    <span>Contact Details</span>
                    <h2>Reach TravelVerse directly</h2>
                  </div>

                  <div className="contact-info-list">
                    <div className="contact-info-item">
                      <span>📞</span>
                      <div>
                        <h4>Customer Support</h4>
                        <p>+91 98765 12345</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <span>✉️</span>
                      <div>
                        <h4>Email Support</h4>
                        <p>support@travelverse.com</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <span>🕒</span>
                      <div>
                        <h4>Availability</h4>
                        <p>24x7 Booking & Travel Assistance</p>
                      </div>
                    </div>

                    <div className="contact-info-item">
                      <span>🧾</span>
                      <div>
                        <h4>Refund / Payment Desk</h4>
                        <p>payments@travelverse.com</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* OFFICES */}
                <div className="contact-side-card">
                  <div className="contact-section-head small">
                    <span>Our Offices</span>
                    <h2>TravelVerse branches</h2>
                  </div>

                  <div className="contact-office-list">
                    {offices.map((office, index) => (
                      <div
                        className="contact-office-card"
                        key={index}
                      >
                        <h3>{office.city}</h3>
                        <p>{office.address}</p>

                        <div className="contact-office-meta">
                          <span>{office.phone}</span>
                          <span>{office.email}</span>
                          <span>{office.timing}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* HELP BOX */}
                <div className="contact-side-card help-box">
                  <div className="contact-section-head small">
                    <span>Need Immediate Help?</span>
                    <h2>Priority support for urgent travel issues</h2>
                  </div>

                  <p className="contact-help-text">
                    For urgent travel problems like
                    failed payment, hotel check-in
                    issues, flight support or booking
                    cancellation, contact our support
                    desk immediately.
                  </p>

                  <button className="contact-call-btn">
                    Call Support Now
                  </button>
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

export default Contact;