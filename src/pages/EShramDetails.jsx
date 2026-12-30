
import { Link } from "react-router-dom";
import "./EShramDetails.css";

const WHATSAPP =
  "https://wa.me/916301604797?text=Hello%2C%20I%20want%20to%20apply%20for%20an%20e-Shram%20Card.%20Please%20share%20the%20details.";

const EShramDetails = () => {
  return (
    <main className="eshram-page">
      <section className="eshram-hero">
        <span className="eshram-tag">KMR CSC – Machanpalli</span>
        <h1>ఈ-శ్రమ్ కార్డు (E-Shram Card)</h1>
        <h2>అసంఘటిత రంగ కార్మికుల కోసం ప్రత్యేక గుర్తింపు</h2>
        <p>
          కార్మికులారా! మీ E-Shram Registration వివరాలు తెలుసుకోండి.
          KMR CSC ద్వారా దరఖాస్తు చేసుకోవడానికి సహాయం పొందండి.
        </p>
        <a className="eshram-button" href={WHATSAPP}>
          WhatsApp ద్వారా సంప్రదించండి
        </a>
      </section>

      <section className="eshram-section">
        <h2>E-Shram Card అంటే ఏమిటి?</h2>
        <p>
          కేంద్ర ప్రభుత్వ కార్మిక మరియు ఉపాధి మంత్రిత్వ శాఖ
          అసంఘటిత రంగ కార్మికుల వివరాలను నమోదు చేయడానికి
          రూపొందించిన వ్యవస్థ E-Shram. Registration విజయవంతమైతే
          12 అంకెల UAN నంబర్‌తో కార్డు పొందవచ్చు.
        </p>
      </section>

      <section className="eshram-section">
        <h2>ఎవరు Apply చేయవచ్చు?</h2>
        <ul>
          <li>వ్యవసాయ కూలీలు</li>
          <li>నిర్మాణ కార్మికులు</li>
          <li>ఇంటి పనులు చేసేవారు</li>
          <li>టైలర్లు మరియు చిన్న వ్యాపారులు</li>
          <li>వీధి వ్యాపారులు</li>
          <li>ఇతర అసంఘటిత రంగ కార్మికులు</li>
        </ul>
        <p>
          సాధారణ అర్హతలు: 16–59 సంవత్సరాల వయస్సు,
          Income Tax payer కాకూడదు, EPFO/ESIC సభ్యత్వం
          ఉండకూడదు. అధికారిక అర్హతలను తప్పనిసరిగా పరిశీలించాలి.
        </p>
      </section>

      <section className="eshram-section">
        <h2>కావలసిన Documents</h2>
        <ul>
          <li>Aadhaar Card</li>
          <li>Aadhaar-linked Mobile Number</li>
          <li>Bank Account Number మరియు IFSC</li>
          <li>వృత్తి వివరాలు</li>
        </ul>
      </section>

      <section className="eshram-section">
        <h2>E-Shram Card ఉపయోగాలు</h2>
        <ul>
          <li>12 అంకెల UAN ద్వారా కార్మికుడికి ప్రత్యేక గుర్తింపు.</li>
          <li>అర్హత ఉన్న ప్రభుత్వ పథకాల సమాచారం తెలుసుకోవచ్చు.</li>
          <li>సంబంధిత సంక్షేమ పథకాలతో అనుసంధానం పొందే అవకాశం.</li>
          <li>ఉపాధి మరియు నైపుణ్యాభివృద్ధి సేవల సమాచారం.</li>
          <li>డిజిటల్ కార్డు ద్వారా మీ Registration వివరాలు పొందవచ్చు.</li>
        </ul>
        <p className="eshram-note">
          గమనిక: E-Shram Card ఉన్నంత మాత్రాన నెలవారీ డబ్బులు,
          పెన్షన్, బీమా లేదా ఉద్యోగం ఆటోమేటిక్‌గా రావు.
          ప్రతి పథకానికి విడిగా అర్హత ఉంటుంది.
        </p>
      </section>

      <section className="eshram-section">
        <h2>Apply ఎలా చేయాలి?</h2>
        <ol>
          <li>మీ అర్హత మరియు Documents పరిశీలించాలి.</li>
          <li>Aadhaar OTP లేదా అవసరమైతే biometric verification చేయాలి.</li>
          <li>Personal, Address, Occupation వివరాలు నమోదు చేయాలి.</li>
          <li>Bank వివరాలు నమోదు చేసి application submit చేయాలి.</li>
          <li>Registration పూర్తయిన తర్వాత UAN Card download చేసుకోవచ్చు.</li>
        </ol>
      </section>

      <section className="eshram-section">
        <h2>Card Download & Delivery</h2>
        <ul>
          <li>Registration విజయవంతమైతే Digital Card PDF పొందవచ్చు.</li>
          <li>KMR CSCలో Card download మరియు print సహాయం పొందవచ్చు.</li>
          <li>PVC card printing/delivery availability ముందుగా Officeలో తెలుసుకోండి.</li>
          <li>Physical printకు వేరే charge ఉండవచ్చు.</li>
        </ul>
      </section>

      <section className="eshram-contact">
        <h2>KMR CSC – Machanpalli</h2>
        <p>
          E-Shram Registration, Card Download మరియు Print
          సహాయం కోసం మా CSC Centreను సంప్రదించండి.
        </p>
        <h3>+91 6301604797</h3>
        <a className="eshram-button" href={WHATSAPP}>
          Apply / Enquiry on WhatsApp
        </a>
        <a
          className="eshram-official"
          href="https://eshram.gov.in/"
          target="_blank"
          rel="noreferrer"
        >
          Official E-Shram Website
        </a>
        <p><Link to="/">← Back to Home</Link></p>
      </section>
    </main>
  );
};

export default EShramDetails;
