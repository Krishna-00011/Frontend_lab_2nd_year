import React, { useState } from "react";
import "./App.css";

function App() {

  // State to store form input values
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  // State to store submitted data
  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };

  // Handle form submission
  const handleSubmit = (e) => {

    e.preventDefault();

    setSubmittedData({ ...formData });

    // Clear form after submission
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });

  };

  return (

    <div className="app-container">

      {/* Navbar */}

      <nav className="navbar">

        <div className="logo">
          Contact<span>.</span>
        </div>

        <div className="nav-label">
          LET'S CONNECT
        </div>

      </nav>

      {/* Main Section */}

      <main className="main-section">

        <div className="left-content">

          <span className="tag">
            ✦ GET IN TOUCH
          </span>

          <h1>
            Let's Start a <br />
            <span>Conversation.</span>
          </h1>

          <p>
            Have a question, an idea, or just want to say hello?
            Fill out the form and let's connect.
          </p>

          <div className="contact-info">

            <div className="contact-item">
              <div className="icon">✉</div>
              <div>
                <h4>Email Us</h4>
                <p>hello@example.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="icon">📍</div>
              <div>
                <h4>Our Location</h4>
                <p>India</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="icon">⚡</div>
              <div>
                <h4>Quick Response</h4>
                <p>We will get back to you soon.</p>
              </div>
            </div>

          </div>

        </div>

        {/* Contact Form */}

        <div className="form-card">

          <div className="form-heading">
            <h2>Send us a message</h2>
            <p>We would love to hear from you!</p>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="input-group">

              <label>Your Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-group">

              <label>Email Address</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-group">

              <label>Subject</label>

              <input
                type="text"
                name="subject"
                placeholder="Enter message subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />

            </div>

            <div className="input-group">

              <label>Your Message</label>

              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="4"
                value={formData.message}
                onChange={handleChange}
                required
              />

            </div>

            <button type="submit" className="submit-btn">
              Send Message <span>→</span>
            </button>

          </form>

        </div>

      </main>

      {/* Submitted Data */}

      {submittedData && (

        <section className="result-section">

          <div className="success-icon">✓</div>

          <h2>Message Submitted Successfully!</h2>

          <p className="result-subtitle">
            Here are the details you submitted:
          </p>

          <div className="result-card">

            <div>
              <strong>Name</strong>
              <p>{submittedData.name}</p>
            </div>

            <div>
              <strong>Email</strong>
              <p>{submittedData.email}</p>
            </div>

            <div>
              <strong>Subject</strong>
              <p>{submittedData.subject}</p>
            </div>

            <div>
              <strong>Message</strong>
              <p>{submittedData.message}</p>
            </div>

          </div>

        </section>

      )}

      <footer>
        <p>Made with ❤️ using React useState Hook</p>
        <p>© 2026 Contact Application</p>
      </footer>

    </div>

  );
}

export default App;