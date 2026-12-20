
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDemoClasses } from "../services/api";
import "./Courses.css";

const SQL_SERVER_PAGE =
  "https://learn.microsoft.com/en-us/sql/sql-server/educational-sql-resources?view=sql-server-ver17";

const REGISTER_PAGE =
  "https://vinaytechhouse.com/contact-us/";

export default function SQLServerDetails() {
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
          const list = Array.isArray(data)
            ? data
            : data?.results || [];

          const filtered = list.filter((demo) => {
            const text = `
              ${demo.course_name || ""}
              ${demo.title || ""}
              ${demo.description || ""}
            `.toLowerCase();

            return (
              text.includes("sql server") ||
              text.includes("sql-server") ||
              text.includes("microsoft sql") ||
              text.includes("t-sql") ||
              text.includes("transact-sql")
            );
          });

          setDemos(filtered);
        }
      } catch (err) {
        console.error("SQL Server demo error:", err);

        if (active) {
          setError(
            "Demo classes are temporarily unavailable."
          );
        }
      } finally {
        if (active) setLoading(false);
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

    if (Number.isNaN(date.getTime())) return "";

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
              PROFESSIONAL SQL SERVER TRAINING
            </span>

            <h1>
              SQL Server Training – Basics to Advanced
            </h1>

            <p className="analytics-hero-description">
              Learn Microsoft SQL Server from the basics to
              advanced database concepts. Practise SQL queries,
              joins, subqueries, stored procedures and database
              management through practical exercises and
              real-world projects.
            </p>

            <div className="analytics-highlights">
              <span>Beginner to Advanced</span>
              <span>Practical SQL Training</span>
              <span>Real-World Projects</span>
            </div>

            <div className="analytics-hero-actions">
              <button
                onClick={register}
                className="analytics-primary-btn"
              >
                Register Now
              </button>

              <a
                href="#sql-demos"
                className="analytics-secondary-btn"
              >
                Explore Free Demo
              </a>
            </div>
          </div>

          <a
            href={SQL_SERVER_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="analytics-hero-image-link"
            aria-label="Explore Microsoft SQL Server learning resources"
          >
            <img
              src="https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1000&q=85"
              alt="SQL Server database management and data tables"
              className="analytics-hero-image"
            />

            <span>
              Explore SQL Server Learning Resources ↗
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

              <h2>What is Microsoft SQL Server?</h2>

              <p>
                Microsoft SQL Server is a relational database
                management system used to store, organise and
                manage information. Companies use SQL Server
                to maintain customer records, sales details,
                employee information and business data.
              </p>

              <div className="analytics-example">
                <strong>Simple example</strong>

                <p>
                  Imagine a college maintaining student records.
                  The database stores student names, roll numbers,
                  courses and marks. Using SQL queries, you can
                  find student details, calculate average marks
                  and prepare reports.
                </p>

                <pre>
                  <code>{`SELECT StudentName, Marks
FROM Students
WHERE Marks >= 75
ORDER BY Marks DESC;`}</code>
                </pre>

                <p>
                  This query displays students who scored 75
                  or above, ordered by their marks.
                </p>
              </div>
            </section>

            {/* WHY SQL SERVER */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                WHY SQL SERVER?
              </span>

              <h2>Why Should You Learn SQL Server?</h2>

              <div className="analytics-benefit-grid">
                {[
                  [
                    "Manage Databases",
                    "Learn how business information is stored and organised."
                  ],
                  [
                    "Write SQL Queries",
                    "Retrieve, filter and update information using SQL."
                  ],
                  [
                    "Analyse Data",
                    "Summarise data and find useful business insights."
                  ],
                  [
                    "Build Database Skills",
                    "Understand database objects and data management."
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

            {/* SQL FUNDAMENTALS */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                SQL FUNDAMENTALS
              </span>

              <h2>What Will You Learn?</h2>

              <p>
                Start with database fundamentals and gradually
                learn how to write SQL queries and manage
                relational databases.
              </p>

              <div className="analytics-tools-grid">
                {[
                  [
                    "SQL Basics",
                    "Understand databases, tables, rows, columns and data types."
                  ],
                  [
                    "SELECT Queries",
                    "Retrieve records using SELECT, WHERE, DISTINCT and ORDER BY."
                  ],
                  [
                    "Data Manipulation",
                    "Insert, update and delete database records."
                  ],
                  [
                    "SQL Joins",
                    "Combine information from multiple tables using joins."
                  ],
                  [
                    "SQL Functions",
                    "Use COUNT, SUM, AVG, MIN, MAX and string functions."
                  ],
                  [
                    "GROUP BY & HAVING",
                    "Group records and filter summarised results."
                  ],
                  [
                    "Subqueries & CTE",
                    "Write nested queries and Common Table Expressions."
                  ],
                  [
                    "Views & Procedures",
                    "Create database views and stored procedures."
                  ],
                  [
                    "Triggers & Functions",
                    "Understand triggers and user-defined functions."
                  ],
                  [
                    "Indexes & Transactions",
                    "Learn database performance and transaction basics."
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

            {/* SQL QUERY EXAMPLES */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                PRACTICAL SQL
              </span>

              <h2>Learn SQL Queries with Examples</h2>

              <p>
                Practise common SQL statements and understand
                how they work with database tables.
              </p>

              <div className="analytics-example">
                <strong>1. SELECT – Retrieve data</strong>

                <pre>
                  <code>{`SELECT * FROM Students;`}</code>
                </pre>

                <strong>2. WHERE – Filter records</strong>

                <pre>
                  <code>{`SELECT *
FROM Students
WHERE Marks > 80;`}</code>
                </pre>

                <strong>3. GROUP BY – Summarise data</strong>

                <pre>
                  <code>{`SELECT Department, COUNT(*) AS TotalEmployees
FROM Employees
GROUP BY Department;`}</code>
                </pre>

                <strong>4. JOIN – Combine tables</strong>

                <pre>
                  <code>{`SELECT S.StudentName, C.CourseName
FROM Students S
INNER JOIN Courses C
ON S.CourseID = C.CourseID;`}</code>
                </pre>
              </div>
            </section>

            {/* CAREER OPTIONS */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                CAREER OPTIONS
              </span>

              <h2>What Jobs Can You Explore?</h2>

              <p>
                SQL Server skills are useful in database
                development, data reporting and analytics.
                Career opportunities depend on your practical
                knowledge, projects and experience.
              </p>

              <div className="analytics-jobs">
                {[
                  "SQL Developer",
                  "Database Developer",
                  "Junior Database Administrator",
                  "Data Analyst",
                  "Reporting Analyst",
                  "BI Developer",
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

              <h2>Work on Practical SQL Server Projects</h2>

              <p>
                Practise database creation, SQL queries,
                joins and reporting using real-world
                business scenarios.
              </p>

              <div className="analytics-project-list">
                {[
                  [
                    "Student Management Database",
                    "Create student tables and prepare course and marks reports."
                  ],
                  [
                    "Retail Sales Database",
                    "Analyse orders, customers, products and sales revenue."
                  ],
                  [
                    "Employee Management System",
                    "Manage employee details, departments and salary records."
                  ],
                  [
                    "Banking Database",
                    "Understand customer accounts and transaction records."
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
                    practice and database exercises.
                  </p>
                </article>

                <article>
                  <h3>Offline Training</h3>

                  <p>
                    Attend classroom sessions and practise
                    SQL queries with trainer guidance.
                  </p>
                </article>
              </div>

              <p className="analytics-location-note">
                Contact Vinay Tech to confirm current batch
                availability and training locations.
              </p>
            </section>

            {/* FAQ */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                COMMON QUESTIONS
              </span>

              <h2>Frequently Asked Questions</h2>

              <div className="analytics-example">
                <strong>Can beginners learn SQL Server?</strong>
                <p>
                  Yes. Start with database basics and simple
                  queries before moving to advanced SQL topics.
                </p>

                <strong>What is the difference between SQL and SQL Server?</strong>
                <p>
                  SQL is a language used to work with relational
                  databases. SQL Server is Microsoft's database
                  management system that uses T-SQL.
                </p>

                <strong>Do I need programming knowledge?</strong>
                <p>
                  No advanced programming knowledge is required
                  to begin learning basic SQL queries.
                </p>

                <strong>Is SQL useful for Data Analytics?</strong>
                <p>
                  Yes. SQL helps retrieve, filter, join and
                  summarise data for reporting and analytics.
                </p>

                <strong>Are practical projects included?</strong>
                <p>
                  The page covers project-based practice.
                  Contact Vinay Tech to confirm the current
                  batch project plan.
                </p>
              </div>
            </section>

            {/* OFFICIAL RESOURCE */}

            <section className="analytics-section">
              <span className="analytics-section-label">
                LEARNING RESOURCES
              </span>

              <h2>Explore Microsoft SQL Server Resources</h2>

              <p>
                Explore official Microsoft documentation to
                understand SQL Server features, T-SQL and
                database development.
              </p>

              <a
                href={SQL_SERVER_PAGE}
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft SQL Server Learning Resources ↗
              </a>

              <p>
                Explore related courses:
                {" "}
                <Link to="/courses/data-analytics">
                  Data Analytics
                </Link>
                {" | "}
                <Link to="/courses/power-bi">
                  Power BI
                </Link>
                {" | "}
                <Link to="/courses/microsoft-fabric">
                  Microsoft Fabric
                </Link>
              </p>
            </section>

            {/* FINAL CTA */}

            <section className="analytics-cta">
              <span>BUILD YOUR DATABASE SKILLS</span>

              <h2>Start Learning SQL Server</h2>

              <p>
                Learn SQL queries, database concepts and
                practical techniques. Contact Vinay Tech
                for current batch details, fees and registration.
              </p>

              <button
                onClick={register}
                className="analytics-primary-btn"
              >
                Register for SQL Server
              </button>
            </section>

          </div>

          {/* DEMO SIDEBAR */}

          <aside
            className="analytics-demo-sidebar"
            id="sql-demos"
          >
            <div className="analytics-demo-heading">
              <span>FREE LEARNING OPPORTUNITY</span>

              <h2>Upcoming Demo Classes</h2>

              <p>
                Explore available SQL Server demo sessions
                and understand the training approach.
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
                  New SQL Server demo sessions will be
                  announced soon.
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
                        alt={demo.title || "SQL Server demo"}
                        loading="lazy"
                      />
                    )}

                    <div className="analytics-demo-card-body">
                      <span className="analytics-demo-tag">
                        FREE DEMO
                      </span>

                      <h3>
                        {demo.course_name || "SQL Server Training"}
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
              aria-labelledby="sql-demo-title"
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

              <h2 id="sql-demo-title">
                {selectedDemo.title}
              </h2>

              <h3>{selectedDemo.course_name}</h3>

              {selectedDemo.banner && (
                <img
                  src={selectedDemo.banner}
                  alt={selectedDemo.title || "SQL Server demo"}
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
