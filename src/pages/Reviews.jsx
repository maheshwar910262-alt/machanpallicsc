
import React, { useState } from "react";
import "./Reviews.css";

const VINAY_TECH_REVIEW_LINK =
  "https://www.google.com/maps/place//data=!4m3!3m2!1s0x3bcb91c3254b74f9:0xd3ae510615e7adb5!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2";

function Reviews() {
  const [mobile, setMobile] = useState("6301604797");

  const [customMessage, setCustomMessage] = useState(
    "Hello! Please share your genuine learning experience about Vinay Tech. Your valuable feedback helps other students."
  );

  const shareReview = () => {
    const number = mobile.replace(/\D/g, "");

    if (!/^[6-9]\d{9}$/.test(number)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!customMessage.trim()) {
      alert("Please type your message.");
      return;
    }

    const finalMessage =
      `${customMessage.trim()}\n\n⭐ Google Review Link:\n${VINAY_TECH_REVIEW_LINK}`;

    const whatsappURL =
      `https://wa.me/91${number}?text=${encodeURIComponent(finalMessage)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="reviews-page">
      <section className="review-card">

        <div className="review-icon">⭐</div>

        <h1>Vinay Tech Course Reviews</h1>

        <h2>Share Your Learning Experience</h2>

        <p>
          Invite students to share their genuine
          course feedback on Google.
        </p>

        <div className="whatsapp-share-section">

          <h3>Custom WhatsApp Message</h3>

          <label htmlFor="review-mobile">
            WhatsApp Mobile Number
          </label>

          <input
            id="review-mobile"
            type="tel"
            maxLength="10"
            value={mobile}
            placeholder="Enter mobile number"
            onChange={(e) =>
              setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
            }
          />

          <label htmlFor="custom-message">
            Type Your Own Message
          </label>

          <textarea
            id="custom-message"
            rows="7"
            value={customMessage}
            placeholder="Type your message here..."
            onChange={(e) => setCustomMessage(e.target.value)}
          />

          <p className="review-note">
            Google Review link will automatically be
            added after your message.
          </p>

          <button
            type="button"
            onClick={shareReview}
            className="share-review-btn"
          >
            Share Message + Review Link on WhatsApp
          </button>

        </div>

      </section>
    </main>
  );
}

export default Reviews;
