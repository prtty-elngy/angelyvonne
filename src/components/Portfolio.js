import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import {
  faGithub,
  faFacebook,
  faLinkedin,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import mainImage from "../assets/war.jpg";

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    AOS.init({ offset: 0 });
  }, []);

  const navLinks = ["Home", "About", "Skills", "Services", "Contact"];

  const handleScroll = (id) => {
    const section = document.getElementById(id.toLowerCase());
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setMenuOpen(false);
    }
  };

  return (
    <div className="portfolio">
      <nav>
        <div className="nav-container">
          <div
            className="logo"
            data-aos="zoom-in"
            data-aos-duration="1000"
          >
            <span>Angel Yvonne Pepito</span>
          </div>

          <div className="links">
            {navLinks.map((link, i) => (
              <div
                key={link}
                className="link"
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={100 * (i + 1)}
              >
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    handleScroll(link);
                  }}
                >
                  {link}
                </a>
              </div>
            ))}
          </div>

          <FontAwesomeIcon
            icon={faBars}
            className="hamburg"
            onClick={() => setMenuOpen(true)}
          />
        </div>

        <div
          className="dropdown"
          style={{
            transform: menuOpen ? "translateY(0px)" : "translateY(-500px)",
          }}
        >
          <div className="links">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleScroll(link);
                }}
              >
                {link}
              </a>
            ))}
            <FontAwesomeIcon
              icon={faXmark}
              className="cancel"
              onClick={() => setMenuOpen(false)}
            />
          </div>
        </div>
      </nav>

      <section id="home">
        <div className="main-container">
          <div
            className="image"
            data-aos="zoom-in-right"
            data-aos-duration="2500"
          >
            <img src={mainImage} alt="Angel Yvonne Pepito" />
          </div>

          <div className="content">
            <h1 data-aos="fade-left" data-aos-duration="1000">
              Hey I'm <span>Angel Yvonne Pepito</span>
            </h1>
            <div className="typewriter">
              I'm a <span></span>
            </div>
            <p>
              Creative developer with passion for web design, animation, and clean code.
            </p>

            <div className="social-links">
              <a href="#"><FontAwesomeIcon icon={faGithub} /></a>
              <a href="#"><FontAwesomeIcon icon={faFacebook} /></a>
              <a href="#"><FontAwesomeIcon icon={faLinkedin} /></a>
              <a href="#"><FontAwesomeIcon icon={faXTwitter} /></a>
            </div>

            <div className="btn">
              <button>Download CV</button>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="section-container">
          <h2>About Me</h2>
          <p>
            I'm Angel Yvonne Pepito from Jugan, Consolacion, Cebu. I’m currently studying
            at CTU Danao Campus, and I’m deeply passionate about learning and improving
            my skills to become a great developer.
          </p>
        </div>
      </section>

      <section id="skills" className="skills-section">
        <div className="section-container">
          <h2>Skills</h2>
          <ul>
            {["HTML", "CSS", "JavaScript", "React", "Laravel"].map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="services" className="services-section">
        <div className="section-container">
          <h2>Services</h2>
          <div className="services-list">
            {["Web Design", "UI/UX Design", "Web Development"].map((service) => (
              <div key={service} className="service-card">
                <h3>{service}</h3>
                <p>
                  High-quality {service.toLowerCase()} to help bring your ideas to life.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-container">
          <h2>Contact Me</h2>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Portfolio;
