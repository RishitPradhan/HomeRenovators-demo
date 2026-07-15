import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col brand-col">
            <a href="/" className="footer-logo">
              <span className="logo-accent">NorthBuild</span> Renovations
            </a>
            <p className="footer-desc">
              Canada's trusted home renovation experts. Delivering premium quality, transparent pricing, and exceptional craftsmanship.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="Twitter">TW</a>
            </div>
          </div>

          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#projects">Featured Projects</a></li>
              <li><a href="#process">Our Process</a></li>
              <li><a href="#reviews">Testimonials</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Service Areas</h3>
            <ul>
              <li>Toronto, ON</li>
              <li>Mississauga, ON</li>
              <li>Oakville, ON</li>
              <li>Markham, ON</li>
              <li>Vaughan, ON</li>
            </ul>
          </div>

          <div className="footer-col contact-col">
            <h3>Contact Us</h3>
            <div className="contact-item">
              <Phone size={18} color="#F28C28" />
              <span>1-800-RENOVATE</span>
            </div>
            <div className="contact-item">
              <Mail size={18} color="#F28C28" />
              <span>info@northbuild.ca</span>
            </div>
            <div className="contact-item">
              <MapPin size={18} color="#F28C28" />
              <span>123 Renovation Ave, Toronto, ON</span>
            </div>
            <div className="business-hours mt-md">
              <strong>Business Hours:</strong><br />
              Mon-Fri: 8am - 6pm<br />
              Sat: 9am - 2pm
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} NorthBuild Renovations. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
