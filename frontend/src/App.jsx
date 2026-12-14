
import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/login'
import CustomerDashboard from './pages/customerdashboard'
import ProviderDashboard from './pages/providerdashboard'
import Services from './pages/services'
import MyBookings from './pages/mybookings'
import ProviderBookings from './pages/providerbookings'
import ProviderServices from './pages/providerservices'
import Reviews from './pages/reviews'
import ProviderProfile from './pages/providerprofile'
import './App.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        ServeEase<span>.</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-content ${menuOpen ? 'nav-open' : ''}`}>
        <div className="nav-links">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/services" onClick={closeMenu}>Services</Link>
          <a href="/#about" onClick={closeMenu}>About Us</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn" onClick={closeMenu}>
            Login
          </Link>
          <Link to="/register" className="register-btn" onClick={closeMenu}>
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  )
}

function Home() {
  const serviceCategories = [
    {
      name: 'Plumbing',
      image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=700',
      description: 'Repairs, installations and plumbing maintenance.'
    },
    {
      name: 'Electrical',
      image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700',
      description: 'Electrical installations and repair services.'
    },
    {
      name: 'Cleaning',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700',
      description: 'Professional home and office cleaning.'
    },
    {
      name: 'Painting',
      image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700',
      description: 'Refresh your spaces with professional painting.'
    },
    {
      name: 'Carpentry',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700',
      description: 'Furniture, woodwork and carpentry repairs.'
    },
    {
      name: 'Appliance Repair',
      image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=700',
      description: 'Appliance maintenance and repair assistance.'
    }
  ]

  return (
    <div className="app">

      {/* HERO */}
      <section className="hero redesigned-hero">
        <div className="hero-content">
          <p className="tagline">YOUR TRUSTED LOCAL SERVICE PLATFORM</p>

          <h1>
            Find the Right Professionals
            <span> for Every Task.</span>
          </h1>

          <p className="hero-description">
            Need a plumber, electrician, cleaner or other professional?
            ServeEase makes it easy to discover local service providers,
            book appointments and manage your services conveniently.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="register-btn">
              Explore Services →
            </Link>

            <Link to="/register" className="hero-secondary-btn">
              Join ServeEase
            </Link>
          </div>

          <div className="hero-stats">
            <div>
              <h3>Easy</h3>
              <p>Online Booking</p>
            </div>
            <div>
              <h3>Local</h3>
              <p>Service Providers</p>
            </div>
            <div>
              <h3>Reliable</h3>
              <p>Booking Management</p>
            </div>
          </div>
        </div>

        <div className="hero-photo">
          <img
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200"
            alt="Professional electrician working"
          />
          <div className="hero-photo-caption">
            <span>✓</span>
            Find professionals you can rely on.
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services redesigned-services" id="services">
        <p className="tagline">WHAT WE OFFER</p>
        <h2>Explore Our Services</h2>

        <p className="section-description">
          From home repairs to everyday tasks, find skilled professionals
          who can help you get the job done.
        </p>

        <div className="service-grid redesigned-service-grid">
          {serviceCategories.map((service) => (
            <Link
              to="/services"
              className="service-card redesigned-service-card"
              key={service.name}
            >
              <div className="service-image">
                <img src={service.image} alt={service.name} loading="lazy" />
              </div>

              <div className="service-card-content">
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <span>Explore services →</span>
              </div>
            </Link>
          ))}
        </div>

        <Link to="/services" className="register-btn">
          View All Services →
        </Link>
      </section>

      {/* HOW IT WORKS */}
      <section className="how-it-works redesigned-how">
        <p className="tagline">SIMPLE AND CONVENIENT</p>
        <h2>How ServeEase Works</h2>

        <p className="section-description">
          Getting the help you need is just a few steps away.
        </p>

        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <span>🔍</span>
            <h3>Find a Service</h3>
            <p>Browse available services and discover professionals within your area.</p>
          </div>

          <div className="step-card">
            <div className="step-number">02</div>
            <span>📅</span>
            <h3>Make a Booking</h3>
            <p>Choose a service, select a convenient date and provide your details.</p>
          </div>

          <div className="step-card">
            <div className="step-number">03</div>
            <span>⭐</span>
            <h3>Get Your Service</h3>
            <p>Track your booking, receive updates and leave a review after completion.</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about redesigned-about" id="about">
        <div className="about-photo">
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Beautiful and comfortable home interior"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <p className="tagline">ABOUT SERVEEASE</p>
          <h2>Making Local Service Booking Easier.</h2>

          <p>
            ServeEase is a web-based platform designed to connect customers
            with local service providers. It simplifies finding professionals,
            requesting services, scheduling appointments and managing bookings.
          </p>

          <p>
            Whether you need a service or want to grow your service business,
            ServeEase provides a convenient platform to connect and get things done.
          </p>

          <Link to="/register" className="register-btn">
            Get Started Today →
          </Link>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="home-cta redesigned-cta">
        <div>
          <p className="tagline">LET'S GET STARTED</p>
          <h2>Ready to Get Started?</h2>
          <p>Find the right professional or join ServeEase as a service provider.</p>
        </div>

        <Link to="/register" className="cta-button">
          Create Your Account →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>ServeEase<span>.</span></h2>
            <p>Making local services easier, one booking at a time.</p>
          </div>

          <div className="footer-links">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <a href="/#about">About Us</a>
          </div>

          <div className="footer-links">
            <h3>Get Started</h3>
            <Link to="/login">Login</Link>
            <Link to="/register">Create Account</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ServeEase. All rights reserved.</p>
          <p>Connecting people with local professionals.</p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/customer-dashboard" element={<CustomerDashboard />} />
        <Route path="/provider-dashboard" element={<ProviderDashboard />} />
        <Route path="/services" element={<Services />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/provider-bookings" element={<ProviderBookings />} />
        <Route path="/provider-services" element={<ProviderServices />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/provider-profile" element={<ProviderProfile />} />
      </Routes>
    </>
  )
}

export default App
