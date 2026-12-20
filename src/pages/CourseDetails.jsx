
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getCourseById } from "../data/courses";
import { getDemoClasses } from "../services/api";

import PowerBIDetails from "./PowerBIDetails";
import DataAnalyticsDetails from "./DataAnalyticsDetails";
import MicrosoftFabricDetails from "./MicrosoftFabricDetails";
import TSWREISDetails from "./TSWREISDetails";
import SQLServerDetails from "./SQLServerDetails";
import UshaSewingDetails from "./UshaSewingDetails";
import SolarInstallationDetails from "./SolarInstallationDetails";
import "./Courses.css";

const COURSE_PAGE =
  "https://vinaytechhouse.com/data-analytics-course-in-hyderabad/";

const REGISTER_PAGE =
  "https://vinaytechhouse.com/contact-us/";

function CourseDetails() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);

  const [demoClasses, setDemoClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [demoError, setDemoError] = useState("");
  const [selectedDemo, setSelectedDemo] = useState(null);

  // SPECIAL COURSE PAGES
  const specialPages = [
    "power-bi",
    "microsoft-fabric",
    "tswreis",
  ];
// DATA ANALYTICS PAGE
if (courseId === "data-analytics") {
  return <DataAnalyticsDetails />;
}

  // LOAD DEMO CLASSES
  useEffect(() => {
    let active = true;

    async function loadDemos() {
      try {
        setLoading(true);
        setDemoError("");

        const data = await getDemoClasses();

        if (active) {
          const list = Array.isArray(data)
            ? data
            : data?.results || [];

          setDemoClasses(list);
        }
      } catch (error) {
        console.error("Demo classes error:", error);

        if (active) {
          setDemoError(
            "Demo classes are temporarily unavailable."
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    // Special components load their own demo classes.
    if (specialPages.includes(courseId)) {
      setLoading(false);
    } else {
      loadDemos();
    }

    return () => {
      active = false;
    };
  }, [courseId]);

  // POWER BI PAGE
  if (courseId === "power-bi") {
    return <PowerBIDetails />;
  }

  // MICROSOFT FABRIC PAGE
  if (courseId === "microsoft-fabric") {
    return <MicrosoftFabricDetails />;
  }

  // TSWREIS PAGE
  if (courseId === "tswreis") {
    return <TSWREISDetails />;
  }
if (courseId === "sql-server") {
  return <SQLServerDetails />;
}
if (courseId === "usha-sewing-machine") {
  return <UshaSewingDetails />;
}
if (courseId === "solar-installation") {
  return <SolarInstallationDetails />;
}
  // COURSE NOT FOUND
  if (!course) {
    return (
      <main className="course-details">
        <div className="course-details-container">
          <h2>Course Not Found</h2>

          <p>
            Sorry, the requested course could not be found.
          </p>

          <Link to="/courses">
            ← Back to Courses
          </Link>
        </div>
      </main>
    );
  }

  const isDataAnalytics =
    courseId === "data-analytics";

  // DATA ANALYTICS DEMO FILTER
  const relevantDemos = demoClasses.filter((demo) => {
    const text = `
      ${demo.course_name || ""}
      ${demo.title || ""}
      ${demo.description || ""}
    `.toLowerCase();

    return (
      text.includes("data analytics") ||
      text.includes("analytics") ||
      text.includes("generative ai") ||
      text.includes("gen ai") ||
      text.includes("power bi") ||
      text.includes("excel") ||
      text.includes("sql") ||
      String(demo.category || "").toLowerCase() === "it"
    );
  });

  // DATE FORMAT
  const formatDate = (value) => {
    if (!value) return "Date to be announced";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return "Date to be announced";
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

  // REGISTER BUTTON
  const register = () => {
    window.open(
      REGISTER_PAGE,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="course-details">
      <div className="course-details-container">

        <Link to="/courses" className="back-courses">
          ← Back to Courses
        </Link>

        {isDataAnalytics ? (
          <>
            {/* HERO SECTION */}

            <section className="analytics-hero">
              <div className="analytics-hero-content">

                <span className="analytics-eyebrow">
                  PROFESSIONAL TRAINING PROGRAM
                </span>

                <h1>
                  Data Analytics with Generative AI
                </h1>

                <p className="analytics-hero-description">
                  Learn how to collect, clean, analyse and
                  understand data. Build reports, create
                  dashboards and work on practical projects
                  using industry-relevant tools.
                </p>

                <div className="analytics-highlights">
                  <span>Online & Offline Training</span>
                  <span>Mahabubnagar & Hyderabad</span>
                  <span>Practical Learning</span>
                </div>

                <div className="analytics-hero-actions">
                  <button
                    onClick={register}
                    className="analytics-primary-btn"
                  >
                    Register Now
                  </button>

                  <a
                    href="#analytics-demos"
                    className="analytics-secondary-btn"
                  >
                    Explore Free Demo
                  </a>
                </div>
              </div>

              <a
                href={COURSE_PAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="analytics-hero-image-link"
                aria-label="View Data Analytics course at Vinay Tech"
              >
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85"
                  alt="Data analytics dashboard with charts and reports"
                  className="analytics-hero-image"
                />

                <span>
                  View Full Course Details ↗
                </span>
              </a>
            </section>

            {/* MAIN CONTENT */}

            <div className="analytics-main-layout">

              <div className="analytics-main-content">

                {/* INTRODUCTION */}

                <section className="analytics-section">
                  <span className="analytics-section-label">
                    INTRODUCTION
                  </span>

                  <h2>What is Data Analytics?</h2>

                  <p>
                    Data Analytics is the process of collecting,
                    organising, cleaning and studying data to
                    find useful information. It helps businesses
                    understand what is happening and make
                    better decisions.
                  </p>

                  <div className="analytics-example">
                    <strong>Simple example</strong>

                    <p>
                      Imagine a shopping store. The owner wants
                      to know which product sells the most,
                      which month has more sales and why sales
                      are decreasing. A Data Analyst studies
                      the sales data and prepares reports to
                      answer these questions.
                    </p>
                  </div>
                </section>

                {/* BENEFITS */}

                <section className="analytics-section">
                  <span className="analytics-section-label">
                    WHY LEARN?
                  </span>

                  <h2>Why Should You Learn Data Analytics?</h2>

                  <div className="analytics-benefit-grid">
                    {[
                      [
                        "Understand Data",
                        "Turn raw information into useful insights.",
                      ],
                      [
                        "Make Decisions",
                        "Help businesses make data-based decisions.",
                      ],
                      [
                        "Create Reports",
                        "Prepare meaningful reports and dashboards.",
                      ],
                      [
                        "Find Trends",
                        "Identify patterns in sales and customer data.",
                      ],
                    ].map(([title, description]) => (
                      <article
                        className="analytics-benefit-card"
                        key={title}
                      >
                        <span className="analytics-check">
                          ✓
                        </span>

                        <h3>{title}</h3>
                        <p>{description}</p>
                      </article>
                    ))}
                  </div>
                </section>

                {/* COURSE SKILLS */}

                <section className="analytics-section">
                  <span className="analytics-section-label">
                    COURSE SKILLS
                  </span>

                  <h2>What Will You Learn?</h2>

                  <p>
                    Start with basic concepts and gradually
                    learn how to analyse data and present
                    your findings.
                  </p>

                  <div className="analytics-tools-grid">
                    {[
                      [
                        "Excel",
                        "Organise data, use formulas and create reports.",
                      ],
                      [
                        "SQL",
                        "Retrieve and manage information from databases.",
                      ],
                      [
                        "Python",
                        "Understand programming basics for data analysis.",
                      ],
                      [
                        "Power BI",
                        "Build interactive reports and dashboards.",
                      ],
                      [
                        "Statistics",
                        "Understand averages, trends and data patterns.",
                      ],
                      [
                        "Generative AI",
                        "Explore AI-assisted analysis and productivity.",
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
                    After developing relevant skills and
                    practical experience, learners can explore
                    entry-level and related career roles.
                    Job requirements vary by company and
                    experience.
                  </p>

                  <div className="analytics-jobs">
                    {[
                      "Junior Data Analyst",
                      "Business Analyst",
                      "Reporting Analyst",
                      "Power BI Developer",
                      "Data Research Analyst",
                      "MIS Executive",
                    ].map((job) => (
                      <span key={job}>
                        ✓ {job}
                      </span>
                    ))}
                  </div>
                </section>

                {/* PROJECTS */}

                <section className="analytics-section">
                  <span className="analytics-section-label">
                    PRACTICAL LEARNING
                  </span>

                  <h2>Learn Through Live Projects</h2>

                  <p>
                    Practise data analysis concepts using
                    project-based exercises and learn how
                    to explain your findings.
                  </p>

                  <div className="analytics-project-list">
                    {[
                      [
                        "Retail Sales Dashboard",
                        "Analyse sales, products and monthly revenue.",
                      ],
                      [
                        "UPI & Digital Payment Tracker",
                        "Explore digital payment trends using data.",
                      ],
                      [
                        "HR Analytics",
                        "Study employee and workforce information.",
                      ],
                      [
                        "Customer Analysis",
                        "Understand customer behaviour and patterns.",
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

                {/* TRAINING OPTIONS */}

                <section className="analytics-section">
                  <span className="analytics-section-label">
                    TRAINING OPTIONS
                  </span>

                  <h2>Choose Your Learning Mode</h2>

                  <div className="analytics-mode-grid">
                    <article>
                      <h3>Online Training</h3>

                      <p>
                        Learn remotely with online sessions
                        and guided learning activities.
                      </p>
                    </article>

                    <article>
                      <h3>Offline Training</h3>

                      <p>
                        Attend classroom training and learn
                        with practical guidance.
                      </p>
                    </article>
                  </div>

                  <p className="analytics-location-note">
                    Available training locations:{" "}
                    <strong>
                      Mahabubnagar & Hyderabad
                    </strong>
                  </p>
                </section>

                {/* FINAL CTA */}

                <section className="analytics-cta">
                  <span>START YOUR LEARNING JOURNEY</span>

                  <h2>
                    Ready to Explore Data Analytics?
                  </h2>

                  <p>
                    Contact Vinay Tech to know about course
                    details, training options and registration.
                  </p>

                  <button
                    onClick={register}
                    className="analytics-primary-btn"
                  >
                    Register for Data Analytics
                  </button>
                </section>

              </div>

              {/* DEMO SIDEBAR */}

              <aside
                className="analytics-demo-sidebar"
                id="analytics-demos"
              >
                <div className="analytics-demo-heading">
                  <span>FREE LEARNING OPPORTUNITY</span>

                  <h2>Upcoming Demo Classes</h2>

                  <p>
                    Explore available demo sessions and
                    understand the learning experience
                    before registering.
                  </p>
                </div>

                {loading ? (
                  <p className="analytics-demo-message">
                    Loading demo classes...
                  </p>
                ) : demoError ? (
                  <p className="analytics-demo-message">
                    {demoError}
                  </p>
                ) : relevantDemos.length === 0 ? (
                  <div className="analytics-demo-empty">
                    <h3>No Upcoming Demo Classes</h3>

                    <p>
                      New demo sessions will be announced
                      soon. Please check again later.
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
                    {relevantDemos.map((demo) => (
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
                  <strong>Want to join a demo?</strong>

                  <p>
                    Contact Vinay Tech for registration
                    information.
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
          </>
        ) : (
          <section className="course-detail-hero">
            <span className="course-icon large">
              {course.icon}
            </span>

            <h1>{course.title}</h1>

            <p>{course.description}</p>

            <div className="course-detail-meta">
              <span>{course.category}</span>
              <span>{course.mode}</span>
            </div>

            <button
              onClick={register}
              className="analytics-primary-btn"
            >
              Enquire / Register
            </button>
          </section>
        )}

        {/* DATA ANALYTICS DEMO POPUP */}

        {isDataAnalytics && selectedDemo && (
          <div
            className="analytics-modal-overlay"
            onClick={() => setSelectedDemo(null)}
            role="presentation"
          >
            <section
              className="analytics-demo-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="demo-modal-title"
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

              <h2 id="demo-modal-title">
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

export default CourseDetails;
