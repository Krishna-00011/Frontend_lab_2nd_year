import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Blog from "./pages/Blog.jsx";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="website">

        {/* Navigation Bar */}
        <header className="navbar">

          <div className="logo">
            NEXORA<span>.</span>
          </div>

          <nav>
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/blog">Blog</NavLink>
          </nav>

          <div className="nav-label">
            DIGITAL EXPERIENCE
          </div>

        </header>

        {/* Page Routing */}
        <main>
          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/about" element={<About />} />

            <Route path="/blog" element={<Blog />} />

            <Route
              path="*"
              element={
                <div className="page">
                  <h1>404 - Page Not Found</h1>
                  <Link to="/">Go to Home</Link>
                </div>
              }
            />

          </Routes>
        </main>

        {/* Footer */}
        <footer>
          <p>© 2026 NEXORA. All Rights Reserved.</p>
          <p>Designed with creativity and React.</p>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;