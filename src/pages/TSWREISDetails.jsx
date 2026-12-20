
import { useEffect, useState } from "react";
import { getDemoClasses } from "../services/api";
import "./TSWREISDetails.css";

const REGISTER_URL = "https://machanpallicsc.site/";

// Admin/backend details available తర్వాత ఈ links update చేయండి.
const QUESTION_PAPER_PDF = "";
const ONLINE_EXAM_URL = "";
const WHATSAPP_NUMBER = "916301604797";

const DEMO_DATE = "2026-12-20T09:00:00+05:30";
const DEMO_END = "2026-12-20T10:00:00+05:30";

const EXAM_START = "2026-12-20T09:00:00+05:30";
const EXAM_END = "2026-12-20T10:00:00+05:30";

function TSWREISDetails() {
  const [demos, setDemos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    let active = true;

    getDemoClasses()
      .then((data) => {
        const list = Array.isArray(data) ? data : data?.results || [];

        const matching = list.filter((demo) => {
          const content = [
            demo.title,
            demo.course_name,
            demo.description,
          ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

          return content.includes("tswreis");
        });

        if (active) setDemos(matching);
      })
      .catch(() => {
        if (active) setDemos([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  const examOpen =
    now >= new Date(EXAM_START) && now < new Date(EXAM_END);

  const examUpcoming = now < new Date(EXAM_START);
  const examClosed = now >= new Date(EXAM_END);

  const demoUpcoming = now < new Date(DEMO_DATE);
  const demoLive = now >= new Date(DEMO_DATE) && now < new Date(DEMO_END);

  const whatsappMessage = encodeURIComponent(
    "Hello, I am registering for TSWREIS Gurukula entrance exam preparation. I would like to submit my Sunday mock exam answer sheet."
  );

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  const formattedDemoDate = new Date(DEMO_DATE).toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <main className="tswreis-page">
      <section className="tswreis-hero">
        <div className="tswreis-hero-content">
          <span className="tswreis-label">
            GURUKULA ENTRANCE EXAM PREPARATION
          </span>

          <h1>TSWREIS Entrance Exam Preparation</h1>

          <p>
            Prepare for Telangana Social Welfare Residential
            Educational Institutions entrance examinations
            with structured classes, subject-wise practice
            and weekly online mock exams.
          </p>

          <div className="tswreis-actions">
            <a href={REGISTER_URL} target="_blank" rel="noreferrer">
              Register Now
            </a>

            <a href="#tswreis-demo" className="tswreis-secondary">
              Free Demo Class
            </a>
          </div>

          <div className="tswreis-hero-points">
            <span>Classes 3rd–12th*</span>
            <span>Online & Offline</span>
            <span>Mahabubnagar</span>
          </div>
          <small>
            *Class eligibility depends on the relevant entrance
            notification and available preparation batch.
          </small>
        </div>

        <div className="tswreis-hero-image">
          <img
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
            alt="Students preparing for entrance examinations"
          />
        </div>
      </section>

      <section className="tswreis-section">
        <div className="tswreis-heading">
          <span>COURSE INFORMATION</span>
          <h2>Subjects & Preparation</h2>
          <p>
            Subject-wise learning and practice for entrance
            examination preparation.
          </p>
        </div>

        <div className="tswreis-subject-grid">
          {[
            ["Mathematics", "Numbers, arithmetic, problem solving and practice."],
            ["English", "Grammar, vocabulary and reading comprehension."],
            ["Telugu", "Language skills, grammar and comprehension."],
            ["General Science", "Basic science concepts and applications."],
            ["Social Studies", "History, geography and civics basics."],
            ["General Knowledge", "General awareness and current topics."],
            ["Reasoning", "Logical thinking and mental ability practice."],
          ].map(([subject, description]) => (
            <article key={subject}>
              <span>✓</span>
              <h3>{subject}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <p className="tswreis-note">
          Note: Actual subjects and syllabus will be finalized
          according to the official notification for the
          selected entrance examination.
        </p>
      </section>

      <section className="tswreis-section tswreis-light">
        <div className="tswreis-heading">
          <span>CLASS SCHEDULE</span>
          <h2>Online & Offline Classes</h2>
        </div>

        <div className="tswreis-schedule-grid">
          <article>
            <h3>Online Classes</h3>
            <strong>Monday – Saturday</strong>
            <h2>8:00 PM – 9:00 PM</h2>
            <p>Attend classes using your mobile or computer.</p>
          </article>

          <article>
            <h3>Offline Classes</h3>
            <strong>Mahabubnagar</strong>
            <h2>Classroom Training</h2>
            <p>Contact us for batch timings and classroom details.</p>
          </article>

          <article>
            <h3>Preparation Plan</h3>
            <strong>40–41 Days</strong>
            <h2>Daily Practice</h2>
            <p>Subject-wise lessons, revision and mock tests.</p>
          </article>
        </div>
      </section>

      <section className="tswreis-section">
        <div className="tswreis-heading">
          <span>WEEKLY MOCK TEST</span>
          <h2>Sunday Mobile Online Examination</h2>
          <p>
            Write the weekly practice exam directly on your
            mobile phone.
          </p>
        </div>

        <div className="tswreis-exam-card">
          <div>
            <span className="tswreis-label">SUNDAY EXAM</span>
            <h2>20 December 2026</h2>
            <h3>9:00 AM – 10:00 AM</h3>
            <p>
              Exam opens at 9:00 AM and closes at 10:00 AM.
              Submit your answers before the closing time.
            </p>
          </div>

          <div className="tswreis-exam-actions">
            {examOpen && ONLINE_EXAM_URL ? (
              <a href={ONLINE_EXAM_URL} target="_blank" rel="noreferrer">
                Start Online Exam
              </a>
            ) : examUpcoming ? (
              <button disabled>
                Exam opens Sunday at 9:00 AM
              </button>
            ) : examClosed ? (
              <button disabled>Exam Closed</button>
            ) : (
              <button disabled>Exam link will be available soon</button>
            )}

            {QUESTION_PAPER_PDF ? (
              <a
                className="tswreis-pdf"
                href={QUESTION_PAPER_PDF}
                target="_blank"
                rel="noreferrer"
              >
                Download Question Paper PDF
              </a>
            ) : (
              <button className="tswreis-pdf" disabled>
                Question Paper PDF Coming Soon
              </button>
            )}

            <a
              className="tswreis-whatsapp"
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
            >
              Send Answer Sheet on WhatsApp
            </a>
          </div>
        </div>

        <p className="tswreis-note">
          PDF method: Download the question paper, write your
          answers, take clear photos or scan them as a PDF,
          then send them through WhatsApp. You can also use
          the online exam when its link is activated.
        </p>
      </section>

      <section className="tswreis-section tswreis-light" id="tswreis-demo">
        <div className="tswreis-heading">
          <span>FREE DEMO CLASS</span>
          <h2>Attend Our Free Demo</h2>
          <p>
            Understand the preparation process before joining
            the regular classes.
          </p>
        </div>

        <div className="tswreis-demo-card">
          {demos.length > 0 && demos[0].banner ? (
            <img
              src={demos[0].banner}
              alt="TSWREIS free demo class"
            />
          ) : (
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=85"
              alt="Students attending a class"
            />
          )}

          <div className="tswreis-demo-content">
            <span className="tswreis-label">FREE ENTRY</span>
            <h2>TSWREIS Entrance Preparation Demo</h2>
            <h3>{formattedDemoDate}</h3>
            <h3>9:00 AM – 10:00 AM</h3>

            {loading ? (
              <p>Checking demo class details...</p>
            ) : demos.length > 0 ? (
              <p>
                {demos[0].description ||
                  "Join our free demo class and learn about the preparation plan."}
              </p>
            ) : (
              <p>
                Free demo schedule is announced. Contact us
                for the joining link and registration details.
              </p>
            )}

            {demoLive && demos[0]?.zoom_url ? (
              <a href={demos[0].zoom_url} target="_blank" rel="noreferrer">
                Attend Demo Now
              </a>
            ) : demoUpcoming ? (
              <a href={REGISTER_URL} target="_blank" rel="noreferrer">
                Register for Free Demo
              </a>
            ) : (
              <a href={REGISTER_URL} target="_blank" rel="noreferrer">
                Contact for Next Demo
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="tswreis-bottom-cta">
        <h2>Start Your Gurukula Exam Preparation</h2>
        <p>
          Register now for online classes and offline preparation
          in Mahabubnagar.
        </p>
        <a href={REGISTER_URL} target="_blank" rel="noreferrer">
          Register Now
        </a>
      </section>
    </main>
  );
}

export default TSWREISDetails;
