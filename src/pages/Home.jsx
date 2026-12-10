
import { useEffect, useState } from "react";
import { getServices, getNotices, API_BASE_URL } from "../services/api";
import { Link } from "react-router-dom";


const REGISTRATION_LINK = "https://vinaytechhouse.com/contact-us/";

function Home() {
  const [services, setServices] = useState([]);
  const [notices, setNotices] = useState([]);
  const [demoClasses, setDemoClasses] = useState([]);
  const [popupDemo, setPopupDemo] = useState(null);

  const [loading, setLoading] = useState(true);
  const [demoLoading, setDemoLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadHomeData() {
      try {
        setLoading(true);
        setError("");

        const [servicesData, noticesData] = await Promise.all([
          getServices(),
          getNotices(),
        ]);

        setServices(
          Array.isArray(servicesData)
            ? servicesData
            : servicesData.results || servicesData.value || []
        );

        setNotices(
          Array.isArray(noticesData)
            ? noticesData
            : noticesData.results || noticesData.value || []
        );
      } catch (err) {
        console.error("Homepage API error:", err);
        setError("Services load cheyyalekapoyamu. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    async function loadDemoClasses() {
      try {
        setDemoLoading(true);

       const response = await fetch(
  `${API_BASE_URL}/demo-classes/`
);

        if (!response.ok) {
          throw new Error("Unable to load demo classes");
        }

        const data = await response.json();

        const availableDemos = Array.isArray(data) ? data : [];
        setDemoClasses(availableDemos);
        setPopupDemo(availableDemos.length > 0 ? availableDemos[0] : null);
      } catch (err) {
        console.error("Demo Classes API error:", err);
        setDemoClasses([]);
      } finally {
        setDemoLoading(false);
      }
    }

    loadHomeData();
    loadDemoClasses();
  }, []);

  return (
    <main className="kmr-home">
      {popupDemo && (
        <div
          className="demo-popup-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="New demo class announcement"
        >
          <article className="demo-popup">
            <button
              type="button"
              className="demo-popup-close"
              onClick={() => setPopupDemo(null)}
              aria-label="Close demo class popup"
            >
              ×
            </button>

            {popupDemo.banner && (
              <img
                className="demo-popup-image"
                src={popupDemo.banner}
                alt={`${popupDemo.course_name || "Demo"} demo class`}
              />
            )}

            <div className="demo-popup-content">
              <span className="demo-badge">NEW FREE DEMO CLASS</span>
              <h2>{popupDemo.title}</h2>
              <p><strong>Course:</strong> {popupDemo.course_name}</p>
              {popupDemo.description && <p>{popupDemo.description}</p>}
              {popupDemo.scheduled_at && (
                <p>
                  <strong>Date &amp; Time:</strong>{" "}
                  {new Date(popupDemo.scheduled_at).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "Asia/Kolkata",
                  })} IST
                </p>
              )}
              <div className="demo-popup-actions">
                <a
                  href={REGISTRATION_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contact Us
                </a>
                {popupDemo.zoom_url && (
                  <a
                    className="demo-popup-join"
                    href={popupDemo.zoom_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Join Zoom Class
                  </a>
                )}
              </div>
            </div>
          </article>
        </div>
      )}
      <style>{`
        .kmr-home {
          color: #172033;
        }

        .kmr-hero {
          padding: 65px 20px;
          background: linear-gradient(120deg, #eaf4ff, #f5f9ff);
          text-align: center;
        }

        .kmr-hero h1 {
          color: #123c70;
          font-size: clamp(28px, 5vw, 44px);
          margin: 0 0 15px;
        }

        .kmr-hero p {
          max-width: 700px;
          margin: 0 auto 25px;
          line-height: 1.8;
          color: #4b5563;
        }

        .kmr-btn {
          display: inline-block;
          background: #0756a5;
          color: white;
          padding: 12px 24px;
          border-radius: 7px;
          font-weight: 600;
          text-decoration: none;
        }

        .kmr-section {
          max-width: 1150px;
          margin: auto;
          padding: 45px 20px;
        }

        .kmr-section h2 {
          color: #123c70;
          text-align: center;
          margin-bottom: 25px;
        }

        .kmr-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 18px;
        }

        .kmr-card {
          border: 1px solid #e5eaf0;
          border-radius: 12px;
          padding: 22px;
          background: white;
          box-shadow: 0 3px 12px rgba(0,0,0,.04);
        }

        .kmr-card h3 {
          color: #164b83;
          margin-top: 0;
        }

        .kmr-card p {
          color: #586579;
          line-height: 1.6;
        }

        .kmr-card a {
          color: #0756a5;
          font-weight: 600;
        }

        .kmr-status {
          text-align: center;
          padding: 25px;
          color: #586579;
        }

        .kmr-error {
          color: #b42318;
        }

        .kmr-notice {
          border-left: 4px solid #0756a5;
          background: #f5f9ff;
        }

        .demo-section {
          background: #f3f8ff;
          padding: 50px 20px;
        }

        .demo-container {
          max-width: 1150px;
          margin: auto;
        }

        .demo-heading {
          text-align: center;
          margin-bottom: 12px;
          color: #123c70;
          font-size: clamp(25px, 4vw, 36px);
        }

        .demo-subtitle {
          text-align: center;
          color: #52647a;
          line-height: 1.8;
          max-width: 780px;
          margin: 0 auto 30px;
        }

        .demo-badge {
          display: inline-block;
          background: #dff7e9;
          color: #13733d;
          padding: 7px 13px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 14px;
        }

        .demo-card {
          background: white;
          border: 1px solid #e0eaf5;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 4px 16px rgba(0,0,0,.05);
        }

        .demo-banner {
          width: 100%;
          height: 190px;
          object-fit: cover;
          display: block;
        }

        .demo-content {
          padding: 21px;
        }

        .demo-content h3 {
          color: #164b83;
          margin: 0 0 12px;
          font-size: 20px;
        }

        .demo-meta {
          color: #52647a;
          line-height: 1.9;
          font-size: 14px;
        }

        .demo-description {
          color: #52647a;
          line-height: 1.8;
          white-space: pre-line;
        }

        .demo-register {
          display: inline-block;
          margin-top: 12px;
          background: #0756a5;
          color: white !important;
          padding: 11px 18px;
          border-radius: 7px;
          text-decoration: none;
          font-weight: 600;
        }

        .demo-register:hover {
          background: #06447f;
        }

        .demo-language {
          color: #164b83;
          font-weight: 600;
          margin-top: 16px;
        }


        /* Latest Demo Class popup */
        .demo-popup-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          background: rgba(10, 20, 35, 0.72);
        }

        .demo-popup {
          position: relative;
          width: min(520px, 100%);
          max-height: 90vh;
          overflow-y: auto;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 18px 55px rgba(0,0,0,.28);
        }

        .demo-popup-close {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 2;
          width: 36px;
          height: 36px;
          border: 0;
          border-radius: 50%;
          background: rgba(0,0,0,.72);
          color: #fff;
          font-size: 24px;
          line-height: 1;
          cursor: pointer;
        }

        .demo-popup-image {
          display: block;
          width: 100%;
          max-height: 230px;
          object-fit: cover;
        }

        .demo-popup-content {
          padding: 22px;
        }

        .demo-popup-content h2 {
          margin: 8px 0 12px;
          color: #123c70;
          font-size: 23px;
        }

        .demo-popup-content p {
          color: #52647a;
          line-height: 1.7;
          white-space: pre-line;
        }

        .demo-popup-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 18px;
        }

        .demo-popup-actions a {
          display: inline-block;
          padding: 11px 17px;
          border-radius: 7px;
          background: #0756a5;
          color: #fff;
          text-decoration: none;
          font-weight: 700;
        }

        .demo-popup-actions .demo-popup-join {
          background: #168044;
        }

        @media(max-width: 600px) {
          .kmr-hero {
            padding: 45px 16px;
          }

          .demo-section {
            padding: 35px 14px;
          }

          .demo-banner {
            height: 160px;
          }
        }
      `}</style>

      {/* Homepage Hero */}
      <section className="kmr-hero">
        <h1>KMR CSC – Machanpalli</h1>

        <p>
          Welcome to KMR CSC Machanpalli. Find information about digital
          services, student updates and village services in one place.
        </p>

        <a className="kmr-btn" href="#services">
          Explore Services
        </a>
      </section>

      {/* Digital Services */}
      <section className="kmr-section" id="services">
        <h2>Our Digital Services</h2>

        {loading ? (
          <p className="kmr-status">Loading services...</p>
        ) : error ? (
          <p className="kmr-status kmr-error">{error}</p>
        ) : services.length === 0 ? (
          <p className="kmr-status">
            Services will be updated soon.
          </p>
        ) : (
          <div className="kmr-grid">
            {services.map((service) => (
              <article className="kmr-card" key={service.id}>
                <h3>{service.title}</h3>

                <p>
                  {service.short_description ||
                    service.description ||
                    "Service information will be updated soon."}
                </p>

                {service.price_label && (
                  <p>{service.price_label}</p>
                )}

                <Link to={`/services/${service.id}`}>
                  View Details →
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Free Online Demo Classes */}
      <section className="demo-section" id="demo-classes">
        <div className="demo-container">

          <div style={{ textAlign: "center" }}>
            <span className="demo-badge">
              FREE ONLINE DEMO CLASSES
            </span>
          </div>

          <h2 className="demo-heading">
            No-Code & Low-Code Technology Training
          </h2>

          <p className="demo-subtitle">
            Learn New Technologies – Without Traditional Coding!
            <br />
            కొత్త టెక్నాలజీలను నేర్చుకోండి –
            ఎక్కువ Coding అవసరం లేకుండానే మీ Skills పెంచుకోండి!
          </p>

          <p className="demo-subtitle">
            Join our free online demo sessions to understand courses,
            explore practical concepts and learn how these tools are used
            in real-world businesses.
            <br />
            కోర్సులో చేరే ముందు ఉచిత Demo Classesలో పాల్గొని,
            ఏమి నేర్చుకోవచ్చు, వాటిని ఎలా ఉపయోగించవచ్చో తెలుసుకోండి.
          </p>

          <div style={{ textAlign: "center", marginBottom: "25px" }}>
            <strong style={{ color: "#13733d" }}>
              Live Online Classes via Zoom |
              Zoom ద్వారా ప్రత్యక్ష Online తరగతులు
            </strong>
          </div>

          {demoLoading ? (
            <p className="kmr-status">
              Loading Demo Classes...
            </p>
          ) : demoClasses.length === 0 ? (
            <p className="kmr-status">
              New Demo Classes will be announced soon.
              <br />
              కొత్త Demo Classes వివరాలు త్వరలో ప్రకటించబడతాయి.
            </p>
          ) : (
            <div className="kmr-grid">
              {demoClasses.map((demo) => (
                <article className="demo-card" key={demo.id}>

                  {demo.banner && (
                    <img
                      className="demo-banner"
                      src={demo.banner}
                      alt={`${demo.course_name} demo class`}
                      loading="lazy"
                    />
                  )}

                  <div className="demo-content">

                    <span className="demo-badge">
                      {demo.category === "IT"
                        ? "IT COURSE"
                        : "NON-IT COURSE"}
                    </span>

                    <h3>{demo.title}</h3>

                    <p>
                      <strong>Course:</strong> {demo.course_name}
                    </p>

                    {demo.trainer_name && (
                      <p>
                        <strong>Trainer:</strong> {demo.trainer_name}
                      </p>
                    )}

                    <div className="demo-meta">
                      <div>
                        <strong>Date:</strong>{" "}
                        {new Date(demo.scheduled_at).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                            timeZone: "Asia/Kolkata",
                          }
                        )}
                      </div>

                      <div>
                        <strong>Time:</strong>{" "}
                        {new Date(demo.scheduled_at).toLocaleTimeString(
                          "en-IN",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "Asia/Kolkata",
                          }
                        )} IST
                      </div>

                      <div>
                        <strong>Duration:</strong>{" "}
                        {demo.duration_minutes} Minutes
                      </div>
                    </div>

                    {demo.description && (
                      <p className="demo-description">
                        {demo.description}
                      </p>
                    )}

                    <p className="demo-language">
                      Learn Before You Join!
                      <br />
                      కోర్సులో చేరే ముందు నేర్చుకోండి!
                    </p>

                    <a
                      className="demo-register"
                      href={REGISTRATION_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Contact Us →
                    </a>

                  </div>
                </article>
              ))}
            </div>
          )}

          <p className="demo-subtitle" style={{ marginTop: "25px" }}>
            Choose a demo class and contact us for more information.
            <br />
            మీకు నచ్చిన Demo Class వివరాల కోసం Contact Us ద్వారా సంప్రదించండి.
          </p>

        </div>
      </section>

      {/* Latest Updates */}
      <section className="kmr-section" id="updates">
        <h2>Latest Updates</h2>

        {loading ? (
          <p className="kmr-status">Loading updates...</p>
        ) : notices.length === 0 ? (
          <p className="kmr-status">
            No new notices available. Please visit again.
          </p>
        ) : (
          <div className="kmr-grid">
            {notices.map((notice) => (
              <article className="kmr-card kmr-notice" key={notice.id}>
                <h3>
                  {notice.title || notice.headline || "Village Update"}
                </h3>

                <p>
                  {notice.description ||
                    notice.message ||
                    notice.content ||
                    "Please contact KMR CSC for more information."}
                </p>

                {notice.created_at && (
                  <small>
                    {new Date(notice.created_at).toLocaleDateString("en-IN")}
                  </small>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* About */}
      <section className="kmr-section">
        <h2>About KMR CSC</h2>

        <p style={{ textAlign: "center", lineHeight: 1.8 }}>
          KMR CSC provides information and assistance for digital services
          and online applications to the people of Machanpalli.
        </p>

        <p style={{ textAlign: "center" }}>
          <Link to="/about">Learn More →</Link>
        </p>
      </section>
    </main>
  );
}

export default Home;
