import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <h1>About MusicHub</h1>

      <div className="about-content">
        <section className="about-section">
          <h2>Our Story</h2>
          <p>
            MusicHub was founded in 2020 with a simple mission: to make quality
            musical instruments accessible to everyone. Whether you're a
            beginner picking up your first guitar or a professional musician
            looking for premium equipment, we have something for you.
          </p>
        </section>

        <section className="about-section">
          <h2>What We Offer</h2>
          <ul>
            <li>Wide range of musical instruments</li>
            <li>Expert advice and customer support</li>
            <li>Competitive prices</li>
            <li>Fast and secure delivery</li>
            <li>Quality guarantee on all products</li>
          </ul>
        </section>

        <section className="about-section">
          <h2>How to Use MusicHub</h2>
          <ol>
            <li>
              <strong>Browse Products:</strong> Explore our catalog of
              instruments
            </li>
            <li>
              <strong>Create Account:</strong> Sign up to save your favorites
            </li>
            <li>
              <strong>Add to Favorites:</strong> Mark products you're interested
              in
            </li>
            <li>
              <strong>Contact Us:</strong> Reach out for any questions or
              support
            </li>
          </ol>
        </section>

        <section className="about-section">
          <h2>Contact Information</h2>
          <p>Email: info@musichub.com</p>
          <p>Phone: +972 (054) 786-96-53</p>
          <p>Address: Abarbanel 4 Rishon le zion Israel</p>
        </section>
      </div>
    </div>
  );
}

export default About;
