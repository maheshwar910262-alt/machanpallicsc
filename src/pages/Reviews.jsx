
import React, { useState } from "react";
import "./Reviews.css";

const reviewSections = [
  {
    category: "KMR CSC",
    title: "KMR CSC – Machanpalli",
    description:
      "Machanpalli and nearby village people can share their experience about our online and digital services.",
    audience: "Village people • CSC customers",
    link: "https://www.google.com/maps/place/Common+service+centre+KMR/@16.7007887,76.7231797,9z/data=!4m12!1m2!2m1!1skmr+csc+ceneter+mahabubnagar!3m8!1s0x3bc9890882de1643:0x6ee69f64502eff8b!8m2!3d16.7007887!4d77.8767442!9m1!1b1!15sChtrbXIgY3NjIGNlbnRlciBtYWhhYnVibmFnYXKSAQ1pbnRlcm5ldF9jYWZl4AEA!16s%2Fg%2F11zy8_2cyn?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    button: "Write KMR CSC Review",
  },
  {
    category: "DATA ANALYTICS",
    title: "Data Analytics Training",
    description:
      "Students can share genuine feedback about Data Analytics classes, practical learning and their training experience at Vinay Tech.",
    audience: "Data Analytics students",
    link: "https://www.google.com/maps/place//data=!4m3!3m2!1s0x3bcb91c3254b74f9:0xd3ae510615e7adb5!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2",
    button: "Write Data Analytics Review",
  },
  {
    category: "SNOWFLAKE",
    title: "Snowflake Course",
    description:
      "Share your honest experience about Snowflake course content, learning support and training sessions.",
    audience: "Snowflake students",
    link: "https://g.page/r/CWTUtactAfFFEBM/review",
    button: "Write Snowflake Review",
  },
  {
    category: "FREE DEMO",
    title: "Free Demo Classes",
    description:
      "Attended a free demo class? Share your genuine feedback about the session and what you learned.",
    audience: "Demo class participants",
    link: "https://www.google.com/maps/place//data=!4m3!3m2!1s0x3bcb91c3254b74f9:0xd3ae510615e7adb5!12e1?source=g.page.m.ia._&laa=nmx-review-solicitation-ia2",
    button: "Write Demo Class Review",
  },
];

const shareOptions = [
  {
    label: "KMR CSC Review",
    link: reviewSections[0].link,
  },
  {
    label: "Data Analytics Review",
    link: reviewSections[1].link,
  },
  {
    label: "Snowflake Review",
    link: reviewSections[2].link,
  },
  {
    label: "Free Demo Class Review",
    link: reviewSections[3].link,
  },
];

function Reviews() {
  const [mobile, setMobile] = useState("");
  const [selectedReview, setSelectedReview] = useState("KMR CSC Review");
  const [customMessage, setCustomMessage] = useState(
    "Hello! Please share your genuine experience. Your feedback helps others make informed decisions."
  );

  const selectedLink =
    shareOptions.find((item) => item.label === selectedReview)?.link || "";

  const shareOnWhatsApp = (event) => {
    event.preventDefault();

    const number = mobile.replace(/\D/g, "");

    if (!/^[6-9]\d{9}$/.test(number)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (!customMessage.trim()) {
      alert("Please enter a message.");
      return;
    }

    const message = `${customMessage.trim()}\n\n${selectedReview}:\n${selectedLink}`;
    const whatsappUrl = `https://wa.me/91${number}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="reviews-page">
      <section className="reviews-hero">
        <div className="reviews-hero-content">
          <span className="reviews-eyebrow">YOUR FEEDBACK MATTERS</span>
          <h1>Reviews & Student Feedback</h1>
          <p>
            Your genuine experience helps students, customers and our community
            choose the right services and learning opportunities.
          </p>
          <a href="#review-list" className="reviews-hero-button">
            Explore Review Options
          </a>
        </div>
      </section>

      <section className="reviews-intro">
        <span className="reviews-section-label">SHARE YOUR EXPERIENCE</span>
        <h2>Choose the service or course</h2>
        <p>
          Select the category you have experienced and open its Google review
          page. Please write only an honest review based on your own experience.
        </p>
      </section>

      <section className="reviews-grid" id="review-list">
        {reviewSections.map((item, index) => (
          <article className="review-card" key={item.category}>
            <div className="review-card-top">
              <span className="review-number">0{index + 1}</span>
              <span className="review-category">{item.category}</span>
            </div>

            <h3>{item.title}</h3>
            <p className="review-description">{item.description}</p>
            <p className="review-audience">{item.audience}</p>

            <a
              className="google-review-button"
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.button} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </section>

      <section className="review-guidelines">
        <div className="guideline-icon">✓</div>
        <div>
          <h2>How to write a helpful review</h2>
          <ul>
            <li>Share your own genuine experience.</li>
            <li>Mention what service or course you used.</li>
            <li>Write clearly and respectfully.</li>
            <li>Do not share private or sensitive information.</li>
          </ul>
        </div>
      </section>

      <section className="mnb-tools-section">
        <span className="reviews-section-label">LEARN & EXPLORE</span>
        <h2>Digital Marketing & AI Tools</h2>
        <p className="mnb-intro">
          Explore these websites to discover online tools that may help with
          digital marketing, SEO and website-related tasks. Open a website and
          check the available tools and instructions.
        </p>

        <div className="mnb-tools-grid">
          <article className="mnb-tool-card">
            <div className="mnb-tool-icon">🌐</div>
            <h3>MNB Web Tools</h3>
            <p>
              Explore online web and digital marketing utilities. Check the
              available tools for your SEO and website work.
            </p>
            <a
              href="https://mnbwebtools.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit MNB Web Tools ↗
            </a>
          </article>

          <article className="mnb-tool-card">
            <div className="mnb-tool-icon">🧰</div>
            <h3>MNB Toolkit</h3>
            <p>
              Explore the toolkit and learn how its available online utilities
              can support your digital marketing tasks.
            </p>
            <a
              href="https://toolkit.mnbwebtools.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit MNB Toolkit ↗
            </a>
          </article>
        </div>
      </section>

      <section className="whatsapp-share-section">
        <div className="whatsapp-share-heading">
          <span className="reviews-section-label">SHARE THROUGH WHATSAPP</span>
          <h2>Share a review link</h2>
          <p>
            Enter the recipient's 10-digit Indian mobile number, select a
            review category and open WhatsApp with a ready-to-send message.
          </p>
        </div>

        <form className="whatsapp-share-form" onSubmit={shareOnWhatsApp}>
          <label htmlFor="review-mobile">Mobile number</label>
          <div className="mobile-input-wrap">
            <span>+91</span>
            <input
              id="review-mobile"
              type="tel"
              inputMode="numeric"
              maxLength="10"
              placeholder="Enter 10-digit mobile number"
              value={mobile}
              onChange={(event) =>
                setMobile(event.target.value.replace(/\D/g, "").slice(0, 10))
              }
              required
            />
          </div>

          <label htmlFor="review-category">Select review link</label>
          <select
            id="review-category"
            value={selectedReview}
            onChange={(event) => setSelectedReview(event.target.value)}
          >
            {shareOptions.map((item) => (
              <option key={item.label} value={item.label}>
                {item.label}
              </option>
            ))}
          </select>

          <label htmlFor="review-message">Message</label>
          <textarea
            id="review-message"
            rows="4"
            value={customMessage}
            onChange={(event) => setCustomMessage(event.target.value)}
          />

          <button type="submit" className="whatsapp-share-button">
            Share on WhatsApp ↗
          </button>

          <small>
            WhatsApp will open with the message. You must review it and press
            Send yourself. No message is sent automatically.
          </small>
        </form>
      </section>

      <section className="reviews-bottom-note">
        <h2>Thank you for your feedback!</h2>
        <p>
          Every genuine review helps us improve our services and helps others
          make better decisions.
        </p>
      </section>
    </main>
  );
}

export default Reviews;
