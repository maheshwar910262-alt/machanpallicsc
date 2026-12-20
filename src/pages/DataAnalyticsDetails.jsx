
import { useEffect, useState } from "react";
import { getDemoClasses } from "../services/api";
import "./DataAnalyticsDetails.css";

const VIDEO_ID = "p73jy2d7fj4";

const REGISTER_PAGE =
  "https://vinaytechhouse.com/contact-us/";

const COURSE_PDF =
  "https://vinaytechhouse.com/wp-content/uploads/2026/09/Mastering_Data-Analytics_Course-Content.pdf";

function formatDate(value) {
  if (!value) return "Date to be announced";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Date to be announced"
    : date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
}

function formatTime(value) {
  if (!value) return "";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      });
}

const topics = [
  {
    title: "Microsoft Excel",
    description:
      "Learn formulas, functions, data cleaning, Pivot Tables, charts and professional reports.",
  },
  {
    title: "SQL",
    description:
      "Understand databases, SELECT queries, filtering, joins, subqueries and data analysis.",
  },
  {
    title: "Python",
    description:
      "Learn Python fundamentals, Pandas, NumPy and how to analyse real datasets.",
  },
  {
    title: "Power BI",
    description:
      "Build interactive dashboards, work with data models, DAX and business reports.",
  },
  {
    title: "Tableau",
    description:
      "Create interactive visualisations, charts and business intelligence dashboards.",
  },
  {
    title: "Statistics",
    description:
      "Understand averages, percentages, distributions, trends and data interpretation.",
  },
  {
    title: "Generative AI",
    description:
      "Explore AI-assisted data analysis, productivity workflows and reporting support.",
  },
  {
    title: "Real-World Projects",
    description:
      "Apply your learning to practical datasets, business problems and portfolio projects.",
  },
];

const jobRoles = [
  {
    title: "Data Analyst",
    description:
      "Analyse data, identify trends and prepare useful reports for business decisions.",
  },
  {
    title: "Power BI Developer",
    description:
      "Create dashboards, data models and interactive business reports using Power BI.",
  },
  {
    title: "MIS Executive",
    description:
      "Prepare Excel reports, maintain business data and support management reporting.",
  },
  {
    title: "Business Analyst",
    description:
      "Understand business requirements, study information and communicate insights.",
  },
  {
    title: "Reporting Analyst",
    description:
      "Prepare regular reports, track performance and present important business metrics.",
  },
  {
    title: "Junior Data Analyst",
    description:
      "Work with datasets, SQL queries, spreadsheets and visualisation tools.",
  },
];

const projects = [
  {
    title: "Sales Analysis Dashboard",
    description:
      "Analyse sales, revenue, products and monthly business performance.",
  },
  {
    title: "Customer Analysis",
    description:
      "Study customer behaviour, purchasing patterns and customer segments.",
  },
  {
    title: "HR Analytics",
    description:
      "Explore employee information, attendance patterns and workforce reports.",
  },
  {
    title: "UPI & Digital Payment Analysis",
    description:
      "Study digital payment trends and create interactive reports and dashboards.",
  },
];

export default function DataAnalyticsDetails() {
  const [demos, setDemos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [demoError, setDemoError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDemos() {
      try {
        const data = await getDemoClasses();

        const list = Array.isArray(data)
          ? data
          : data?.results || [];

        if (active) setDemos(list);
      } catch (error) {
        console.error("Data Analytics demos:", error);

        if (active) {
          setDemoError(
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

  return (
    <main className="da-page">

      {/* HERO + UPCOMING DEMO CLASSES */}

      <section className="da-hero">

        <div className="da-hero-content">
          <span className="da-tag">
            CAREER-FOCUSED TRAINING
          </span>

          <h1>
            Data Analytics Course & Training in Hyderabad
          </h1>

          <p>
            Start your Data Analytics journey with Generative AI.
            Learn Excel, SQL, Python, Power BI and Tableau through
            practical exercises and real-world projects.
          </p>

          <a
            href={REGISTER_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="da-btn"
          >
            Enquire Now
          </a>

          <div className="da-locations">
            Hyderabad · Mahabubnagar
          </div>
        </div>

        <aside className="da-demo-panel">

          <div className="da-demo-heading">
            <span className="da-tag">LIVE LEARNING</span>
            <h2>Upcoming Demo Classes</h2>
            <p>Explore our latest free demo sessions.</p>
          </div>

          {loading && (
            <p className="da-demo-message">
              Loading demo classes...
            </p>
          )}

          {demoError && (
            <p className="da-demo-message">
              {demoError}
            </p>
          )}

          {!loading && !demoError && demos.length === 0 && (
            <div className="da-demo-empty">
              <h3>No Upcoming Demos</h3>
              <p>
                New demo sessions will be displayed here.
              </p>
              <a
                href={REGISTER_PAGE}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact us for details
              </a>
            </div>
          )}

          {!loading && !demoError && demos.map((demo) => (
            <article className="da-demo-card" key={demo.id}>

              <span className="da-demo-label">
                FREE DEMO CLASS
              </span>

              {demo.banner && (
                <img
                  src={demo.banner}
                  alt={demo.title || "Demo class"}
                  className="da-demo-image"
                  loading="lazy"
                />
              )}

              <h3>{demo.title}</h3>

              <p className="da-demo-course">
                {demo.course_name || demo.course || demo.category}
              </p>

              {demo.description && (
                <p className="da-demo-description">
                  {demo.description}
                </p>
              )}

              <div className="da-demo-info">
                <span>
                  📅 {formatDate(demo.scheduled_at)}
                </span>

                {formatTime(demo.scheduled_at) && (
                  <span>
                    🕒 {formatTime(demo.scheduled_at)}
                  </span>
                )}

                {(demo.trainer_name || demo.trainer) && (
                  <span>
                    👨‍🏫 {demo.trainer_name || demo.trainer}
                  </span>
                )}
              </div>

              {demo.zoom_url ? (
                <a
                  href={demo.zoom_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="da-demo-join"
                >
                  Join Live Class
                </a>
              ) : (
                <a
                  href={REGISTER_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="da-demo-join"
                >
                  Enquire About Demo
                </a>
              )}

            </article>
          ))}

        </aside>
      </section>

      {/* COURSE INTRODUCTION */}

      <section className="da-section">
        <span className="da-tag">ABOUT THE COURSE</span>

        <h2>
          What is Data Analytics?
        </h2>

        <p>
          Data Analytics is the process of collecting, cleaning,
          analysing and understanding data to make better
          business decisions. Companies use data analytics to
          understand customers, improve performance, identify
          trends and solve business problems.
        </p>

        <p>
          This course is designed to introduce students and
          beginners to important analytics tools. You will learn
          how to work with spreadsheets, databases, programming,
          dashboards and practical datasets.
        </p>
      </section>

      {/* COURSE CONTENT PDF */}

      <section className="da-pdf-section">
        <div>
          <span className="da-tag">OFFICIAL COURSE CONTENT</span>

          <h2>
            Download Data Analytics Course Syllabus
          </h2>

          <p>
            Explore the detailed course content and topics
            before starting your learning journey.
          </p>
        </div>

        <a
          href={COURSE_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="da-pdf-btn"
        >
          ↓ Download Course PDF
        </a>
      </section>

      {/* SKILLS AND TOOLS */}

      <section className="da-section">
        <span className="da-tag">COURSE SYLLABUS</span>

        <h2>
          What Will You Learn in This Course?
        </h2>

        <p>
          Learn essential Data Analytics tools and techniques
          step by step, from beginner concepts to practical
          business reporting.
        </p>

        <div className="da-topics">
          {topics.map((topic, index) => (
            <article className="da-topic-card" key={topic.title}>
              <span className="da-topic-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3>{topic.title}</h3>

              <p>{topic.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* LEARNING PROCESS */}

      <section className="da-section da-learning">
        <span className="da-tag">YOUR LEARNING JOURNEY</span>

        <h2>
          How Will You Learn Data Analytics?
        </h2>

        <div className="da-learning-grid">
          <article>
            <span>01</span>
            <h3>Understand the Basics</h3>
            <p>
              Learn data concepts, Excel, statistics and
              analytical thinking.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Practice with Tools</h3>
            <p>
              Work with SQL, Python, Power BI and Tableau
              through guided exercises.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Build Projects</h3>
            <p>
              Apply your knowledge to datasets and
              practical business problems.
            </p>
          </article>

          <article>
            <span>04</span>
            <h3>Prepare for Careers</h3>
            <p>
              Build your portfolio and practise explaining
              your projects and analytical results.
            </p>
          </article>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}

      <section className="da-section da-careers">
        <span className="da-tag">CAREER OPPORTUNITIES</span>

        <h2>
          Job Roles After Learning Data Analytics
        </h2>

        <p>
          Data Analytics skills are used across many industries.
          Depending on your skills, projects and experience,
          you can prepare for roles such as:
        </p>

        <div className="da-topics">
          {jobRoles.map((job) => (
            <article className="da-topic-card" key={job.title}>
              <h3>{job.title}</h3>
              <p>{job.description}</p>
            </article>
          ))}
        </div>

        <p className="da-career-note">
          Job opportunities and eligibility depend on
          individual skills, qualifications and employer
          requirements. Course completion does not guarantee
          a job or placement.
        </p>
      </section>

      {/* PRACTICAL PROJECTS */}

      <section className="da-section da-project">
        <span className="da-tag">PRACTICAL LEARNING</span>

        <h2>
          Build Real-World Data Analytics Projects
        </h2>

        <p>
          Practise analysing data, creating dashboards and
          presenting business insights through project work.
        </p>

        <div className="da-topics">
          {projects.map((project) => (
            <article className="da-topic-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </article>
          ))}
        </div>

        <a
          href={REGISTER_PAGE}
          target="_blank"
          rel="noopener noreferrer"
          className="da-btn"
        >
          Join a Free Demo
        </a>
      </section>

      {/* COURSE VIDEO */}

      <section className="da-section da-video-section">
        <span className="da-tag">WATCH INTRODUCTION</span>

        <h2>
          Data Analytics Course Video
        </h2>

        <p>
          Watch the introduction and understand more about
          Data Analytics learning.
        </p>

        <div className="da-video">
          <iframe
            src={`https://www.youtube.com/embed/${VIDEO_ID}`}
            title="Data Analytics Course Introduction"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>

      {/* LOCATION INFORMATION */}

      <section className="da-section da-seo">
        <h2>
          Data Analytics Learning in Hyderabad and Mahabubnagar
        </h2>

        <p>
          Students from Hyderabad, Ameerpet, Mahabubnagar and
          nearby areas can explore Data Analytics tools,
          practical learning and project-based training
          opportunities at Vinay Tech.
        </p>
      </section>

      {/* FINAL CTA */}

      <section className="da-final-cta">
        <h2>
          Start Your Data Analytics Learning Journey
        </h2>

        <p>
          Learn · Practice · Build Projects
        </p>

        <a
          href={REGISTER_PAGE}
          target="_blank"
          rel="noopener noreferrer"
          className="da-btn"
        >
          Contact Vinay Tech
        </a>
      </section>

    </main>
  );
}
