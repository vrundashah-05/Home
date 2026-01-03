import "./Home.css";

export default function Home() {
  return (
    <>
     
      <nav className="navbar">
        <div className="logo">NovaTech</div>
        <ul className="nav-links">
          <li><a href="#">Product</a></li>
          <li><a href="#">Solutions</a></li>
          <li><a href="#">Pricing</a></li>
          <li><a href="#" className="nav-btn">Sign In</a></li>
        </ul>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Build Smarter With AI</h1>
          <p>
            NovaTech helps you create intelligent, scalable and
            future-ready applications faster than ever.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn">Get Started</button>
            <button className="secondary-btn">Live Demo</button>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span></span>
          <h3>Lightning Fast</h3>
          <p>Optimized performance with modern technologies.</p>
        </div>

        <div className="feature-card">
          <span></span>
          <h3>Secure</h3>
          <p>Enterprise-grade security for your data.</p>
        </div>

        <div className="feature-card">
          <span></span>
          <h3>AI Powered</h3>
          <p>Smart automation to boost productivity.</p>
        </div>
      </section>

      <section className="cta">
        <h2>Ready to Transform Your Ideas?</h2>
        <button className="primary-btn">Start Free Trial</button>
      </section>


      <footer className="footer">
        © 2025 NovaTech • Innovating the Future
      </footer>
    </>
  );
}
