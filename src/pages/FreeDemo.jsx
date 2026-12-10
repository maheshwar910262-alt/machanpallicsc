
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../services/api";
import "./FreeDemo.css";

import image1 from "../assets/1st.png";
import image2 from "../assets/2nd.png";
import image3 from "../assets/3rd.png";
import image4 from "../assets/4th.png";
import image5 from "../assets/5th.png";
import image6 from "../assets/6th.png";

const demoImages = [image1, image2, image3, image4, image5, image6];

const REGISTRATION_LINK = "https://vinaytechhouse.com/contact-us/";


export default function FreeDemo() {
  const [current, setCurrent] = useState(0);
  const [demoClasses, setDemoClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % demoImages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function fetchDemoClasses() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_BASE_URL}/demo-classes/`);

        if (!response.ok) {
          throw new Error("Unable to load demo classes");
        }

        const data = await response.json();
        setDemoClasses(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Demo classes error:", err);
        setError(
          "Demo Classes load కాలేదు. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDemoClasses();
  }, []);

  const previousImage = () => {
    setCurrent(
      (prev) => (prev - 1 + demoImages.length) % demoImages.length
    );
  };

  const nextImage = () => {
    setCurrent((prev) => (prev + 1) % demoImages.length);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Kolkata",
    });
  };

  const formatTime = (date) => {
    return (
      new Date(date).toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Kolkata",
      }) + " IST"
    );
  };

  return (
    <main className="free-demo-page">
      <div className="free-demo-container">

        {/* Main Heading and KMR Academy Banner */}
        <div className="demo-top-layout">

          <div className="demo-heading-text">
            <h1>Free Online Demo Classes</h1>

            <p>
              Learn Data Analytics, Advanced Excel, SQL, Power BI,
              Power Apps, Power Automate, Microsoft Fabric and
              Azure Databricks.
            </p>

            <h2>ఉచిత ఆన్‌లైన్ డెమో క్లాసులు</h2>

            <p>
              Data Analytics, Excel, SQL, Power BI మరియు ఇతర
              ఆధునిక టెక్నాలజీలను నేర్చుకోండి. కోర్సులో చేరే
              ముందు ఉచిత డెమో క్లాస్‌కు హాజరై వివరాలు తెలుసుకోండి.
            </p>

            <p>
              Degree final-year students, graduates, freshers
              and job seekers are welcome.
              Students can understand the course content,
              practical concepts and learning opportunities.
            </p>

            <p>
              డిగ్రీ చివరి సంవత్సరం విద్యార్థులు, గ్రాడ్యుయేట్లు,
              ఫ్రెషర్స్ మరియు ఉద్యోగాల కోసం ప్రయత్నిస్తున్నవారు
              ఈ ఉచిత డెమో క్లాసుల్లో పాల్గొనవచ్చు.
            </p>

            <div className="demo-online-badge">
              Live Online Classes via Zoom
              <br />
              Zoom ద్వారా ప్రత్యక్ష ఆన్‌లైన్ తరగతులు
            </div>
          </div>

          {/* New KMR CSC Academy Banner */}
          <div className="demo-banner-placeholder">
            <div className="demo-banner-content">
              <span>KMR CSC</span>

              <h2>Machanpalli Academy</h2>

              <h3>FREE ONLINE DEMO CLASSES</h3>

              <p>Learn Before You Join!</p>

              <p>
                కోర్సులో చేరే ముందు ఉచిత డెమో క్లాస్‌లో పాల్గొనండి.
              </p>

              <a href="#scheduled-demos">
                Explore Demo Classes →
              </a>
            </div>
          </div>

        </div>

        {/* Existing Image Slider */}
        <section className="demo-slider-section">

          <img
            src={demoImages[current]}
            alt={`Free Demo Class Poster ${current + 1}`}
            className="demo-slider-image"
          />

          <button
            type="button"
            className="demo-arrow demo-arrow-left"
            onClick={previousImage}
            aria-label="Previous image"
          >
            &#10094;
          </button>

          <button
            type="button"
            className="demo-arrow demo-arrow-right"
            onClick={nextImage}
            aria-label="Next image"
          >
            &#10095;
          </button>

          <div className="demo-slider-dots">
            {demoImages.map((_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setCurrent(index)}
                className={current === index ? "active" : ""}
                aria-label={`Show image ${index + 1}`}
              />
            ))}
          </div>

        </section>

        {/* Course Categories */}
        <section className="demo-course-intro">
          <h2>Explore Our Courses | మన కోర్సులు</h2>

          <p>
            Learn useful technology skills through simple
            explanations and practical demonstrations.
          </p>

          <p>
            సులభమైన వివరణలు మరియు ప్రాక్టికల్ డెమోల ద్వారా
            కొత్త టెక్నాలజీ నైపుణ్యాలను నేర్చుకోండి.
          </p>

          <div className="demo-course-list">
            <span>Advanced Excel</span>
            <span>Power BI</span>
            <span>SQL</span>
            <span>Power Apps</span>
            <span>Power Automate</span>
            <span>Microsoft Fabric</span>
            <span>Azure Databricks</span>
            <span>Python & Web Development</span>
            <span>Digital Marketing</span>
          </div>
        </section>

        {/* Dynamic Django Demo Classes */}
        <section
          className="dynamic-demo-section"
          id="scheduled-demos"
        >
          <h2>Upcoming Demo Classes</h2>

          <h3>రాబోయే ఉచిత డెమో క్లాసులు</h3>

          <p className="dynamic-demo-intro">
            Check the available courses, demo dates and timings.
            Contact us if you are interested in a demo class.
            <br />
            అందుబాటులో ఉన్న కోర్సులు, డెమో తేదీలు మరియు సమయాలను
            చూసి మీకు ఆసక్తి ఉన్న కోర్సు గురించి Contact Us ద్వారా మమ్మల్ని సంప్రదించండి.
          </p>

          {loading ? (
            <p className="demo-message">
              Loading Demo Classes...
            </p>
          ) : error ? (
            <p className="demo-message demo-error">
              {error}
            </p>
          ) : demoClasses.length === 0 ? (
            <div className="demo-message">
              <h3>No Upcoming Demo Classes</h3>
              <p>
                New demo sessions will be announced soon.
                <br />
                కొత్త డెమో క్లాసుల వివరాలు త్వరలో ప్రకటించబడతాయి.
              </p>
            </div>
          ) : (
            <div className="dynamic-demo-grid">

              {demoClasses.map((demo) => (
                <article
                  className="dynamic-demo-card"
                  key={demo.id}
                >

                  {/* Banner uploaded from Django Admin */}
                  {demo.banner && (
                    <img
                      src={demo.banner}
                      alt={`${demo.course_name} Demo`}
                      className="dynamic-demo-banner"
                      loading="lazy"
                    />
                  )}

                  <div className="dynamic-demo-content">

                    <span className="dynamic-demo-category">
                      {demo.category === "IT"
                        ? "IT COURSES"
                        : "NON-IT COURSES"}
                    </span>

                    <h3>{demo.course_name}</h3>

                    <h4>{demo.title}</h4>

                    {demo.description && (
                      <p className="dynamic-demo-description">
                        {demo.description}
                      </p>
                    )}

                    <div className="dynamic-demo-details">

                      {demo.trainer_name && (
                        <p>
                          <strong>Trainer:</strong>{" "}
                          {demo.trainer_name}
                        </p>
                      )}

                      <p>
                        <strong>Date:</strong>{" "}
                        {formatDate(demo.scheduled_at)}
                      </p>

                      <p>
                        <strong>Time:</strong>{" "}
                        {formatTime(demo.scheduled_at)}
                      </p>

                      <p>
                        <strong>Duration:</strong>{" "}
                        {demo.duration_minutes} Minutes
                      </p>

                      <p>
                        <strong>Mode:</strong> Online via Zoom
                      </p>

                    </div>

                    <div className="dynamic-demo-telugu">
                      <strong>తెలుగులో:</strong>

                      <p>
                        ఈ కోర్సుకు సంబంధించిన ఉచిత ఆన్‌లైన్
                        డెమో క్లాస్‌లో పాల్గొని, కోర్సు వివరాలు
                        మరియు ప్రాక్టికల్ అంశాలను తెలుసుకోండి.
                      </p>
                    </div>

                    

{demo.zoom_url ? (
  <a
    href={demo.zoom_url}
    target="_blank"
    rel="noopener noreferrer"
    className="demo-join-button"
  >
    Join Live Zoom Class →
  </a>
) : (
  <p className="demo-zoom-pending">
    Zoom link will be announced soon.
  </p>
)}
                  </div>
                </article>
              ))}

            </div>
          )}
        </section>

        {/* How to Join */}
        <section className="demo-join-details">
          <h2>How to Join? | ఎలా పాల్గొనాలి?</h2>

          <p>
            1. Choose your interested course.
            <br />
            మీకు నచ్చిన కోర్సును ఎంచుకోండి.
          </p>

          <p>
            2. Click Contact Us to enquire about the demo class.
            <br />
            డెమో క్లాస్ వివరాల కోసం Contact Us పై క్లిక్ చేయండి.
          </p>

          <p>
            3. Attend the live Zoom demo session.
            <br />
            Zoom ద్వారా ప్రత్యక్ష డెమో క్లాస్‌లో పాల్గొనండి.
          </p>

          <p>
            4. Understand the course and ask your questions.
            <br />
            కోర్సు గురించి తెలుసుకొని మీ సందేహాలు అడగండి.
          </p>

          <a
            href={REGISTRATION_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-join-button"
          >
            Contact Us →
          </a>
        </section>

        {/* Contact */}
        <section className="demo-contact">
          <h2>Don't Miss the Free Demo!</h2>

          <h3>ఉచిత డెమో క్లాస్ అవకాశాన్ని వదులుకోకండి!</h3>

          <p>
            Contact us to know more about the demo class and course.
            <br />
            డెమో క్లాస్ మరియు కోర్సు వివరాల కోసం మమ్మల్ని సంప్రదించండి.
          </p>

          <a
            href={REGISTRATION_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-contact-button"
          >
            Contact Us / సంప్రదించండి →
          </a>
        </section>

      </div>
    </main>
  );
}

