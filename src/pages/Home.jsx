
import { useEffect, useState } from "react";
import {
  getServices,
  getNotices,
  getStudyVillageUpdates,
  getAdvertisements,
  API_BASE_URL,
} from "../services/api";
import { Link } from "react-router-dom";


const REGISTRATION_LINK = "https://vinaytechhouse.com/contact-us/";

// Homepage hero slider images
const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
    alt: "Digital services and computer technology",
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    alt: "Students learning together",
  },
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=80",
    alt: "Computer and web development",
  },
  {
    src: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1000&q=80",
    alt: "Education and learning",
  },
];


// CSC services and document guidance supplied for the Machanpalli homepage.
// Requirements can vary by portal; users should verify before applying.
const cscServices = [
  {
    category: "Voter ID",
    icon: "🗳️",
    items: [
      ["Voter ID Correction – Father Name", "PAN Card లేదా 10th Memo వంటి supporting document."],
      ["Voter ID Correction – Date of Birth", "Voter ID లేదా 10th Memo."],
      ["Voter ID Correction – Husband Name", "Aadhaar, Passport లేదా Bank Passbook వంటి supporting proof."],
      ["Voter ID – Aadhaar Linking", "Voter ID మరియు Aadhaar వివరాలు సిద్ధంగా ఉంచండి."],
      ["New Voter Registration", "అర్హత మరియు అవసరమైన పత్రాలను అధికారిక పోర్టల్‌లో నిర్ధారించండి."],
    ],
  },
  {
    category: "PAN Card",
    icon: "🪪",
    items: [
      ["New PAN Card", "Aadhaar, Photo, Signature, Email ID మరియు Mobile Number."],
      ["PAN Date of Birth Correction", "Voter ID లేదా 10th Memo వంటి DOB proof."],
      ["PAN Father Name Correction", "Gazette / Annexure-A అవసరమైతే అధికారిక సూచనల ప్రకారం సమర్పించండి."],
      ["PAN – Aadhaar Linking", "PAN మరియు Aadhaar వివరాలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి."],
    ],
  },
  {
    category: "Aadhaar Services",
    icon: "🆔",
    items: [
      ["Aadhaar Address Update", "చెల్లుబాటు అయ్యే address proof అవసరం; UIDAI నిబంధనలు చూడండి."],
      ["Aadhaar PVC Card", "PVC card order / booking assistance."],
    ],
  },
  {
    category: "Government & Digital Services",
    icon: "🏛️",
    items: [
      ["e-Shram Card", "అసంఘటిత కార్మికుల నమోదు సహాయం."],
      ["ABHA Health ID", "Digital health account నమోదు సమాచారం."],
      ["PM-Kisan", "పథకం సమాచారం మరియు ఆన్‌లైన్ దరఖాస్తు సహాయం."],
      ["DigiLocker", "డిజిటల్ పత్రాలు మరియు సర్టిఫికెట్ల సమాచారం."],
      ["Driving Licence PVC", "DL PVC card booking assistance."],
      ["Vehicle Insurance", "ప్రస్తుతం అందుబాటులో ఉన్న vehicle insurance assistance."],
      ["Tele-Law", "ఉచిత ఆన్‌లైన్ న్యాయ సలహా నమోదు సమాచారం."],
      ["Government Complaints", "CPGRAMS, Insurance, Land మరియు Pension complaints సహాయం."],
    ],
  },
  {
    category: "Student & Certificate Services",
    icon: "🎓",
    items: [
      ["Student Services", "విద్యార్థుల అప్డేట్స్ మరియు అందుబాటులో ఉన్న ఆన్‌లైన్ సేవలు."],
      ["CSC Olympiad", "విద్యార్థుల నమోదు మరియు సమాచారం."],
      ["Usha Sewing Machine Certificate", "సర్టిఫికెట్ సంబంధిత సమాచారం మరియు సహాయం."],
      ["Electrician Certificate", "సర్టిఫికెట్ సంబంధిత సమాచారం మరియు సహాయం."],
    ],
  },
];

const PAN_ANNEXURE_LINK = "https://www.myutiitsl.com/panonlineservices/tools/Annexure-A.pdf";

function Home() {
  const [services, setServices] = useState([]);
  const [notices, setNotices] = useState([]);
  const [demoClasses, setDemoClasses] = useState([]);
  const [popupDemo, setPopupDemo] = useState(null);
  const [studyVillageUpdates, setStudyVillageUpdates] = useState([]);
  const [advertisements, setAdvertisements] = useState([]);
  const [updatesLoading, setUpdatesLoading] = useState(true);
  const [adsLoading, setAdsLoading] = useState(true);

  const [loading, setLoading] = useState(true);
  const [demoLoading, setDemoLoading] = useState(true);
  const [error, setError] = useState("");
  const [heroImageIndex, setHeroImageIndex] = useState(0);

  // Automatically change the homepage hero image every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIndex((previous) => (previous + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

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

    async function loadStudyVillageUpdates() {
      try {
        setUpdatesLoading(true);
        const data = await getStudyVillageUpdates();
        const items = Array.isArray(data)
          ? data
          : data.results || data.value || [];
        setStudyVillageUpdates(items);
      } catch (err) {
        console.error("Study & Village Updates API error:", err);
        setStudyVillageUpdates([]);
      } finally {
        setUpdatesLoading(false);
      }
    }

    async function loadAdvertisements() {
      try {
        setAdsLoading(true);
        const data = await getAdvertisements();
        const items = Array.isArray(data)
          ? data
          : data.results || data.value || [];
        setAdvertisements(items);
      } catch (err) {
        console.error("Advertisements API error:", err);
        setAdvertisements([]);
      } finally {
        setAdsLoading(false);
      }
    }

    loadHomeData();
    loadDemoClasses();
    loadStudyVillageUpdates();
    loadAdvertisements();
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
          padding: 55px 20px;
          background: linear-gradient(120deg, #eaf4ff, #f5f9ff);
        }

        .kmr-hero-inner {
          max-width: 1150px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 35px;
        }

        .kmr-hero-copy {
          text-align: left;
        }

        .kmr-hero h1 {
          color: #123c70;
          font-size: clamp(28px, 5vw, 44px);
          margin: 0 0 15px;
        }

        .kmr-hero p {
          max-width: 600px;
          margin: 0 0 25px;
          line-height: 1.8;
          color: #4b5563;
        }

        .kmr-hero-slider {
          position: relative;
          overflow: hidden;
          border-radius: 18px;
          height: 330px;
          box-shadow: 0 8px 25px rgba(0,0,0,.12);
        }

        .kmr-hero-slider img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          animation: heroFade 0.8s ease;
        }

        @keyframes heroFade {
          from { opacity: 0.4; }
          to { opacity: 1; }
        }

        .kmr-hero-dots {
          position: absolute;
          bottom: 14px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: center;
          gap: 8px;
        }

        .kmr-hero-dot {
          width: 10px;
          height: 10px;
          padding: 0;
          border: 0;
          border-radius: 50%;
          background: white;
          opacity: 0.6;
          cursor: pointer;
        }

        .kmr-hero-dot.active {
          opacity: 1;
          background: #0756a5;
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


        .csc-services-intro {
          text-align: center;
          max-width: 850px;
          margin: 0 auto 28px;
          color: #52647a;
          line-height: 1.8;
        }
        .csc-category {
          margin: 28px 0;
        }
        .csc-category h3 {
          color: #164b83;
          margin: 0 0 14px;
          font-size: 22px;
        }
        .csc-service-item {
          border: 1px solid #e5eaf0;
          border-radius: 12px;
          padding: 16px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(0,0,0,.04);
        }
        .csc-service-item h4 {
          margin: 0 0 8px;
          color: #164b83;
        }
        .csc-service-item p {
          margin: 0;
          color: #586579;
          line-height: 1.65;
        }
        .csc-service-note {
          margin-top: 24px;
          padding: 16px;
          background: #fff8e8;
          border-left: 4px solid #d69e24;
          color: #654f20;
          line-height: 1.7;
          border-radius: 8px;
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

        /* Study and Village Updates */
        .village-update-card,
        .advertisement-card {
          overflow: hidden;
          border: 1px solid #e5eaf0;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 3px 12px rgba(0,0,0,.05);
        }

        .village-update-image,
        .advertisement-image {
          display: block;
          width: 100%;
          height: 190px;
          object-fit: cover;
        }

        .village-update-content,
        .advertisement-content {
          padding: 18px;
        }

        .village-update-content h3,
        .advertisement-content h3 {
          margin: 0 0 10px;
          color: #164b83;
        }

        .village-update-content p,
        .advertisement-content p {
          color: #586579;
          line-height: 1.7;
          white-space: pre-line;
        }

        .update-category {
          display: inline-block;
          margin-bottom: 10px;
          padding: 5px 10px;
          border-radius: 20px;
          background: #eaf4ff;
          color: #0756a5;
          font-size: 12px;
          font-weight: 700;
        }

        .advertisement-link {
          display: inline-block;
          margin-top: 8px;
          padding: 10px 16px;
          border-radius: 7px;
          background: #0756a5;
          color: #fff !important;
          text-decoration: none;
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

        @media(max-width: 700px) {
          .kmr-hero {
            padding: 45px 16px;
          }

          .kmr-hero-inner {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .kmr-hero-copy {
            text-align: center;
          }

          .kmr-hero-slider {
            height: 230px;
          }
        }

        @media(max-width: 600px) {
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
        <div className="kmr-hero-inner">
          <div className="kmr-hero-copy">
            <h1>KMR CSC – Machanpalli</h1>

            <p>
              Welcome to KMR CSC Machanpalli. Find information about digital
              services, student updates and village services in one place.
            </p>

            <a className="kmr-btn" href="#services">
              Explore Services
            </a>
          </div>

          <div className="kmr-hero-slider">
            <img
              key={heroImageIndex}
              src={heroImages[heroImageIndex].src}
              alt={heroImages[heroImageIndex].alt}
            />

            <div className="kmr-hero-dots">
              {heroImages.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  className={`kmr-hero-dot ${
                    heroImageIndex === index ? "active" : ""
                  }`}
                  onClick={() => setHeroImageIndex(index)}
                  aria-label={`Show image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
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

      {/* Services and document guidance supplied by KMR CSC */}
      <section className="kmr-section" id="csc-services">
        <h2>CSC Services &amp; Required Documents</h2>
        <p className="csc-services-intro">
          మాచన్‌పల్లి ప్రజల కోసం అందుబాటులో ఉన్న సేవలు మరియు సాధారణంగా అవసరమయ్యే
          పత్రాల వివరాలు ఇక్కడ చూడండి. ప్రతి సేవకు సంబంధించిన తాజా నిబంధనలను
          దరఖాస్తు చేసే ముందు అధికారిక వెబ్‌సైట్‌లో నిర్ధారించుకోండి.
        </p>

        {cscServices.map((group) => (
          <div className="csc-category" key={group.category}>
            <h3>{group.icon} {group.category}</h3>
            <div className="kmr-grid">
              {group.items.map(([title, description]) => (
                <article className="csc-service-item" key={title}>
                  <h4>{title}</h4>
                  <p>{description}</p>
                  {title === "PAN Father Name Correction" && (
                    <p style={{ marginTop: "10px" }}>
                      <a
                        href={PAN_ANNEXURE_LINK}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Gazette / Annexure-A Form చూడండి →
                      </a>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        ))}

        <div className="csc-service-note">
          <strong>ముఖ్య గమనిక:</strong> అవసరమైన పత్రాలు, అర్హత, ఫీజులు మరియు
          సేవల లభ్యత ప్రభుత్వ పోర్టల్ నిబంధనల ప్రకారం మారవచ్చు. మీ Aadhaar,
          PAN, OTP లేదా Bank వివరాలను ఎవరితోనూ అనవసరంగా పంచుకోవద్దు.
        </div>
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

      {/* Study & Village Updates managed from Django Admin */}
      <section className="kmr-section" id="study-village-updates">
        <h2>Study &amp; Village Updates</h2>
        <p className="csc-services-intro">
          విద్య, గ్రామ సమాచారం, ప్రభుత్వ పథకాలు మరియు ముఖ్యమైన తాజా
          అప్డేట్స్‌ను ఇక్కడ తెలుసుకోండి.
        </p>

        {updatesLoading ? (
          <p className="kmr-status">Loading updates...</p>
        ) : studyVillageUpdates.length === 0 ? (
          <p className="kmr-status">
            కొత్త Study &amp; Village Updates త్వరలో అందుబాటులో ఉంటాయి.
          </p>
        ) : (
          <div className="kmr-grid">
            {studyVillageUpdates.map((item) => (
              <article className="village-update-card" key={item.id}>
                {item.image && (
                  <img
                    className="village-update-image"
                    src={item.image}
                    alt={item.title || "Study and village update"}
                    loading="lazy"
                  />
                )}
                <div className="village-update-content">
                  <span className="update-category">
                    {item.category_display || item.category || "Update"}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.published_at && (
                    <small>
                      {new Date(item.published_at).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        timeZone: "Asia/Kolkata",
                      })}
                    </small>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Approved, paid and currently active advertisements only */}
      <section className="kmr-section" id="advertisements">
        <h2>Local Advertisements</h2>
        <p className="csc-services-intro">
          స్థానిక వ్యాపారాలు మరియు సేవల ప్రకటనలు.
        </p>

        {adsLoading ? (
          <p className="kmr-status">Loading advertisements...</p>
        ) : advertisements.length === 0 ? (
          <p className="kmr-status">
            ప్రస్తుతం ప్రకటనలు అందుబాటులో లేవు.
          </p>
        ) : (
          <div className="kmr-grid">
            {advertisements.map((ad) => (
              <article className="advertisement-card" key={ad.id}>
                {ad.image && (
                  <img
                    className="advertisement-image"
                    src={ad.image}
                    alt={ad.title || "Local advertisement"}
                    loading="lazy"
                  />
                )}
                <div className="advertisement-content">
                  <h3>{ad.title}</h3>
                  {ad.description && <p>{ad.description}</p>}
                  {ad.link && (
                    <a
                      className="advertisement-link"
                      href={ad.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      More Details →
                    </a>
                  )}
                </div>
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
