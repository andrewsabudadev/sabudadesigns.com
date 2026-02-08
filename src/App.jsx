import './App.css'

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav className="nav">
        <div className="nav-content">
          <a href="#home" className="nav-logo">Sabuda Designs</a>
          <ul className="nav-links">
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Creative Design, Beautiful Brands</h1>
          <p>Bringing your vision to life with stunning graphic design, brand identity, and social media magic.</p>
          <a href="#contact" className="hero-cta">Let's Work Together!</a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <h2 className="section-title">What I Do</h2>
        <p className="section-subtitle">From concept to creation, I help businesses shine with eye-catching designs.</p>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🎨</div>
            <h3>Graphic Design</h3>
            <p>Custom designs that capture your brand's personality and stand out from the crowd.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">✨</div>
            <h3>Brand Design</h3>
            <p>Complete brand identity packages including logos, color palettes, and style guides.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Social Media Management</h3>
            <p>Strategic social media planning and management to grow your online presence.</p>
          </div>

          <div className="service-card">
            <div className="service-icon">📸</div>
            <h3>Social Media Content</h3>
            <p>Engaging content creation that connects with your audience and drives results.</p>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio">
        <div className="portfolio-content">
          <h2 className="section-title">Recent Work</h2>
          <p className="section-subtitle" style={{ fontSize: '2rem', marginTop: '40px', marginBottom: '40px' }}>✨ Coming Soon! ✨</p>
          <p className="section-subtitle">Portfolio pieces are currently being curated. Check back soon to see some amazing projects!</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="about-content">
          <div className="about-image-container">
            <img src="/photo.jpg" alt="Corrine Sabuda" className="about-image-photo" />
          </div>

          <div className="about-text">
            <h2>Hi, I'm Corrine!</h2>
            <p>I'm a graphic designer passionate about creating beautiful, meaningful designs that help businesses tell their story and connect with their audience.</p>
            <p>With years of experience in brand design, social media, and creative strategy, I love collaborating with clients to bring their visions to life. Whether you're launching a new business or refreshing your brand, I'm here to help you make a lasting impression.</p>
            <p>When I'm not designing, you can find me exploring new creative trends, experimenting with different design styles, and staying inspired by the world around me.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Let's Create Together!</h2>
        <p>Ready to bring your project to life? I'd love to hear from you!</p>
        <a href="mailto:corrinesabuda@gmail.com" className="contact-button">Get In Touch</a>

        <div className="social-links">
          <a href="https://www.linkedin.com/in/corrine-s-869535360/" target="_blank" rel="noopener noreferrer" className="social-link">
            <span className="social-icon">💼</span>
            <span>LinkedIn</span>
          </a>
          <a href="https://instagram.com/sabudadesigns" target="_blank" rel="noopener noreferrer" className="social-link">
            <span className="social-icon">📷</span>
            <span>Instagram</span>
          </a>
          <a href="mailto:corrinesabuda@gmail.com" className="social-link">
            <span className="social-icon">✉️</span>
            <span>Email</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Sabuda Designs. All rights reserved.</p>
        <p>Designed with ❤️ by Corrine Sabuda</p>
        <p>Developed by <a href="https://andrewsabuda.com" target="_blank" rel="noopener noreferrer">Andrew Sabuda</a></p>
      </footer>
    </div>
  )
}

export default App
