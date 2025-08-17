import React from "react";
import "../App.css";

 function ContactForm() {
  return (
    <div className="contact-container">
      <h2 className="contact-title">
        <span className="highlight">My</span> Contact
      </h2>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <input type="tel" placeholder="Your Phone" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit" className="send-btn">Send Now</button>
      </form>
    </div>
  );
}
export default ContactForm