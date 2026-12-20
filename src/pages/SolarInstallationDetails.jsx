
import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Courses.css";

const REGISTER_URL =
  "https://wa.me/916301604797?text=Hello%2C%20I%20am%20interested%20in%20the%20Solar%20Panel%20Installation%20Technician%20Course.%20Please%20share%20the%20course%20details%20and%20registration%20process.";
const POSTER_IMAGE =
   "/solar.jpeg";

const modules = [
  {
    number: "01",
    title: "Introduction to Solar Energy",
    description:
      "Understand solar energy, solar power systems, renewable energy and how solar panels generate electricity.",
  },
  {
    number: "02",
    title: "Solar Site Survey",
    description:
      "Learn how to inspect an installation site, understand the roof layout, sunlight availability and installation requirements.",
  },
  {
    number: "03",
    title: "Solar PV Components",
    description:
      "Understand solar panels, mounting structures, inverters, cables, connectors and other solar PV system components.",
  },
  {
    number: "04",
    title: "Solar Panel Installation",
    description:
      "Learn the basic concepts of mounting structures, panel positioning and installation procedures.",
  },
  {
    number: "05",
    title: "Electrical Connections",
    description:
      "Understand the basics of solar electrical components, wiring, connections and electrical safety.",
  },
  {
    number: "06",
    title: "Testing & Maintenance",
    description:
      "Learn the purpose of system testing, commissioning, inspection and regular solar panel maintenance.",
  },
];

const benefits = [
  {
    icon: "☀️",
    title: "Renewable Energy Skills",
    description:
      "Understand solar power technology and develop knowledge in the growing renewable energy sector.",
  },
  {
    icon: "🔧",
    title: "Technical Knowledge",
    description:
      "Learn about solar panels, inverters, mounting structures and basic installation processes.",
  },
  {
    icon: "💼",
    title: "Career Opportunities",
    description:
      "Explore opportunities with solar installation companies and renewable energy service providers.",
  },
  {
    icon: "🏠",
    title: "Self-Employment",
    description:
      "Build a foundation for exploring solar service and maintenance business opportunities.",
  },
  {
    icon: "📈",
    title: "Growing Industry",
    description:
      "Develop skills related to solar energy and the increasing use of renewable power systems.",
  },
  {
    icon: "🎓",
    title: "Course Learning",
    description:
      "Follow structured learning material and understand the basic responsibilities of a solar technician.",
  },
];

const opportunities = [
  "Solar Panel Installation Technician",
  "Solar Installation Assistant",
  "Solar System Maintenance Assistant",
  "Solar PV Service Technician",
  "Solar Energy Company Support Staff",
  "Renewable Energy Service Business",
];

const faqs = [
  {
    question: "What is the Solar Panel Installation Technician Course?",
    answer:
      "It is a skill-development course that introduces learners to solar energy, solar PV components, site inspection, installation, electrical safety, testing and maintenance.",
  },
  {
    question: "Who can join this course?",
    answer:
      "People interested in solar energy and technical skill development can enquire about the current eligibility requirements through KMR CSC.",
  },
  {
    question: "What is the course price?",
    answer:
      "The poster shared for this course displays a price of ₹499 on DSP. Please confirm the current price and payment details before registration.",
  },
  {
    question: "Will I receive a certificate?",
    answer:
      "Certificate eligibility and issuing authority depend on the actual course and assessment requirements. Confirm these details on DSP before enrolling.",
  },
  {
    question: "Do I need practical experience?",
    answer:
      "Beginners can enquire about the course. Actual installation work requires appropriate practical training, supervision and electrical safety knowledge.",
  },
  {
    question: "How can I register?",
    answer:
      "Contact KMR CSC on WhatsApp at 6301604797 for registration assistance and course details.",
  },
];

export default function SolarInstallationDetails() {
  useEffect(() => {
    document.title =
      "Solar Panel Installation Course | Technician Training - KMR CSC";

    const description =
      "Explore the Solar Panel Installation Technician Course at KMR CSC, Machanpalli. Learn solar energy basics, PV components, installation, safety and maintenance. Enquire about DSP registration.";

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    );

    if (!metaDescription) {
      metaDescription = document.createElement("meta");
      metaDescription.setAttribute("name", "description");
      document.head.appendChild(metaDescription);
    }

    const previousDescription = metaDescription.getAttribute("content");
    metaDescription.setAttribute("content", description);

    return () => {
      if (previousDescription !== null) {
        metaDescription.setAttribute(
          "content",
          previousDescription
        );
      }
    };
  }, []);

  return (
    <div className="course-details">
      <div className="course-details-container">
        <Link to="/courses" className="back-courses">
          ← Back to Courses
        </Link>

        {/* HERO SECTION */}
        <section className="analytics-hero">
          <div className="analytics-hero-content">
            <span className="analytics-eyebrow">
              CSC SKILL DEVELOPMENT COURSE
            </span>

            <h1>
              Solar Panel Installation Technician Course
            </h1>

            <p className="analytics-hero-description">
              Build your knowledge in solar energy and renewable
              power technology. Learn about solar PV components,
              site inspection, installation basics, electrical
              safety, testing and maintenance.
            </p>

            <div className="analytics-highlights">
              <span>✓ Solar Energy Skills</span>
              <span>✓ Technical Learning</span>
              <span>✓ DSP Course</span>
            </div>

            <div className="analytics-hero-actions">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                Register on WhatsApp →
              </a>

              <a
                href="#course-details"
                className="analytics-secondary-btn"
              >
                Explore Course
              </a>
            </div>

            <div className="analytics-location-note">
              <strong>Poster price: ₹499</strong>
              <p>
                Price shown in the shared poster. Confirm current
                price and availability on DSP before payment.
              </p>
            </div>
          </div>

          <a
            href={POSTER_IMAGE}
            target="_blank"
            rel="noreferrer"
            className="analytics-hero-image-link"
          >
            <img
              src={POSTER_IMAGE}
              alt="Solar Panel Installation Technician Course - Digital India, ESSCI and CSC"
              className="analytics-hero-image"
            />
          </a>
        </section>

        {/* MAIN LAYOUT */}
        <div className="analytics-main-layout">
          <main className="analytics-main-content">
            {/* ABOUT */}
            <section
              className="analytics-section"
              id="course-details"
            >
              <span className="analytics-section-label">
                ABOUT THE COURSE
              </span>

              <h2>Learn Solar Panel Installation Skills</h2>

              <p>
                సౌర విద్యుత్ (Solar Energy) గురించి తెలుసుకోవాలని
                ఆసక్తి ఉందా? Renewable Energy రంగంలో ఉపయోగపడే
                Technical Skills నేర్చుకోవాలనుకుంటున్నారా?
              </p>

              <p>
                Solar Panel Installation Technician Course
                ద్వారా Solar Energy ఎలా పనిచేస్తుంది, Solar
                Panels ఎలా విద్యుత్ ఉత్పత్తి చేస్తాయి, Solar PV
                System లో ఏయే Components ఉంటాయి అనే విషయాలను
                అర్థం చేసుకోవచ్చు.
              </p>

              <p>
                ఈ కోర్సులో Site Survey, Solar Panel Installation
                Basics, Electrical Connections, Safety,
                Testing మరియు Maintenance వంటి అంశాల గురించి
                తెలుసుకోవచ్చు.
              </p>

              <p>
                ఈ శిక్షణ ప్రాథమిక అవగాహనకు ఉపయోగపడుతుంది.
                నిజమైన Installation పనులు చేయడానికి సరైన
                Practical Training మరియు Safety Supervision
                అవసరం.
              </p>
            </section>

            {/* LEARNING MODULES */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                COURSE CURRICULUM
              </span>

              <h2>What Will You Learn?</h2>

              <p>
                Solar Panel Installation Technician పనికి
                అవసరమైన ముఖ్యమైన అంశాలను తెలుసుకోండి.
              </p>

              <div className="analytics-tools-grid">
                {modules.map((module) => (
                  <article
                    className="analytics-tool-card"
                    key={module.number}
                  >
                    <span className="analytics-tool-number">
                      {module.number}
                    </span>

                    <h3>{module.title}</h3>

                    <p>{module.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* COMPONENTS */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                SOLAR TECHNOLOGY
              </span>

              <h2>Understand Solar PV System Components</h2>

              <p>
                ఒక Solar Power System లో ఉపయోగించే ప్రధాన
                భాగాల గురించి తెలుసుకోవడం ఈ రంగంలో ముఖ్యమైన
                ప్రాథమిక నైపుణ్యం.
              </p>

              <div className="analytics-project-list">
                <article className="analytics-project-card">
                  <h3>Solar Panels</h3>
                  <p>
                    సూర్యకాంతిని ఉపయోగించి విద్యుత్ ఉత్పత్తి
                    చేసే Solar PV Panels గురించి తెలుసుకోండి.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Solar Inverter</h3>
                  <p>
                    Solar System లో Inverter పాత్ర మరియు
                    దాని ప్రాథమిక పనితీరును అర్థం చేసుకోండి.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Mounting Structure</h3>
                  <p>
                    Solar Panels ను సరైన విధంగా అమర్చడానికి
                    ఉపయోగించే Structures గురించి తెలుసుకోండి.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Cables & Connectors</h3>
                  <p>
                    Solar PV System లో ఉపయోగించే Electrical
                    Cables మరియు Connectors గురించి తెలుసుకోండి.
                  </p>
                </article>
              </div>
            </section>

            {/* BENEFITS */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                COURSE BENEFITS
              </span>

              <h2>Benefits of Solar Technician Training</h2>

              <p>
                Solar Technology నేర్చుకోవడం ద్వారా Technical
                Knowledge పెంచుకోవచ్చు. Renewable Energy
                రంగంలో అవకాశాలను అన్వేషించవచ్చు.
              </p>

              <div className="analytics-benefit-grid">
                {benefits.map((benefit) => (
                  <article
                    className="analytics-benefit-card"
                    key={benefit.title}
                  >
                    <div className="analytics-check">
                      {benefit.icon}
                    </div>

                    <h3>{benefit.title}</h3>

                    <p>{benefit.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* CAREER */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                CAREER OPPORTUNITIES
              </span>

              <h2>Career Opportunities After Learning</h2>

              <p>
                అవసరమైన శిక్షణ, Practical Experience మరియు
                అర్హతలు పొందిన తర్వాత ఈ క్రింది రంగాల్లో
                ఉద్యోగ అవకాశాలను అన్వేషించవచ్చు.
              </p>

              <div className="analytics-jobs">
                {opportunities.map((job) => (
                  <div className="analytics-check" key={job}>
                    ✓ {job}
                  </div>
                ))}
              </div>

              <p className="analytics-location-note">
                ఉద్యోగాలు లేదా ఆదాయం హామీ కాదు. అవకాశాలు
                మీ నైపుణ్యాలు, అనుభవం మరియు సంస్థల
                అర్హతలపై ఆధారపడి ఉంటాయి.
              </p>
            </section>

            {/* WHO CAN JOIN */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                COURSE ELIGIBILITY
              </span>

              <h2>Who Can Join This Course?</h2>

              <div className="analytics-project-list">
                <article className="analytics-project-card">
                  <h3>Students</h3>
                  <p>
                    Renewable Energy మరియు Technical Skills
                    గురించి నేర్చుకోవాలనుకునే విద్యార్థులు.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Job Seekers</h3>
                  <p>
                    Solar Energy రంగంలో Career Opportunities
                    గురించి తెలుసుకోవాలనుకునేవారు.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Technical Learners</h3>
                  <p>
                    Electrical మరియు Solar Technology పై
                    ఆసక్తి ఉన్నవారు.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Entrepreneurs</h3>
                  <p>
                    Solar Services రంగంలో భవిష్యత్తులో
                    వ్యాపార అవకాశాలను అన్వేషించాలనుకునేవారు.
                  </p>
                </article>
              </div>

              <p className="analytics-location-note">
                Actual admission eligibility మరియు course
                requirements ను DSP లో నమోదు సమయంలో
                నిర్ధారించుకోండి.
              </p>
            </section>

            {/* PRICE */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                COURSE FEE
              </span>

              <h2>Solar Technician Course Price</h2>

              <div className="analytics-example">
                <h3>Poster Displayed Price</h3>

                <h2>₹499</h2>

                <p>
                  మీరు పంపిన CSC course poster లో ₹499
                  ధర చూపించబడింది. ఇది ప్రస్తుత ధర అని
                  నిర్ధారించడానికి DSP లో course details
                  పరిశీలించండి.
                </p>

                <p>
                  Payment చేసే ముందు course name, fee,
                  eligibility మరియు certificate details
                  నిర్ధారించుకోండి.
                </p>

                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="analytics-primary-btn"
                >
                  Enquire on WhatsApp →
                </a>
              </div>
            </section>

            {/* CERTIFICATE */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                CERTIFICATION
              </span>

              <h2>Solar Technician Course Certificate</h2>

              <p>
                Certificate అనేది course requirements,
                assessment మరియు సంబంధిత certification
                process ఆధారంగా అందించబడుతుంది.
              </p>

              <p>
                Certificate ఎవరు జారీ చేస్తారు, assessment
                ఉందా, course completion తర్వాత ఏ document
                వస్తుంది అనే వివరాలను DSP లో ముందుగా
                నిర్ధారించుకోండి.
              </p>
            </section>

            {/* SAFETY */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                IMPORTANT
              </span>

              <h2>Learn Electrical Safety</h2>

              <div className="analytics-example">
                <h3>Safety Comes First</h3>

                <ul>
                  <li>
                    Electrical safety rules గురించి తెలుసుకోండి.
                  </li>
                  <li>
                    సరైన safety equipment ఉపయోగించడం నేర్చుకోండి.
                  </li>
                  <li>
                    Live electrical systems పై అనుమతి లేకుండా
                    పని చేయవద్దు.
                  </li>
                  <li>
                    Installation పనులను trained professional
                    supervision లో మాత్రమే చేయాలి.
                  </li>
                </ul>
              </div>
            </section>

            {/* FAQ */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                FAQ
              </span>

              <h2>Frequently Asked Questions</h2>

              <div className="analytics-project-list">
                {faqs.map((faq) => (
                  <article
                    className="analytics-project-card"
                    key={faq.question}
                  >
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* FINAL CTA */}
            <section className="analytics-cta">
              <span className="analytics-section-label">
                JOIN THE COURSE
              </span>

              <h2>Start Learning Solar Energy Skills</h2>

              <p>
                Solar Panel Installation Technician Course
                గురించి మరిన్ని వివరాలు, DSP Registration,
                Course Fee మరియు Certificate వివరాల కోసం
                KMR CSC ను సంప్రదించండి.
              </p>

              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                Register via WhatsApp →
              </a>
            </section>
          </main>

          {/* SIDEBAR */}
          <aside className="analytics-demo-sidebar">
            <div className="analytics-demo-heading">
              <span className="analytics-section-label">
                KMR CSC
              </span>

              <h2>Solar Technician Course</h2>

              <p>
                Learn about solar energy and installation
                technology.
              </p>
            </div>

            <div className="analytics-demo-empty">
              <img
                src={POSTER_IMAGE}
                alt="Solar Panel Installation Technician course poster"
                loading="lazy"
              />

              <h3>Course Registration</h3>

              <p>
                Contact KMR CSC for course details,
                registration assistance and current
                availability.
              </p>

              <h2>₹499</h2>

              <p>
                Price displayed in the shared poster.
              </p>
            </div>

            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noreferrer"
              className="analytics-demo-register"
            >
              <span>Register on WhatsApp</span>
              <span>→</span>
            </a>

            <div className="analytics-demo-message">
              <p>
                <strong>WhatsApp:</strong> 6301604797
              </p>

              <p>KMR CSC – Machanpalli</p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
