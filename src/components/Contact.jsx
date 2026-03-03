import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [phone_no, setPhone_no] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name,
      phone_no,
      email,
      message,
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        alert("Contact saved successfully!");
      } else {
        alert("Error submitting form");
        console.log(data);
      }

      // Clear form
      setName("");
      setPhone_no("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <section className="contact-section">

      {/* MAP BACKGROUND */}
      <div className="map-wrapper">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14968.375318007103!2d85.824272!3d20.296383!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d2d5170aa5%3A0xfc580e2b68b33fa8!2sBhubaneswar%2C%20Odisha%2C%20India!5e0!3m2!1sen!2sus!4v1772379283073!5m2!1sen!2sus"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Bhubaneswar Map"
        ></iframe>
      </div>

      {/* CONTACT CARD */}
      <div className="contact-card">

        <div className="contact-top">

          <div className="contact-left">
            <h4>Email</h4>
            <p>
              <a href="mailto:vanguardtelematics@gmail.com">
                 vanguardtelematics@gmail.com
              </a>
            </p>

            <h4>Contact Info</h4>
            <p>
              <a href="tel:+919691898096">
                +91-9691898096
              </a> - VanGuard Telematics Pvt. Ltd.
            </p>
          </div>

          <div className="contact-right">
            <h4>Address</h4>
            <p>Bhubaneswar, Odisha, India</p>

            <h4>Working Hours</h4>
            <p>Mon - Fri : 08:00 AM - 07:00 PM</p>
          </div>

        </div>

        <form className="contact-form"  onSubmit={handleSubmit}>

          <div className="form-row">
            <input type="text" placeholder="Your Name" value={name}
              onChange={(e) => setName(e.target.value)}  required />
            <input type="tel" placeholder="Phone Number" value={phone_no}
              onChange={(e) => setPhone_no(e.target.value)} required />
          </div>

          <input type="email" placeholder="Email Address" value={email}
            onChange={(e) => setEmail(e.target.value)} required />

          <textarea placeholder="Your Message" rows="4" value={message}
            onChange={(e) => setMessage(e.target.value)} required></textarea>

          <button type="submit">Send Message</button>

        </form>

      </div>

    </section>
  );
};

export default Contact;