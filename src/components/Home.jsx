import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Home.css";

const Home = () => {
  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="#">
            Task<span className="text-warning">Manager</span>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#features">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">
                  Contact
                </a>
              </li>
            </ul>
            <button
              onClick={() => (window.location.href = "/login")}
              className="btn btn-warning ms-3 px-4 fw-semibold"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section text-center text-light d-flex align-items-center">
        <div className="container">
          <h1 className="display-4 fw-bold mb-3">Organize Your Day Like a Pro</h1>
          <p className="lead mb-4">
            Manage your tasks efficiently, stay productive, and never miss a deadline.
          </p>
          <button className="btn btn-warning btn-lg px-5">Get Started</button>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">Why Choose TaskManager?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card feature-card shadow-sm border-0">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  className="card-img-top mx-auto mt-3"
                  alt="Feature 1"
                  style={{ width: "80px" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">Smart Task Tracking</h5>
                  <p className="card-text">
                    Stay ahead with reminders and auto-sorting by priority.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card shadow-sm border-0">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2329/2329087.png"
                  className="card-img-top mx-auto mt-3"
                  alt="Feature 2"
                  style={{ width: "80px" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">Collaborate Easily</h5>
                  <p className="card-text">
                    Share your task lists and boost teamwork effortlessly.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card shadow-sm border-0">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3209/3209886.png"
                  className="card-img-top mx-auto mt-3"
                  alt="Feature 3"
                  style={{ width: "80px" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">Beautiful Dashboard</h5>
                  <p className="card-text">
                    Manage tasks with an elegant, responsive dashboard UI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 text-center text-light bg-dark">
        <div className="container">
          <h2 className="fw-bold mb-3">About Us</h2>
          <p className="lead mx-auto" style={{ maxWidth: "700px" }}>
            TaskManager is your personal productivity assistant — designed for
            students, professionals, and teams who want to get more done with less stress.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 text-center bg-light">
        <div className="container">
          <h2 className="fw-bold mb-4">Contact Us</h2>
          <p className="lead mb-4">
            Have feedback or suggestions? We'd love to hear from you!
          </p>
          <button className="btn btn-dark px-4">Send Message</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-light py-3 bg-dark">
        <p className="mb-0">
          © 2025 TaskManager | Built with ❤️ by Vinay
        </p>
      </footer>
    </div>
  );
};

export default Home;
