
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDemoClasses } from "../services/api";
import "./Courses.css";

const FABRIC_PAGE =
  "https://vinaytechhouse.com/microsoft-fabric-training-in-hyderabad/";

const REGISTER_PAGE =
  "https://vinaytechhouse.com/contact-us/";

export default function MicrosoftFabricDetails() {
  const [demos, setDemos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDemo, setSelectedDemo] = useState(null);

  // LOAD MICROSOFT FABRIC DEMO CLASSES
  useEffect(() => {
    let active = true;

    async function loadDemos() {
      try {
        setLoading(true);
        setError("");

        const data = await getDemoClasses();

        if (active) {
          const list = Array.isArray(data)
            ? data
            : data?.results || [];

          const filtered = list.filter((demo) => {
            const text = `
              ${demo.course_name || ""}
              ${demo.title || ""}
              ${demo.description || ""}
              ${demo.category || ""}
            `.toLowerCase();

            return (
              text.includes("microsoft fabric") ||
              text.includes("fabric") ||
              text.includes("data engineering") ||
              text.includes("azure databricks") ||
              text.includes("data analytics") ||
              text.includes("analytics") ||
              text.includes("power bi") ||
              text.includes("generative ai") ||
              text.includes("gen ai") ||
              text.includes("sql") ||
              String(demo.category || "").toLowerCase() === "it"
            );
          });

          setDemos(filtered);
        }
      } catch (err) {
        console.error("Microsoft Fabric demo error:", err);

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

  // REGISTER
  const register = () => {
    window.open(
      REGISTER_PAGE,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // DATE FORMAT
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

  // TIME FORMAT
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
              PROFESSIONAL MICROSOFT FABRIC TRAINING
            </span>

            <h1>
              Microsoft Fabric Training – Basics to Advanced
            </h1>

            <p className="analytics-hero-description">
              Learn how to work with Microsoft Fabric, OneLake,
              Lakehouse, Data Warehouse, Data Factory and Power BI.
              Understand modern data engineering and analytics
              workflows through practical learning.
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
                href="#fabric-demos"
                className="analytics-secondary-btn"
              >
                Explore Free Demo
              </a>
            </div>
          </div>

          <a
            href={FABRIC_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="analytics-hero-image-link"
            aria-label="View official Vinay Tech Microsoft Fabric course"
          >
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85"
              alt="Microsoft Fabric data analytics and business intelligence dashboard"
              className="analytics-hero-image"
            />

            <span>
              View Full Microsoft Fabric Course Details ↗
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

              <h2>What is Microsoft Fabric?</h2>

              <p>
                Microsoft Fabric is an end-to-end analytics
                platform that brings data engineering,
                data integration, data warehousing,
                real-time analytics and business intelligence
                together in one environment.
              </p>

              <div className="analytics-example">
                <strong>Simple example</strong>

                <p>
                  Imagine a company collecting sales data
                  from different branches. Using Microsoft
                  Fabric, the company can bring the data
                  together, store it in OneLake, transform
                  it, analyse it and create Power BI reports.
                  This helps teams work with data in one
                  connected environment.
                </p>
              </div>
            </section>

            {/* WHY MICROSOFT FABRIC */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                WHY MICROSOFT FABRIC?
              </span>

              <h2>Why Should You Learn Microsoft Fabric?</h2>

              <div className="analytics-benefit-grid">
                {[
                  [
                    "Unified Analytics",
                    "Work with data engineering, analytics and BI in one platform."
                  ],
                  [
                    "OneLake",
                    "Understand how data can be organised in a unified data lake."
                  ],
                  [
                    "Data Integration",
                    "Connect, collect and transform data from different sources."
                  ],
                  [
                    "Power BI Integration",
                    "Build reports and dashboards using prepared business data."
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

            {/* TOOLS AND TECHNOLOGY */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                TOOLS & TECHNOLOGY
              </span>

              <h2>What Will You Learn?</h2>

              <p>
                Understand the major components of Microsoft
                Fabric and how they work together in a
                modern data platform.
              </p>

              <div className="analytics-tools-grid">
                {[
                  [
                    "Microsoft Fabric Overview",
                    "Understand the platform and its main workloads."
                  ],
                  [
                    "OneLake",
                    "Learn about unified storage and data organisation."
                  ],
                  [
                    "Lakehouse",
                    "Understand lakehouse architecture and data management."
                  ],
                  [
                    "Data Warehouse",
                    "Learn structured data storage and SQL-based analytics."
                  ],
                  [
                    "Data Factory",
                    "Build data pipelines and understand data integration."
                  ],
                  [
                    "Dataflows Gen2",
                    "Prepare and transform data using low-code tools."
                  ],
                  [
                    "Apache Spark & Notebooks",
                    "Explore notebook-based data engineering concepts."
                  ],
                  [
                    "Power BI Integration",
                    "Create reports and dashboards from analytical data."
                  ],
                  [
                    "Real-Time Analytics",
                    "Understand real-time data processing and analysis."
                  ],
                  [
                    "Security & Governance",
                    "Learn about access control and data governance concepts."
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
                Microsoft Fabric knowledge can support career
                paths in data engineering, analytics and
                business intelligence. Opportunities depend
                on your technical skills, projects and experience.
              </p>

              <div className="analytics-jobs">
                {[
                  "Data Engineer",
                  "Microsoft Fabric Developer",
                  "Data Analyst",
                  "BI Developer",
                  "Analytics Engineer",
                  "Data Warehouse Developer",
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

              <h2>Work on Practical Projects</h2>

              <p>
                Practise data integration, transformation,
                storage and reporting through sample
                business scenarios.
              </p>

              <div className="analytics-project-list">
                {[
                  [
                    "End-to-End Data Pipeline",
                    "Understand how to collect and transform data."
                  ],
                  [
                    "Retail Lakehouse Project",
                    "Organise and analyse retail sales information."
                  ],
                  [
                    "Data Warehouse Project",
                    "Work with structured data and reporting."
                  ],
                  [
                    "Power BI Reporting Project",
                    "Create business dashboards using prepared data."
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
                    Learn through online sessions, guided
                    exercises and practical learning activities.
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
              <span>BUILD YOUR DATA ENGINEERING SKILLS</span>

              <h2>Start Learning Microsoft Fabric</h2>

              <p>
                Contact Vinay Tech to know the current batch
                details, curriculum, fees and registration process.
              </p>

              <button
                onClick={register}
                className="analytics-primary-btn"
              >
                Register for Microsoft Fabric
              </button>
            </section>

          </div>

          {/* DEMO SIDEBAR */}

          <aside
            className="analytics-demo-sidebar"
            id="fabric-demos"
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
              aria-labelledby="fabric-demo-title"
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

              <h2 id="fabric-demo-title">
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
