import React from "react";

function About() {

  return (

    <div className="page about-page">

      {/* About Hero */}

      <section className="about-hero">

        <span className="hero-badge">
          ✦ DISCOVER OUR STORY
        </span>

        <h1>
          About <span>Nexora.</span>
        </h1>

        <p>
          We believe that technology and creativity
          can change the world.
        </p>

      </section>

      {/* About Content */}

      <section className="about-content">

        <div className="about-visual">

          <div className="about-circle">
            ✨
          </div>

          <div className="about-decoration decoration-one">
            💡
          </div>

          <div className="about-decoration decoration-two">
            🚀
          </div>

        </div>

        <div className="about-text">

          <span className="small-heading">
            OUR STORY
          </span>

          <h2>
            Creating Something
            <span> Meaningful.</span>
          </h2>

          <p>
            Nexora is a creative digital platform focused
            on exploring innovative ideas, modern
            technologies and meaningful experiences.
          </p>

          <p>
            Our mission is to inspire people to learn,
            create and discover new possibilities through
            technology and creativity.
          </p>

          <div className="about-points">

            <div>
              <span>✓</span>
              Creative Thinking
            </div>

            <div>
              <span>✓</span>
              Modern Technology
            </div>

            <div>
              <span>✓</span>
              Continuous Learning
            </div>

            <div>
              <span>✓</span>
              Better Experiences
            </div>

          </div>

        </div>

      </section>

      {/* Mission Section */}

      <section className="mission-section">

        <div className="mission-card">

          <div className="mission-icon">
            🎯
          </div>

          <h2>Our Mission</h2>

          <p>
            To inspire creativity, encourage learning
            and make technology accessible through
            innovative digital experiences.
          </p>

        </div>

        <div className="mission-card">

          <div className="mission-icon">
            🔭
          </div>

          <h2>Our Vision</h2>

          <p>
            To build a future where ideas become
            reality and innovation creates meaningful
            opportunities for everyone.
          </p>

        </div>

      </section>

      {/* Stats */}

      <section className="about-stats">

        <div>
          <h2>100%</h2>
          <p>Passion</p>
        </div>

        <div>
          <h2>24/7</h2>
          <p>Learning</p>
        </div>

        <div>
          <h2>∞</h2>
          <p>Ideas</p>
        </div>

      </section>

    </div>

  );

}

export default About;