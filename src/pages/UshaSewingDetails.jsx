
import { Link } from "react-router-dom";
import "./Courses.css";

const REGISTER_PAGE =
  "https://wa.me/916301604797?text=Hello%2C%20I%20am%20interested%20in%20the%20Usha%20Sewing%20%26%20Tailoring%20Certificate%20Course.%20Please%20share%20the%20course%20details%20and%20registration%20process.";

const USHA_IMAGE =
  "https://vlesociety.com/wp-content/uploads/2023/06/CSC-Usha-1-600x600.jpeg";

const USHA_APP =
  "https://play.google.com/store/search?q=usha%20silai&c=apps";

export default function UshaSewingDetails() {
  const topics = [
    {
      number: "01",
      title: "Sewing Machine Basics",
      description:
        "Learn about sewing machine parts, machine handling, threading and basic stitching techniques.",
    },
    {
      number: "02",
      title: "Measurements & Fabric Cutting",
      description:
        "Understand body measurements, fabric selection, marking and basic cutting methods.",
    },
    {
      number: "03",
      title: "Stitching Techniques",
      description:
        "Learn different stitching methods, seams, finishing and garment stitching basics.",
    },
    {
      number: "04",
      title: "Tailoring Practice",
      description:
        "Develop practical tailoring skills and learn how to make and repair everyday garments.",
    },
  ];

  const benefits = [
    {
      icon: "🏠",
      title: "Work From Home",
      description:
        "Learn skills that can help you start tailoring work from your home.",
    },
    {
      icon: "💼",
      title: "Self Employment",
      description:
        "Build the skills needed to explore self-employment opportunities.",
    },
    {
      icon: "👗",
      title: "Boutique Business",
      description:
        "Use your tailoring knowledge as a foundation for starting a boutique.",
    },
    {
      icon: "💰",
      title: "Income Opportunity",
      description:
        "Explore income opportunities through stitching, alterations and custom orders.",
    },
    {
      icon: "🏅",
      title: "Course Certificate",
      description:
        "Eligible learners can receive a certificate after successfully completing the course requirements.",
    },
    {
      icon: "🌱",
      title: "Improve Your Skills",
      description:
        "Develop confidence and improve your sewing and tailoring knowledge.",
    },
  ];

  const opportunities = [
    "Home-based Tailoring Services",
    "Dress Stitching",
    "Clothing Alterations",
    "Boutique Assistant",
    "Self-Employment",
    "Small Tailoring Business",
  ];

  const faqs = [
    {
      question: "What is the Usha Sewing Machine Course?",
      answer:
        "It is a sewing and tailoring skill-development course designed to help learners understand sewing machine basics and develop tailoring skills.",
    },
    {
      question: "Who can join this course?",
      answer:
        "People interested in learning sewing and tailoring can enquire about registration and eligibility at KMR CSC.",
    },
    {
      question: "Will I get a certificate?",
      answer:
        "Certificate eligibility depends on the course requirements and successful completion. Please confirm the current certificate process during registration.",
    },
    {
      question: "Can I use these skills to earn money?",
      answer:
        "Yes. You can explore tailoring services, alterations and home-based work after developing sufficient practical skills. Income is not guaranteed.",
    },
    {
      question: "How can I register?",
      answer:
        "Contact KMR CSC through WhatsApp at 6301604797 for course details and registration assistance.",
    },
  ];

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
              SKILL DEVELOPMENT COURSE
            </span>

            <h1>
              Usha Sewing Machine & Tailoring Certificate Course
            </h1>

            <p className="analytics-hero-description">
              Learn sewing and tailoring skills through the Usha Silai
              Course. Understand sewing machine basics, fabric cutting,
              measurements and stitching techniques. Build practical
              skills and explore self-employment opportunities.
            </p>

            <div className="analytics-highlights">
              <span>✓ Beginner Friendly</span>
              <span>✓ Skill Development</span>
              <span>✓ Certificate Course</span>
            </div>

            <div className="analytics-hero-actions">
              <a
                href={REGISTER_PAGE}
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
          </div>

          <a
            href={USHA_IMAGE}
            target="_blank"
            rel="noreferrer"
            className="analytics-hero-image-link"
          >
            <img
              src={USHA_IMAGE}
              alt="Usha Sewing Machine Certificate Course"
              className="analytics-hero-image"
            />
          </a>
        </section>

        {/* MAIN CONTENT */}
        <div className="analytics-main-layout">
          <main className="analytics-main-content">
            {/* INTRODUCTION */}
            <section
              className="analytics-section"
              id="course-details"
            >
              <span className="analytics-section-label">
                ABOUT THE COURSE
              </span>

              <h2>Learn Sewing and Tailoring Skills</h2>

              <p>
                కుట్టుపని నేర్చుకోవాలనుకునే వారికి Usha Sewing and
                Tailoring Course ఒక మంచి నైపుణ్య అభివృద్ధి అవకాశం.
                ఈ కోర్సు ద్వారా కుట్టు మిషన్ ఉపయోగించడం, బట్టల
                కొలతలు తీసుకోవడం, కటింగ్ చేయడం మరియు కుట్టుపని
                వంటి ప్రాథమిక అంశాలను నేర్చుకోవచ్చు.
              </p>

              <p>
                ఇంటి వద్ద నుంచే టైలరింగ్ నైపుణ్యాలు అభివృద్ధి
                చేసుకోవాలనుకునే మహిళలు, యువత మరియు ఆసక్తి ఉన్న
                ప్రతి ఒక్కరికీ ఈ కోర్సు ఉపయోగపడుతుంది.
              </p>

              <p>
                కోర్సు నమోదు, అందుబాటులో ఉన్న భాషలు, ఫీజు,
                శిక్షణ విధానం మరియు Certificate వివరాల కోసం
                KMR CSC కేంద్రాన్ని సంప్రదించండి.
              </p>
            </section>

            {/* COURSE TOPICS */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                WHAT YOU WILL LEARN
              </span>

              <h2>Course Learning Topics</h2>

              <p>
                ఈ కోర్సులో కుట్టుపనికి అవసరమైన ప్రాథమిక
                నైపుణ్యాలను దశలవారీగా తెలుసుకోవచ్చు.
              </p>

              <div className="analytics-tools-grid">
                {topics.map((topic) => (
                  <article
                    className="analytics-tool-card"
                    key={topic.number}
                  >
                    <span className="analytics-tool-number">
                      {topic.number}
                    </span>

                    <h3>{topic.title}</h3>

                    <p>{topic.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* BENEFITS */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                COURSE BENEFITS
              </span>

              <h2>Benefits of a Sewing Certificate Course</h2>

              <p>
                కుట్టుపని నేర్చుకోవడం ద్వారా మీకు కొత్త
                నైపుణ్యాలు వస్తాయి. వాటిని ఉపయోగించి స్వయం
                ఉపాధి అవకాశాలను అన్వేషించవచ్చు.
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

            {/* CAREER OPPORTUNITIES */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                CAREER OPPORTUNITIES
              </span>

              <h2>What Can You Do After Learning Tailoring?</h2>

              <p>
                అవసరమైన ప్రాక్టీస్ మరియు అనుభవం పొందిన తర్వాత
                ఈ క్రింది రంగాల్లో అవకాశాలను ప్రయత్నించవచ్చు.
              </p>

              <div className="analytics-jobs">
                {opportunities.map((item) => (
                  <div className="analytics-check" key={item}>
                    ✓ {item}
                  </div>
                ))}
              </div>
            </section>

            {/* WHO CAN JOIN */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                ELIGIBILITY
              </span>

              <h2>Who Can Join This Course?</h2>

              <div className="analytics-project-list">
                <article className="analytics-project-card">
                  <h3>Beginners</h3>
                  <p>
                    కుట్టుపని మొదటిసారి నేర్చుకోవాలనుకునేవారు.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Women & Youth</h3>
                  <p>
                    కొత్త నైపుణ్యాలు నేర్చుకుని స్వయం ఉపాధి
                    అవకాశాలను అన్వేషించాలనుకునేవారు.
                  </p>
                </article>

                <article className="analytics-project-card">
                  <h3>Existing Tailors</h3>
                  <p>
                    ఇప్పటికే టైలరింగ్ చేస్తున్నవారు తమ
                    నైపుణ్యాలను మెరుగుపరుచుకోవాలనుకునేవారు.
                  </p>
                </article>
              </div>

              <p className="analytics-location-note">
                Registration సమయంలో ప్రస్తుత వయస్సు,
                అర్హత మరియు ఇతర కోర్సు నిబంధనలను CSC
                కేంద్రంలో నిర్ధారించుకోండి.
              </p>
            </section>

            {/* CERTIFICATE */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                CERTIFICATION
              </span>

              <h2>Usha Sewing Course Certificate</h2>

              <p>
                కోర్సు నిర్దేశించిన పాఠాలు మరియు అవసరమైన
                పూర్తి ప్రక్రియను విజయవంతంగా పూర్తి చేసిన
                అర్హులైన అభ్యర్థులకు Certificate అందించే
                అవకాశం ఉంటుంది.
              </p>

              <div className="analytics-example">
                <h3>Why is a Certificate Useful?</h3>

                <ul>
                  <li>
                    మీరు నేర్చుకున్న నైపుణ్యాలకు గుర్తింపుగా
                    ఉపయోగపడుతుంది.
                  </li>
                  <li>
                    మీ టైలరింగ్ ప్రొఫైల్‌కు జోడించుకోవచ్చు.
                  </li>
                  <li>
                    స్వయం ఉపాధి ప్రయత్నాల్లో మీ శిక్షణను
                    వివరించడానికి ఉపయోగపడుతుంది.
                  </li>
                </ul>

                <p>
                  Certificate జారీ చేసే విధానం మరియు
                  అర్హతలు సంస్థ నిబంధనలపై ఆధారపడి ఉంటాయి.
                </p>
              </div>
            </section>

            {/* APP */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                LEARNING SUPPORT
              </span>

              <h2>Learn Through Mobile</h2>

              <p>
                Usha Silai learning app మరియు అందుబాటులో
                ఉన్న అధికారిక learning resources గురించి
                నమోదు సమయంలో తెలుసుకోండి.
              </p>

              <a
                href={USHA_APP}
                target="_blank"
                rel="noreferrer"
                className="analytics-secondary-btn"
              >
                Explore Usha Silai App →
              </a>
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

            {/* CTA */}
            <section className="analytics-cta">
              <span className="analytics-section-label">
                START LEARNING
              </span>

              <h2>Start Your Sewing & Tailoring Journey</h2>

              <p>
                Usha Sewing Machine Certificate Course
                గురించి మరిన్ని వివరాలు మరియు Registration
                కోసం KMR CSC ను సంప్రదించండి.
              </p>

              <a
                href={REGISTER_PAGE}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                Register via WhatsApp →
              </a>
            </section>
          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="analytics-demo-sidebar">
            <div className="analytics-demo-heading">
              <span className="analytics-section-label">
                KMR CSC
              </span>

              <h2>Usha Sewing Course</h2>

              <p>
                Learn practical sewing and tailoring skills.
              </p>
            </div>

            <div className="analytics-demo-empty">
              <img
                src={USHA_IMAGE}
                alt="Usha Sewing Course"
                loading="lazy"
              />

              <h3>Interested in This Course?</h3>

              <p>
                Contact us for registration, course
                availability and certificate details.
              </p>
            </div>

            <a
              href={REGISTER_PAGE}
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

              <p>
                KMR CSC – Machanpalli
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
