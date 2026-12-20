
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDemoClasses } from "../services/api";
import "./Courses.css";

const POWER_BI_PAGE =
  "https://vinaytechhouse.com/power-bi-training-in-hyderabad/";

const REGISTER_PAGE =
  "https://vinaytechhouse.com/contact-us/";

export default function PowerBIDetails() {
  const [demos, setDemos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDemo, setSelectedDemo] = useState(null);

  useEffect(() => {
    let active = true;

    async function loadDemos() {
      try {
        setLoading(true);
        setError("");

        const data = await getDemoClasses();

        if (active) {
          const list = Array.isArray(data) ? data : [];

          const filtered = list.filter((demo) => {
            const text = `
              ${demo.course_name || ""}
              ${demo.title || ""}
              ${demo.description || ""}
            `.toLowerCase();

            return (
              text.includes("power bi") ||
              text.includes("powerbi") ||
              text.includes("data analytics") ||
              text.includes("analytics") ||
              text.includes("generative ai") ||
              text.includes("gen ai") ||
              text.includes("excel") ||
              text.includes("sql") ||
              String(demo.category || "").toLowerCase() === "it"
            );
          });

          setDemos(filtered);
        }
      } catch (err) {
        console.error("Power BI demo error:", err);

        if (active) {
          setError(
            "Demo classes are temporarily unavailable."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadDemos();

    return () => {
      active = false;
    };
  }, []);

  const register = () => {
    window.open(
      REGISTER_PAGE,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const formatDate = (value) => {
    if (!value) return "To be announced";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "To be announced";
    }

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };

  const formatTime = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "";
    }

    return (
      date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }) + " IST"
    );
  };

  return (
    <main className="course-details">
      <div className="course-details-container">

        <Link to="/courses" className="back-courses">
          ← Back to Courses
        </Link>

        {/* HERO SECTION */}

        <section className="analytics-hero">
          <div className="analytics-hero-content">

            <span className="analytics-eyebrow">
              PROFESSIONAL POWER BI TRAINING
            </span>

            <h1>
              Power BI Training – Basics to Advanced
            </h1>

            <p className="analytics-hero-description">
              Learn how to connect data, clean information,
              create data models and build interactive dashboards.
              Understand how businesses use reports to make
              better decisions.
            </p>

            <div className="analytics-highlights">
              <span>Online & Offline Training</span>
              <span>Mahabubnagar & Hyderabad</span>
              <span>Practical Projects</span>
            </div>

            <div className="analytics-hero-actions">
              <button
                onClick={register}
                className="analytics-primary-btn"
              >
                Register Now
              </button>

              <a
                href="#powerbi-demos"
                className="analytics-secondary-btn"
              >
                Explore Free Demo
              </a>
            </div>
          </div>

          <a
            href={POWER_BI_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="analytics-hero-image-link"
            aria-label="View official Vinay Tech Power BI course"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85"
              alt="Business intelligence dashboard"
              className="analytics-hero-image"
            />

            <span>
              View Full Power BI Course Details ↗
            </span>
          </a>
        </section>

        {/* MAIN CONTENT AND DEMO SIDEBAR */}

        <div className="analytics-main-layout">

          <div className="analytics-main-content">

            {/* INTRODUCTION */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                INTRODUCTION
              </span>

              <h2>What is Power BI?</h2>

              <p>
                Power BI is Microsoft's Business Intelligence
                and data visualization tool. It helps you connect
                to different data sources, transform raw data
                and create interactive reports and dashboards.
              </p>

              <div className="analytics-example">
                <strong>Simple example</strong>

                <p>
                  A company has sales data in Excel files.
                  Using Power BI, you can connect the files,
                  prepare the data and create a dashboard
                  showing monthly sales, top products and
                  regional performance. Managers can use
                  these reports to understand business
                  performance.
                </p>
              </div>
            </section>

            {/* WHY POWER BI */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                WHY POWER BI?
              </span>

              <h2>Why Should You Learn Power BI?</h2>

              <div className="analytics-benefit-grid">
                {[
                  [
                    "Interactive Dashboards",
                    "Convert business data into visual reports."
                  ],
                  [
                    "Multiple Data Sources",
                    "Connect Excel, SQL databases and other sources."
                  ],
                  [
                    "Business Insights",
                    "Understand sales, finance and customer performance."
                  ],
                  [
                    "Data Sharing",
                    "Publish and share reports with teams using Power BI Service."
                  ],
                ].map(([title, description]) => (
                  <article
                    className="analytics-benefit-card"
                    key={title}
                  >
                    <span className="analytics-check">✓</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* TOOLS */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                TOOLS & TECHNOLOGY
              </span>

              <h2>What Will You Learn?</h2>

              <p>
                Learn the important Power BI tools and concepts
                through guided practice.
              </p>

              <div className="analytics-tools-grid">
                {[
                  [
                    "Power BI Desktop",
                    "Create reports and work with data."
                  ],
                  [
                    "Power Query",
                    "Clean, transform and prepare raw data."
                  ],
                  [
                    "DAX",
                    "Create measures and calculations for reports."
                  ],
                  [
                    "Data Modelling",
                    "Create relationships between tables."
                  ],
                  [
                    "Visualizations",
                    "Build charts, tables, cards and slicers."
                  ],
                  [
                    "Power BI Service",
                    "Publish, share and manage reports online."
                  ],
                  [
                    "Power BI Mobile",
                    "View reports on mobile devices."
                  ],
                  [
                    "SQL & Excel Integration",
                    "Connect reports with common data sources."
                  ],
                ].map(([title, description], index) => (
                  <article
                    className="analytics-tool-card"
                    key={title}
                  >
                    <span className="analytics-tool-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* CAREER OPTIONS */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                CAREER OPTIONS
              </span>

              <h2>What Jobs Can You Explore?</h2>

              <p>
                Power BI skills can support careers in reporting,
                analytics and business intelligence. Job
                opportunities depend on your overall skills,
                projects and experience.
              </p>

              <div className="analytics-jobs">
                {[
                  "Power BI Developer",
                  "Data Analyst",
                  "Business Intelligence Analyst",
                  "Reporting Analyst",
                  "MIS Executive",
                  "BI Consultant",
                ].map((job) => (
                  <span key={job}>✓ {job}</span>
                ))}
              </div>
            </section>

            {/* PROJECTS */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                PRACTICAL TRAINING
              </span>

              <h2>Work on Real-Time Projects</h2>

              <p>
                Practise dashboard creation, data preparation
                and business reporting using sample business
                scenarios and datasets.
              </p>

              <div className="analytics-project-list">
                {[
                  [
                    "Sales Dashboard",
                    "Track revenue, products and monthly sales."
                  ],
                  [
                    "HR Analytics Dashboard",
                    "Explore employee and workforce data."
                  ],
                  [
                    "Finance Dashboard",
                    "Understand expenses and financial reports."
                  ],
                  [
                    "Customer Analysis",
                    "Study customer trends and buying patterns."
                  ],
                ].map(([title, description]) => (
                  <article
                    className="analytics-project-card"
                    key={title}
                  >
                    <span>PROJECT</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* TRAINING MODE */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                TRAINING OPTIONS
              </span>

              <h2>Choose Your Training Mode</h2>

              <div className="analytics-mode-grid">
                <article>
                  <h3>Online Training</h3>

                  <p>
                    Learn through online sessions, class
                    recordings and guided practical exercises.
                  </p>
                </article>

                <article>
                  <h3>Offline Training</h3>

                  <p>
                    Attend classroom sessions and learn through
                    trainer guidance and practical exercises.
                  </p>
                </article>
              </div>

              <p className="analytics-location-note">
                Training locations:{" "}
                <strong>Mahabubnagar & Hyderabad</strong>
              </p>
            </section>

            {/* FINAL CTA */}

            <section className="analytics-cta">
              <span>BUILD YOUR BI SKILLS</span>

              <h2>Start Learning Power BI</h2>

              <p>
                Contact Vinay Tech to know the current batch
                details, curriculum, fees and registration process.
              </p>

              <button
                onClick={register}
                className="analytics-primary-btn"
              >
                Register for Power BI
              </button>
            </section>

          </div>

          {/* DEMO SIDEBAR */}

          <aside
            className="analytics-demo-sidebar"
            id="powerbi-demos"
          >
            <div className="analytics-demo-heading">
              <span>FREE LEARNING OPPORTUNITY</span>

              <h2>Upcoming Demo Classes</h2>

              <p>
                Explore available IT demo sessions and understand
                the training approach before registering.
              </p>
            </div>

            {loading ? (
              <p className="analytics-demo-message">
                Loading demo classes...
              </p>
            ) : error ? (
              <p className="analytics-demo-message">
                {error}
              </p>
            ) : demos.length === 0 ? (
              <div className="analytics-demo-empty">
                <h3>No Upcoming Demo Classes</h3>

                <p>
                  New demo sessions will be announced soon.
                </p>

                <button
                  onClick={register}
                  className="analytics-demo-register"
                >
                  Enquire Now
                </button>
              </div>
            ) : (
              <div className="analytics-demo-list">
                {demos.map((demo) => (
                  <article
                    className="analytics-demo-card"
                    key={demo.id}
                  >
                    {demo.banner && (
                      <img
                        src={demo.banner}
                        alt={demo.title || "Demo class"}
                        loading="lazy"
                      />
                    )}

                    <div className="analytics-demo-card-body">
                      <span className="analytics-demo-tag">
                        FREE DEMO
                      </span>

                      <h3>
                        {demo.course_name || "IT Course"}
                      </h3>

                      <h4>{demo.title}</h4>

                      <p>
                        <strong>Date:</strong>{" "}
                        {formatDate(demo.scheduled_at)}
                      </p>

                      <p>
                        <strong>Time:</strong>{" "}
                        {formatTime(demo.scheduled_at)}
                      </p>

                      <button
                        className="analytics-demo-details-btn"
                        onClick={() => setSelectedDemo(demo)}
                      >
                        View Demo Details
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="analytics-demo-bottom">
              <strong>Interested in a free demo?</strong>

              <p>
                Contact Vinay Tech for registration information.
              </p>

              <button
                onClick={register}
                className="analytics-demo-register"
              >
                Register for Demo
              </button>
            </div>
          </aside>

        </div>

        {/* DEMO DETAILS POPUP */}

        {selectedDemo && (
          <div
            className="analytics-modal-overlay"
            onClick={() => setSelectedDemo(null)}
            role="presentation"
          >
            <section
              className="analytics-demo-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="powerbi-demo-title"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                className="analytics-modal-close"
                onClick={() => setSelectedDemo(null)}
                aria-label="Close demo details"
              >
                ×
              </button>

              <span className="analytics-demo-tag">
                FREE DEMO CLASS
              </span>

              <h2 id="powerbi-demo-title">
                {selectedDemo.title}
              </h2>

              <h3>{selectedDemo.course_name}</h3>

              {selectedDemo.banner && (
                <img
                  src={selectedDemo.banner}
                  alt={selectedDemo.title || "Demo class"}
                  className="analytics-modal-image"
                />
              )}

              {selectedDemo.description && (
                <p>{selectedDemo.description}</p>
              )}

              {selectedDemo.trainer_name && (
                <p>
                  <strong>Trainer:</strong>{" "}
                  {selectedDemo.trainer_name}
                </p>
              )}

              <p>
                <strong>Date:</strong>{" "}
                {formatDate(selectedDemo.scheduled_at)}
              </p>

              <p>
                <strong>Time:</strong>{" "}
                {formatTime(selectedDemo.scheduled_at)}
              </p>

              {selectedDemo.duration_minutes && (
                <p>
                  <strong>Duration:</strong>{" "}
                  {selectedDemo.duration_minutes} minutes
                </p>
              )}

              <div className="analytics-modal-actions">
                {selectedDemo.zoom_url ? (
                  <a
                    href={selectedDemo.zoom_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="analytics-primary-btn"
                  >
                    Join Live Class
                  </a>
                ) : (
                  <button
                    onClick={register}
                    className="analytics-primary-btn"
                  >
                    Enquire About This Demo
                  </button>
                )}

                <button
                  className="analytics-modal-cancel"
                  onClick={() => setSelectedDemo(null)}
                >
                  Close
                </button>
              </div>
            </section>
          </div>
        )}

      </div>
    </main>
  );
}
