import React from "react";
import { Link } from "react-router-dom";

function Home() {

  return (

    <div className="page home-page">

      {/* Hero Section */}

      <section className="home-hero">

        <div className="hero-content">

          <span className="hero-badge">
            ✦ WELCOME TO NEXORA
          </span>

          <h1>
            Build Your Ideas.
            <br />
            <span>Explore New Possibilities.</span>
          </h1>

          <p>
            Discover a world of creativity, technology and innovation.
            We create experiences that inspire, connect and transform
            the digital world.
          </p>

          <div className="hero-buttons">

            <Link to="/about" className="primary-btn">
              Discover More →
            </Link>

            <Link to="/blog" className="secondary-btn">
              Explore Blogs
            </Link>

          </div>

          <div className="hero-stats">

            <div>
              <h2>100%</h2>
              <p>Creativity</p>
            </div>

            <div>
              <h2>24/7</h2>
              <p>Innovation</p>
            </div>

            <div>
              <h2>∞</h2>
              <p>Possibilities</p>
            </div>

          </div>

        </div>

        <div className="hero-visual">

          <div className="visual-circle">

            <div className="visual-inner">
              ✨
            </div>

          </div>

          <div className="floating-card card-one">
            🚀 Innovation
          </div>

          <div className="floating-card card-two">
            💡 Creativity
          </div>

          <div className="floating-card card-three">
            🌍 Technology
          </div>

        </div>

      </section>

      {/* Features Section */}

      <section className="features-section">

        <div className="section-heading">

          <span>WHAT WE OFFER</span>

          <h2>
            Explore Our <span>World</span>
          </h2>

          <p>
            Discover what makes our digital experience special.
          </p>

        </div>

        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">🚀</div>

            <h3>Innovation</h3>

            <p>
              Explore new ideas and modern technologies
              to create something extraordinary.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">💡</div>

            <h3>Creativity</h3>

            <p>
              Transform your imagination into reality
              with creative thinking and design.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">🌍</div>

            <h3>Community</h3>

            <p>
              Connect, learn and grow together
              in a world full of opportunities.
            </p>

          </div>

        </div>

      </section>

      {/* Call To Action */}

      <section className="cta-section">

        <h2>
          Ready to Explore Something New?
        </h2>

        <p>
          Start your journey with Nexora today.
        </p>

        <Link to="/blog" className="primary-btn">
          Explore Articles →
        </Link>

      </section>

    </div>

  );

}

export default Home;