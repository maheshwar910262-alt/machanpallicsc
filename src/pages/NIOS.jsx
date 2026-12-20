
import { Link } from "react-router-dom";
import "./NIOS.css";

const WHATSAPP_LINK =
  "https://wa.me/916301604797?text=" +
  encodeURIComponent(
    "Hello KMR CSC, I want to apply for NIOS 10th / 12th admission. Please share admission details."
  );

const services = [
  {
    icon: "🎓",
    title: "NIOS 10th Admission",
    description:
      "10వ తరగతి పూర్తి చేయాలనుకునే విద్యార్థులకు admission application సహాయం.",
  },
  {
    icon: "📚",
    title: "NIOS 12th Admission",
    description:
      "10వ తరగతి పూర్తి చేసిన విద్యార్థులకు 12వ తరగతి admission సహాయం.",
  },
  {
    icon: "📝",
    title: "Online Registration",
    description:
      "Online application, personal details నమోదు మరియు subject selection సహాయం.",
  },
  {
    icon: "📄",
    title: "Documents Upload",
    description:
      "Photo, signature, Aadhaar మరియు విద్యార్హత పత్రాలను upload చేయడంలో సహాయం.",
  },
  {
    icon: "💳",
    title: "Exam Fee Payment",
    description:
      "అర్హత మరియు అధికారిక schedule ప్రకారం examination fee payment సహాయం.",
  },
  {
    icon: "📋",
    title: "Student Support",
    description:
      "Admission status, examination details మరియు result checking సహాయం.",
  },
];

const documents = [
  "Passport size photograph",
  "Student signature",
  "Date of Birth / Age proof",
  "Aadhaar Card లేదా ఇతర ID proof",
  "Address proof",
  "10th Admission కోసం Class 8 qualification proof లేదా వర్తించే self-declaration",
  "12th Admission కోసం 10th pass marksheet",
  "Category certificate (వర్తిస్తే)",
];

const steps = [
  "KMR CSC Centre కి వచ్చి మీ విద్యార్హత వివరాలు తెలియజేయండి.",
  "మీకు సరిపోయే NIOS course మరియు admission stream గురించి తెలుసుకోండి.",
  "అవసరమైన documents అందించండి.",
  "Online application మరియు subject selection లో సహాయం పొందండి.",
  "అధికారికంగా నిర్ణయించిన fee చెల్లించి application submit చేయండి.",
  "Application acknowledgement / reference details తీసుకోండి.",
];

function NIOS() {
  return (
    <main className="nios-page">
      {/* HERO */}
      <section className="nios-hero">
        <div className="nios-hero-content">
          <span className="nios-label">
            KMR CSC • EDUCATION SUPPORT
          </span>

          <h1>
            NIOS <span>Admissions</span>
          </h1>

          <h2>10th & 12th Open Schooling</h2>

          <p>
            చదువు మధ్యలో ఆగిపోయిందా? మళ్లీ చదువు కొనసాగించాలనుకుంటున్నారా?
            NIOS ద్వారా 10వ తరగతి లేదా 12వ తరగతి పూర్తి చేయడానికి
            KMR CSC Centre లో application సహాయం పొందండి.
          </p>

          <div className="nios-hero-buttons">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="nios-btn nios-btn-primary"
            >
              Apply Through KMR CSC →
            </a>

            <a
              href=""
              target="_blank"
              rel="noopener noreferrer"
              className="nios-btn nios-btn-outline"
            >
              Official NIOS Portal
            </a>
          </div>

          <div className="nios-hero-points">
            <span>✓ 10th Admission</span>
            <span>✓ 12th Admission</span>
            <span>✓ Student Guidance</span>
          </div>
        </div>

        <div className="nios-hero-image">
          <img
            src="/images/nios.png"
            alt="NIOS 10th and 12th admissions at KMR CSC Machanpalli"
          />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="nios-intro">
        <div className="nios-section-heading">
          <span>ABOUT NIOS</span>
          <h2>NIOS అంటే ఏమిటి?</h2>
        </div>

        <p>
          NIOS అంటే National Institute of Open Schooling.
          ఇది భారత ప్రభుత్వ విద్యా మంత్రిత్వ శాఖ పరిధిలో పనిచేసే
          జాతీయ స్థాయి Open Schooling సంస్థ. సాధారణ పాఠశాల విద్యను
          కొనసాగించలేని వారు కూడా తమ పరిస్థితులకు అనుగుణంగా
          చదువుకునే అవకాశం పొందవచ్చు.
        </p>

        <p>
          NIOS లో Secondary (10th), Senior Secondary (12th)
          మరియు Vocational Courses అందుబాటులో ఉంటాయి.
          ఉన్నత విద్య లేదా ఉద్యోగాలకు certificate ఉపయోగించే ముందు
          సంబంధిత సంస్థల eligibility rules తప్పనిసరిగా పరిశీలించాలి.
        </p>
      </section>

      {/* WHO CAN APPLY */}
      <section className="nios-eligibility">
        <div className="nios-section-heading">
          <span>WHO CAN APPLY?</span>
          <h2>ఎవరెవరు Apply చేసుకోవచ్చు?</h2>
          <p>
            మీ విద్యార్హతను బట్టి NIOS లో అందుబాటులో ఉన్న course
            మరియు admission stream ఎంపిక చేసుకోవచ్చు.
          </p>
        </div>

        <div className="nios-eligibility-grid">
          <article className="nios-eligibility-card">
            <div className="nios-card-icon">📘</div>
            <h3>NIOS 10th</h3>
            <p>
              10వ తరగతి పూర్తి చేయాలనుకునే విద్యార్థులు,
              చదువు మధ్యలో ఆపినవారు.
            </p>
            <ul>
              <li>సాధారణంగా కనీస వయస్సు 14 సంవత్సరాలు.</li>
              <li>Class 8 qualification లేదా వర్తించే self-declaration.</li>
              <li>NIOS admission rules వర్తిస్తాయి.</li>
            </ul>
          </article>

          <article className="nios-eligibility-card">
            <div className="nios-card-icon">📗</div>
            <h3>NIOS 12th</h3>
            <p>
              10వ తరగతి పూర్తి చేసి 12వ తరగతి చదవాలనుకునే
              విద్యార్థులు.
            </p>
            <ul>
              <li>సాధారణంగా కనీస వయస్సు 15 సంవత్సరాలు.</li>
              <li>Recognized board నుంచి 10th pass అయి ఉండాలి.</li>
              <li>NIOS admission rules వర్తిస్తాయి.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* CSC SERVICES */}
      <section className="nios-services">
        <div className="nios-section-heading">
          <span>OUR CSC SERVICES</span>
          <h2>KMR CSC లో అందించే NIOS Services</h2>
          <p>
            NIOS admission process లో మీకు అవసరమైన online
            application సహాయం మా Centre లో పొందండి.
          </p>
        </div>

        <div className="nios-services-grid">
          {services.map((service, index) => (
            <article className="nios-service-card" key={index}>
              <div className="nios-service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="nios-documents">
        <div className="nios-documents-content">
          <span className="nios-label">DOCUMENT CHECKLIST</span>
          <h2>Admission కోసం కావలసిన Documents</h2>
          <p>
            Centre కి వచ్చే ముందు వీలైనంత వరకు ఈ documents
            తీసుకురండి. మీ course మరియు admission stream ఆధారంగా
            అదనపు documents అవసరం కావచ్చు.
          </p>

          <ul>
            {documents.map((document, index) => (
              <li key={index}>
                <span>✓</span>
                {document}
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="nios-btn nios-btn-primary"
          >
            Ask About Documents →
          </a>
        </div>

        <div className="nios-documents-side">
          <div className="nios-document-illustration">📑</div>
          <h3>Documents Ready?</h3>
          <p>
            మీ documents తీసుకొని KMR CSC Centre కి రండి.
            Application process గురించి తెలుసుకోండి.
          </p>
        </div>
      </section>

      {/* APPLICATION PROCESS */}
      <section className="nios-process">
        <div className="nios-section-heading">
          <span>HOW TO APPLY</span>
          <h2>KMR CSC లో Application Process</h2>
        </div>

        <div className="nios-steps">
          {steps.map((step, index) => (
            <div className="nios-step" key={index}>
              <span className="nios-step-number">
                {index + 1}
              </span>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* STREAMS */}
      <section className="nios-streams">
        <div className="nios-section-heading">
          <span>ADMISSION OPTIONS</span>
          <h2>NIOS Admission Streams</h2>
        </div>

        <div className="nios-stream-grid">
          <article>
            <h3>Stream 1</h3>
            <p>
              Fresh learners కోసం Secondary మరియు Senior Secondary
              admission. Public Examination ద్వారా చదువు పూర్తి చేసే
              అవకాశం.
            </p>
          </article>

          <article>
            <h3>Stream 2</h3>
            <p>
              ఇతర recognized boards లో 10th లేదా 12th పరీక్షలో
              ఉత్తీర్ణత సాధించని విద్యార్థుల కోసం వర్తించే admission.
            </p>
          </article>

          <article>
            <h3>Stream 3</h3>
            <p>
              Secondary 10th కోసం On-Demand Examination System
              ద్వారా admission.
            </p>
          </article>

          <article>
            <h3>Stream 4</h3>
            <p>
              Senior Secondary 12th కోసం On-Demand Examination
              System ద్వారా admission.
            </p>
          </article>
        </div>
      </section>

      {/* FEES */}
      <section className="nios-fees">
        <div className="nios-section-heading">
          <span>ADMISSION FEES</span>
          <h2>NIOS Fees గురించి</h2>
        </div>

        <p>
          NIOS admission fee, additional subject fee, examination fee
          మరియు practical fee course, category మరియు admission stream
          ఆధారంగా మారవచ్చు. కాబట్టి పాత fee వివరాల ఆధారంగా
          payment చేయవద్దు.
        </p>

        <div className="nios-fee-note">
          <strong>ముఖ్య గమనిక:</strong>
          <span>
            ప్రస్తుత అధికారిక fee వివరాలు NIOS portal లో verify చేసి
            మాత్రమే KMR CSC ద్వారా application process చేయండి.
          </span>
        </div>

        <a
          href="https://machanpallicsc.site/"
          target="_blank"
          rel="noopener noreferrer"
          className="nios-text-link"
        >
          Check Official NIOS Fees →
        </a>
      </section>

      {/* FAQ */}
      <section className="nios-faq">
        <div className="nios-section-heading">
          <span>COMMON QUESTIONS</span>
          <h2>విద్యార్థుల సందేహాలు</h2>
        </div>

        <details>
          <summary>నేను 10th చదవాలంటే KMR CSC కి రావచ్చా?</summary>
          <p>
            అవును. మీ వయస్సు మరియు విద్యార్హత వివరాలతో Centre కి
            రండి. NIOS admission eligibility పరిశీలించి application
            గురించి సహాయం అందిస్తాము.
          </p>
        </details>

        <details>
          <summary>10th పూర్తి చేసినవారు 12th కి Apply చేయవచ్చా?</summary>
          <p>
            అవును. Recognized board నుంచి 10th pass అయి ఉండి
            NIOS eligibility rules పూర్తి చేసినవారు apply చేయవచ్చు.
          </p>
        </details>

        <details>
          <summary>Admission కోసం ఎక్కడికి రావాలి?</summary>
          <p>
            Machanpalli లోని KMR CSC Centre కి వచ్చి NIOS
            admission మరియు online application సహాయం పొందండి.
          </p>
        </details>

        <details>
          <summary>NIOS Certificate ఇతర boards లాగా ఉపయోగపడుతుందా?</summary>
          <p>
            NIOS recognized national board. అయితే higher education,
            competitive examinations మరియు jobs కోసం సంబంధిత
            institution లేదా recruiting authority eligibility rules
            పరిశీలించాలి.
          </p>
        </details>
      </section>

      {/* FINAL CTA */}
      <section className="nios-final-cta">
        <span>YOUR EDUCATION MATTERS</span>
        <h2>మీ చదువును మళ్లీ ప్రారంభించండి!</h2>
        <p>
          NIOS 10th లేదా 12th admission వివరాల కోసం
          KMR CSC Centre కి రండి.
        </p>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="nios-btn nios-btn-light"
        >
          Contact KMR CSC on WhatsApp →
        </a>
      </section>

      {/* OFFICIAL LINKS */}
      <section className="nios-official-links">
        <h2>Official NIOS Links & Contact</h2>

        <a
          href="https://sdmis.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          NIOS Admission Portal
        </a>

        <a
          href="https://www.nios.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          NIOS Official Website
        </a>

        <a
          href="https://digitalseva.csc.gov.in/"
          target="_blank"
          rel="noopener noreferrer"
        >
          CSC Digital Seva Portal
        </a>

        <p>
          NIOS Learner Support: 1800-180-9393
        </p>
        <p>Email: lsc@nios.ac.in</p>
      </section>
    </main>
  );
}

export default NIOS;
