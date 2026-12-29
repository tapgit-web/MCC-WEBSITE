import React from "react";
import { Link } from "react-router-dom";
import { FiMapPin, FiPhoneCall, FiMail } from "react-icons/fi";
import "./ContactPage.css";
import AnimatedSection from "../animation/AnimatedSection";
import backImg from "../images/back1.png";

function ContactSection() {
  return (
    <div className="cira-contact-page">
      {/* Page Hero */}
      <section className="cira-page-hero">
        <div className="cira-container cira-page-hero__inner">
          <span className="cira-eyebrow cira-eyebrow--dark">Get in Touch</span>
          <h1 className="cira-page-hero__title">
            Instrumentation, Control Valves &amp; <span>Automation Solutions</span>
          </h1>
          <p className="cira-page-hero__desc">
            Connect with our Ayanavaram Office or Old Washermanpet Workshop in Chennai for technical sizing, product catalogues, calibration scheduling, or AMC support.
          </p>
          <nav className="cira-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="cira-breadcrumb__sep" aria-hidden="true">/</span>
            <span aria-current="page">Contact Us</span>
          </nav>
        </div>
      </section>

      {/* Offices & Banner Visual */}
      <AnimatedSection>
        <section className="cira-contact-offices">
          <div className="cira-container">
            <div className="cira-office-banner">
              <img
                src={backImg}
                alt="Madras Control Components Industrial Engineering"
                className="cira-office-banner__img"
              />
              <div className="cira-office-banner__scrim" aria-hidden="true" />

              <div className="cira-offices-grid">
                <article className="cira-office-card">
                  <span className="cira-office-card__badge">Office Address</span>
                  <h2>Ayanavaram Office, Chennai</h2>
                  <p className="cira-office-card__addr">
                    <FiMapPin aria-hidden="true" />
                    <span>
                      Madras Control Components<br />
                      #7/3 Krishna Bhavanam, D.B. Shanmugam Street, Ayanavaram, Chennai – 600023
                    </span>
                  </p>
                  <div className="cira-office-card__links">
                    <a href="tel:+919087589685">
                      <FiPhoneCall aria-hidden="true" /> +91 90875 89685
                    </a>
                    <a href="tel:+918072007294">
                      <FiPhoneCall aria-hidden="true" /> +91 80720 07294
                    </a>
                    <a href="mailto:kpr@mcc-inst.in">
                      <FiMail aria-hidden="true" /> kpr@mcc-inst.in
                    </a>
                    <a href="mailto:sales@mcc-inst.in">
                      <FiMail aria-hidden="true" /> sales@mcc-inst.in
                    </a>
                  </div>
                </article>

                <article className="cira-office-card">
                  <span className="cira-office-card__badge cira-office-card__badge--blue">Workshop Address</span>
                  <h2>Old Washermanpet Workshop</h2>
                  <p className="cira-office-card__addr">
                    <FiMapPin aria-hidden="true" />
                    <span>
                      Madras Control Components<br />
                      #5/2 Ranga Pillai Garden Street, Old Washermanpet, Chennai – 600021
                    </span>
                  </p>
                  <div className="cira-office-card__links">
                    <a href="tel:+919841387998">
                      <FiPhoneCall aria-hidden="true" /> +91 98413 87998
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Map */}
      <AnimatedSection>
        <section className="cira-contact-main">
        <div className="cira-container cira-contact-grid">
          <div className="cira-map-panel">
            <div className="cira-map-card">
              <div className="cira-map-card__head">
                <h2>Office Location</h2>
                <span>Ayanavaram, Chennai – 600023</span>
              </div>
              <div className="cira-map-frame">
                <iframe
                  title="Madras Control Components Chennai Office Map"
                  src="https://maps.google.com/maps?q=D.B.+Shanmugam+Street,+Ayanavaram,+Chennai+600023&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      </AnimatedSection>
    </div>
  );
}

export default ContactSection;
