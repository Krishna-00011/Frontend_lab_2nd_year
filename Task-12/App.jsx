import React from "react";
import "./App.css";

// Hello World Component
function HelloWorld() {
  return (
    <div className="hero-card">
      <div className="badge">✦ WELCOME TO REACT</div>

      <h1>
        Hello, <span>World!</span>
      </h1>

      <p>
        Welcome to the amazing world of React.
        Build interactive and dynamic web applications.
      </p>

      <button className="primary-btn">
        Explore React →
      </button>
    </div>
  );
}

// Dynamic Expressions Component
function DynamicExpressions() {
  const name = "Krishna";
  const course = "React Development";
  const year = 2026;

  const a = 25;
  const b = 15;

  return (
    <div className="info-card">
      <h2>Dynamic Expressions</h2>

      <div className="info-item">
        <span>👋 Student Name</span>
        <strong>{name}</strong>
      </div>

      <div className="info-item">
        <span>📚 Learning</span>
        <strong>{course}</strong>
      </div>

      <div className="info-item">
        <span>📅 Year</span>
        <strong>{year}</strong>
      </div>

      <div className="calculation">
        <p>JavaScript Expression</p>
        <h2>{a} + {b} = {a + b}</h2>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  return (
    <div className="app">

      <nav className="navbar">
        <div className="logo">React<span>.</span></div>
        <div className="nav-text">JSX FUNDAMENTALS</div>
      </nav>

      <main>
        <section className="hero-section">
          <p className="section-label">REACT DEVELOPMENT</p>

          <h1>
            Learn Once. <span>Build Anything.</span>
          </h1>

          <p className="subtitle">
            Understanding components, JSX and dynamic expressions.
          </p>
        </section>

        <div className="content-grid">
          <HelloWorld />
          <DynamicExpressions />
        </div>

        <section className="concept-section">
          <h2>React Fundamentals</h2>

          <div className="concept-grid">

            <div className="concept-card">
              <div className="concept-icon">⚛</div>
              <h3>Components</h3>
              <p>
                Independent and reusable building blocks
                of React applications.
              </p>
            </div>

            <div className="concept-card">
              <div className="concept-icon">{"{ }"}</div>
              <h3>JSX Syntax</h3>
              <p>
                Write HTML-like syntax directly inside
                JavaScript.
              </p>
            </div>

            <div className="concept-card">
              <div className="concept-icon">⚡</div>
              <h3>Expressions</h3>
              <p>
                Display variables, calculations and
                dynamic values using curly braces.
              </p>
            </div>

          </div>
        </section>

      </main>

      <footer>
        <p>Made with ❤️ using React & JSX</p>
        <p>© 2026 React Learning Project</p>
      </footer>

    </div>
  );
}

export default App;