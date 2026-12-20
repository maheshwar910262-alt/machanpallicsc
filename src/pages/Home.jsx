import { useEffect, useState } from "react";
import "./Home.css";
import {
  getNotices,
  getStudyVillageUpdates,
  getAdvertisements,
  API_BASE_URL,
} from "../services/api";
import { Link } from "react-router-dom";

const REGISTRATION_LINK = "https://vinaytechhouse.com/contact-us/";

const PAN_ANNEXURE_LINK =
  "https://www.myutiitsl.com/panonlineservices/tools/Annexure-A.pdf";

// Hero slider images
const heroImages = [
  {
    src: "/images/04.png",
    alt: "Education and learning",
  },
  {
    src: "/images/03.png",
    alt: "Education and learning",
  },
  {
    src: "/images/02.png",
    alt: "Education and learning",
  },
  {
    src: "/images/01.png",
    alt: "Education and learning",
  },
];

// CSC services
const cscServices = [
  {
    category: "Voter ID Services",
    icon: "🗳️",
    items: [
      ["Voter ID Correction – Father Name", "PAN Card లేదా 10th Memo వంటి supporting document."],
      ["Voter ID Correction – Date of Birth", "Voter ID లేదా 10th Memo వంటి DOB proof."],
      ["Voter ID Correction – Husband Name", "Aadhaar, Passport లేదా Bank Passbook వంటి supporting proof."],
      ["Voter ID – Aadhaar Linking", "Voter ID మరియు Aadhaar వివరాలు సిద్ధంగా ఉంచండి."],
      ["New Voter Registration", "కొత్త ఓటరు నమోదు కోసం అర్హత మరియు అవసరమైన పత్రాలను అధికారిక పోర్టల్‌లో నిర్ధారించండి."],
    ],
  },
  {
    category: "PAN Card Services",
    icon: "🪪",
    items: [
      ["New PAN Card", "Aadhaar, Photo, Signature, Email ID మరియు Mobile Number."],
      ["PAN Date of Birth Correction", "Voter ID లేదా 10th Memo వంటి DOB proof."],
      ["PAN Father Name Correction", "అవసరమైతే Gazette / Annexure-A పత్రాన్ని అధికారిక సూచనల ప్రకారం సమర్పించండి."],
      ["PAN – Aadhaar Linking", "PAN మరియు Aadhaar వివరాలను అధికారిక పోర్టల్‌లో తనిఖీ చేయండి."],
    ],
  },
  {
    category: "Aadhaar Services",
    icon: "🆔",
    items: [
      ["Aadhaar Address Update", "చెల్లుబాటు అయ్యే address proof అవసరం. UIDAI నిబంధనలను నిర్ధారించుకోండి."],
    ],
  },
  {
    category: "Government & Digital Services",
    icon: "🏛️",
    items: [
      ["ABHA Health ID", "Digital health account నమోదు సమాచారం మరియు సహాయం."],
      ["e-Shram Card", "అసంఘటిత కార్మికుల నమోదు మరియు వివరాల అప్డేట్ సహాయం."],
      ["Udyam Registration", "చిన్న వ్యాపారాలు మరియు MSME నమోదు సమాచారం."],
      ["DigiLocker KYC", "డిజిటల్ పత్రాలు మరియు KYC సంబంధిత సహాయం."],
      ["PM-Kisan", "PM-Kisan పథకం సమాచారం మరియు ఆన్‌లైన్ దరఖాస్తు సహాయం."],
      ["Tele-Law", "ఉచిత ఆన్‌లైన్ న్యాయ సలహా నమోదు సమాచారం."],
      ["CPGRAMS Complaints", "ప్రభుత్వ శాఖలకు సంబంధించిన ఫిర్యాదుల నమోదు సమాచారం."],
      ["Government Complaints", "Insurance, Land మరియు Pension సంబంధిత ఫిర్యాదుల సమాచారం."],
    ],
  },
  {
    category: "Student & Course Services",
    icon: "🎓",
    items: [
      ["Student Services", "విద్యార్థుల అప్డేట్స్, స్కాలర్‌షిప్‌లు మరియు విద్యా సమాచారం."],
      ["CSC Olympiad", "విద్యార్థుల నమోదు మరియు పరీక్ష సమాచారం."],
      ["NIOS", "NIOS admission మరియు విద్యా సంబంధిత సమాచారం."],
      ["Usha Sewing Machine", "Usha Sewing Machine training మరియు certificate సంబంధిత సహాయం."],
      ["Electric Meter Course", "Electric Meter course వివరాలు మరియు నమోదు సహాయం."],
      ["BCC Computer Course", "Basic Computer Course వివరాలు మరియు నమోదు సహాయం."],
      ["Solar Installation Course", "Solar Installation training మరియు నమోదు సహాయం."],
    ],
  },
  {
    category: "Insurance Services",
    icon: "🛡️",
    items: [
      ["Vehicle Insurance", "Vehicle insurance enquiry and application assistance. Bajaj, HDFC ERGO, Care, IFFCO Tokio, SBI తదితర సంస్థల పాలసీల వివరాల కోసం సంప్రదించండి."],
      ["Cattle Insurance", "పశువుల బీమా వివరాలు, అర్హత మరియు అందుబాటులో ఉన్న పాలసీల సమాచారం."],
    ],
  },
  {
    category: "PVC Card Booking",
    icon: "💳",
    items: [
      ["e-Shram PVC Card", "e-Shram PVC card booking assistance."],
      ["PAN PVC Card", "PAN PVC card booking assistance."],
      ["Aadhaar PVC Card", "Aadhaar PVC card order assistance."],
      ["ABHA PVC Card", "ABHA PVC card booking assistance."],
      ["Driving Licence PVC", "Driving Licence PVC card booking assistance."],
    ],
  },
];

function getList(data) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  if (Array.isArray(data?.value)) return data.value;
  return [];
}

function Home() {
  const [notices, setNotices] = useState([]);
  const [demoClasses, setDemoClasses] = useState([]);
  const [studyVillageUpdates, setStudyVillageUpdates] = useState([]);
  const [advertisements, setAdvertisements] = useState([]);

  const [updatesLoading, setUpdatesLoading] = useState(true);
  const [adsLoading, setAdsLoading] = useState(true);
  const [loading, setLoading] = useState(true);
  const [demoLoading, setDemoLoading] = useState(true);

  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const [search, setSearch] = useState("");

  const filteredCategories = cscServices
    .map((group) => ({
      ...group,
      items: group.items.filter(([title, description]) =>
        `${title} ${description}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    }))
    .filter((group) => group.items.length > 0);

  // Hero slider changes every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroImageIndex(
        (previous) => (previous + 1) % heroImages.length
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // Load notices
  useEffect(() => {
    async function loadNotices() {
      try {
        setLoading(true);
        const data = await getNotices();
        setNotices(getList(data));
      } catch (err) {
        console.error("Notices API error:", err);
        setNotices([]);
      } finally {
        setLoading(false);
      }
    }

    loadNotices();
  }, []);

  // Load demo classes
  useEffect(() => {
    async function loadDemoClasses() {
      try {
        setDemoLoading(true);

        const response = await fetch(`${API_BASE_URL}/demo-classes/`);

        if (!response.ok) {
          throw new Error(`Demo API Error: ${response.status}`);
        }

        const data = await response.json();
        setDemoClasses(getList(data));
      } catch (err) {
        console.error("Demo Classes API error:", err);
        setDemoClasses([]);
      } finally {
        setDemoLoading(false);
      }
    }

    loadDemoClasses();
  }, []);

  // Load Study & Village Updates
  useEffect(() => {
    async function loadUpdates() {
      try {
        setUpdatesLoading(true);
        const data = await getStudyVillageUpdates();
        setStudyVillageUpdates(getList(data));
      } catch (err) {
        console.error("Study & Village Updates API error:", err);
        setStudyVillageUpdates([]);
      } finally {
        setUpdatesLoading(false);
      }
    }

    loadUpdates();
  }, []);

  // Load advertisements
  useEffect(() => {
    async function loadAds() {
      try {
        setAdsLoading(true);
        const data = await getAdvertisements();
        setAdvertisements(getList(data));
      } catch (err) {
        console.error("Advertisements API error:", err);
        setAdvertisements([]);
      } finally {
        setAdsLoading(false);
      }
    }

    loadAds();
  }, []);

  return (
    <main className="kmr-home">

      {/* Homepage Hero */}
      <section className="kmr-hero">
        <div className="kmr-hero-inner">

          <div className="kmr-hero-copy">
            <h1>
              మాచన్‌పల్లి ఆన్‌లైన్ సేవలు & డిజిటల్ సేవా కేంద్రం
            </h1>

            <p>
              మాచన్‌పల్లి గ్రామ ప్రజలకు అన్ని రకాల ఆన్‌లైన్ మరియు డిజిటల్
              సేవలు ఒకే చోట అందిస్తున్నాము. ఆధార్, పాన్ కార్డ్, ఓటర్ ID,
              PVC కార్డుల బుకింగ్, ప్రభుత్వ పథకాల దరఖాస్తులు, విద్యార్థుల
              సేవలు, రైతులకు విత్తనాల సమాచారం మరియు ఆర్డర్ సదుపాయం,
              అందుబాటులో ఉన్న వస్తువుల డెలివరీ వివరాలు వంటి సేవలను
              సులభంగా పొందండి.
            </p>

            <Link to="/all-services" className="kmr-btn">
              అన్ని సేవలను చూడండి
            </Link>
          </div>

          {/* Automatic image slider */}
          <div className="kmr-hero-slider">
            <img
              src={heroImages[heroImageIndex].src}
              alt={heroImages[heroImageIndex].alt}
            />

            <div className="kmr-hero-dots">
              {heroImages.map((image, index) => (
                <button
                  key={index}
                  className={heroImageIndex === index ? "active" : ""}
                  onClick={() => setHeroImageIndex(index)}
                  aria-label={`Show image ${index + 1}`}
                  type="button"
                />
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CSC Services */}
      <section
        className="kmr-section csc-services-section"
        id="csc-services"
      >
        <h2>CSC Services &amp; Required Documents</h2>

        <p className="csc-services-intro">
          మాచన్‌పల్లి ప్రజల కోసం అందుబాటులో ఉన్న ప్రభుత్వ, డిజిటల్, విద్యా,
          బీమా మరియు PVC కార్డు సేవల వివరాలు ఇక్కడ చూడండి.
          ప్రతి సేవకు సంబంధించిన తాజా నిబంధనలను దరఖాస్తు చేసే ముందు
          అధికారిక వెబ్‌సైట్‌లో నిర్ధారించుకోండి.
        </p>

        <div className="csc-search">
          <input
            type="search"
            placeholder="Search PAN, Aadhaar, Voter ID, Insurance..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search CSC services"
          />
        </div>

        {filteredCategories.length === 0 ? (
          <p className="kmr-status">
            సేవలు కనిపించలేదు. మరో పదంతో search చేయండి.
          </p>
        ) : (
          filteredCategories.map((group) => (
            <div className="csc-category" key={group.category}>
              <h3>
                {group.icon} {group.category}
              </h3>

              <div className="kmr-grid">
                {group.items.map(([title, description]) => {

                  // NIOS Admission Page
                  if (title === "NIOS") {
                    return (
                      <Link
                        className="csc-service-item csc-service-link home-nios-card"
                        to="/nios-admission"
                        key={title}
                      >
                        <div className="home-nios-card-content">
                          <span className="home-nios-tag">
                            10th &amp; 12th Admissions
                          </span>

                          <h4>NIOS Open Schooling</h4>

                          <p>
                            చదువు మధ్యలో ఆగిపోయిందా?
                            NIOS ద్వారా 10th లేదా 12th పూర్తి చేయాలనుకుంటున్నారా?
                            KMR CSC Centre లో Admission Application సహాయం పొందండి.
                          </p>

                          <span className="service-link">
                            Admission Details →
                          </span>
                        </div>

                        <img
                          src="/images/nios."
                          alt="NIOS 10th and 12th Admissions at KMR CSC"
                          loading="lazy"
                        />
                      </Link>
                    );
                  }

                  // Cattle Insurance Page
                  if (title === "Cattle Insurance") {
                    return (
                      <Link
                        className="csc-service-item csc-service-link"
                        to="/cattle-insurance"
                        key={title}
                      >
                        <h4>{title}</h4>
                        <p>{description}</p>
                        <span className="service-link">
                          View Details →
                        </span>
                      </Link>
                    );
                  }

                  // Other CSC Services
                  return (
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
                  );
                })}
              </div>
            </div>
          ))
        )}

        {/* Important note */}
        <div className="csc-service-note">
          <strong>ముఖ్య గమనిక:</strong> అవసరమైన పత్రాలు, అర్హత, ఫీజులు మరియు
          సేవల లభ్యత ప్రభుత్వ పోర్టల్ లేదా సంబంధిత సంస్థ నిబంధనల ప్రకారం
          మారవచ్చు. మీ Aadhaar, PAN, OTP లేదా Bank వివరాలను ఎవరితోనూ
          అనవసరంగా పంచుకోవద్దు. బీమా కవరేజ్ పాలసీ నిబంధనలు మరియు
          మినహాయింపులకు లోబడి ఉంటుంది.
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
            No-Code &amp; Low-Code Technology Training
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

          <p
            className="demo-subtitle"
            style={{ color: "#13733d", fontWeight: 700 }}
          >
            Live Online Classes via Zoom | Zoom ద్వారా ప్రత్యక్ష Online తరగతులు
          </p>

          {demoLoading ? (
            <p className="kmr-status">Loading Demo Classes...</p>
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
                      alt={`${demo.course_name || "Course"} demo class`}
                      loading="lazy"
                    />
                  )}

                  <div className="demo-content">
                    <span className="demo-badge">
                      {demo.category === "IT" ? "IT COURSE" : "COURSE"}
                    </span>

                    <h3>{demo.title}</h3>

                    {demo.course_name && (
                      <p>
                        <strong>Course:</strong> {demo.course_name}
                      </p>
                    )}

                    {demo.trainer_name && (
                      <p>
                        <strong>Trainer:</strong> {demo.trainer_name}
                      </p>
                    )}

                    {demo.scheduled_at && (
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
                          )}{" "}
                          IST
                        </div>
                      </div>
                    )}

                    {demo.duration_minutes && (
                      <p className="demo-meta">
                        <strong>Duration:</strong>{" "}
                        {demo.duration_minutes} Minutes
                      </p>
                    )}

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

                    {demo.zoom_url && (
                      <a
                        className="demo-register"
                        style={{
                          marginLeft: "8px",
                          background: "#168044",
                        }}
                        href={demo.zoom_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Join Zoom →
                      </a>
                    )}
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

          {/* YouTube Demo Class Video - inside Demo Classes section */}
          <div className="demo-video-section">
            <div className="demo-video-heading">
              <h2>Watch Our Demo Class</h2>
              <p>
                Watch the video and learn more about our training programs.
              </p>
            </div>

            <div className="demo-video-wrapper">
              <iframe
                src="https://www.youtube-nocookie.com/embed/ATXlYU7DqoQ"
                title="KMR CSC Demo Class Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>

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

      {/* Study & Village Updates */}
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
                      {new Date(item.published_at).toLocaleDateString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                          timeZone: "Asia/Kolkata",
                        }
                      )}
                    </small>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Local Advertisements */}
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