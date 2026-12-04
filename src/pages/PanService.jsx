
import React from "react";
import {
  CreditCard,
  FileText,
  User,
  CalendarDays,
  ShieldCheck,
  Phone,
  Mail,
  MessageCircle,
  Clock,
  AlertTriangle,
  RefreshCw,
  Smartphone,
  MapPin
} from "lucide-react";

import "./PanService.css";

const phone = "6301604797";
const whatsapp = "https://wa.me/916301604797";
const email = "cscmbnr@gmail.com";

const services = [
  {
    number: "01",
    title: "కొత్త PAN కార్డు",
    subtitle: "New PAN Card",
    icon: CreditCard,
    documents: [
      "ఆధార్ కార్డు",
      "పాస్‌పోర్ట్ సైజ్ ఫోటో",
      "సంతకం",
      "మొబైల్ నంబర్",
      "ఈమెయిల్ ఐడీ"
    ]
  },
  {
    number: "02",
    title: "PAN పేరు సవరణ",
    subtitle: "PAN Name Correction",
    icon: User,
    documents: [
      "ప్రస్తుత PAN కార్డు వివరాలు",
      "ఆధార్ కార్డు",
      "సరైన పేరుకు ఆధార పత్రం",
      "మొబైల్ నంబర్",
      "ఈమెయిల్ ఐడీ"
    ]
  },
  {
    number: "03",
    title: "PAN పుట్టిన తేదీ సవరణ",
    subtitle: "PAN Date of Birth Correction",
    icon: CalendarDays,
    documents: [
      "ప్రస్తుత PAN కార్డు వివరాలు",
      "ఆధార్ కార్డు",
      "10వ తరగతి మెమో",
      "జనన ధృవీకరణ పత్రం లేదా అంగీకరించిన ఆధారం"
    ]
  },
  {
    number: "04",
    title: "తండ్రి / తల్లి పేరు సవరణ",
    subtitle: "Father / Mother Name Correction",
    icon: FileText,
    documents: [
      "ప్రస్తుత PAN కార్డు",
      "ఆధార్ కార్డు",
      "సరైన పేరుకు ఆధార పత్రం",
      "అవసరాన్ని బట్టి ఇతర అధికారిక పత్రాలు"
    ]
  },
  {
    number: "05",
    title: "PAN మొబైల్ నంబర్ మార్పు",
    subtitle: "PAN Mobile Number / Email Update",
    icon: Smartphone,
    documents: [
      "ప్రస్తుత PAN కార్డు",
      "ఆధార్ కార్డు",
      "కొత్త మొబైల్ నంబర్",
      "కొత్త ఈమెయిల్ ఐడీ ఉంటే దాని వివరాలు"
    ]
  },
  {
    number: "06",
    title: "PAN కార్డు Reprint",
    subtitle: "Lost PAN / Reprint",
    icon: RefreshCw,
    documents: [
      "PAN నంబర్ లేదా పాత PAN వివరాలు",
      "ఆధార్ కార్డు",
      "రిజిస్టర్డ్ మొబైల్ నంబర్",
      "ఈమెయిల్ ఐడీ"
    ]
  },
  {
    number: "07",
    title: "ఆధార్ చిరునామా మార్పు",
    subtitle: "Aadhaar Address Update Assistance",
    icon: MapPin,
    documents: [
      "ఆధార్ నంబర్ / ఆధార్ కార్డు",
      "కొత్త చిరునామాకు అంగీకరించిన ఆధార పత్రం",
      "రిజిస్టర్డ్ మొబైల్ నంబర్",
      "అవసరమైన ఇతర పత్రాలు"
    ]
  },
  {
    number: "08",
    title: "ఇతర PAN సేవలు",
    subtitle: "Other PAN Services",
    icon: ShieldCheck,
    documents: [
      "PAN వివరాల సవరణ",
      "PAN Reprint సహాయం",
      "PAN సంబంధిత ఇతర సేవలు",
      "సేవ అందుబాటును ముందుగా నిర్ధారించుకోండి"
    ]
  }
];

function PanService() {
  const sendMessage = (serviceName) => {
    const message = `నమస్కారం KMR CSC, నాకు ${serviceName} సేవ కావాలి. దయచేసి వివరాలు తెలియజేయండి.`;
    return `${whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <main className="pan-page">

      {/* HERO SECTION */}
      <section className="pan-hero">

        <span className="pan-badge">
          KMR CSC - మాచన్‌పల్లి గ్రామ సేవా కేంద్రం
        </span>

        <div className="pan-hero-image">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSARwJ5zffmWefGIis3ZRfuUemXf1B-bYWrHOYdF5feXQ&s=10"
            alt="KMR CSC Machanpalli PAN Card Services"
          />
        </div>

        <h1>PAN కార్డు మరియు ఆధార్ సేవలు</h1>

        <p className="pan-telugu">
          కొత్త PAN కార్డు, PAN Correction, PAN మొబైల్
          నంబర్ మార్పు, PAN Reprint మరియు ఆధార్
          చిరునామా మార్పు సహాయం కోసం KMR CSC VLEని సంప్రదించండి.
        </p>

        <a href="#pan-options" className="pan-primary-btn">
          సేవలను చూడండి ↓
        </a>

      </section>

      {/* IMPORTANT INFORMATION */}
      <section className="pan-section">

        <div className="pan-note">
          <h2>📌 ముఖ్యమైన సమాచారం</h2>

          <ul className="pan-documents">
            <li>ఒక వ్యక్తికి ఒక PAN నంబర్ మాత్రమే ఉండాలి.</li>
            <li>ఒకటి కంటే ఎక్కువ PAN నంబర్లు ఉంటే అదనపు PAN విషయంలో అధికారిక విధానాన్ని అనుసరించాలి.</li>
            <li>PAN కార్డు మరియు ఆధార్ వివరాలను జాగ్రత్తగా భద్రపరచుకోండి.</li>
            <li>OTP, PIN, పాస్‌వర్డ్ ఎవరికీ చెప్పవద్దు.</li>
            <li>దరఖాస్తు రకం ఆధారంగా పత్రాలు మారవచ్చు.</li>
          </ul>
        </div>

      </section>

      {/* SERVICES */}
      <section className="pan-section" id="pan-options">

        <div className="pan-heading">
          <span>KMR CSC SERVICES</span>

          <h2>మీకు కావలసిన సేవను ఎంచుకోండి</h2>

          <p>
            అవసరమైన పత్రాలను సిద్ధం చేసుకుని KMR CSC VLEని సంప్రదించండి.
          </p>
        </div>

        <div className="pan-grid">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="pan-card" key={service.number}>

                <div className="pan-service-icon">
                  <Icon size={28} />
                </div>

                <span className="pan-number">
                  {service.number}
                </span>

                <h2>{service.title}</h2>

                <p className="pan-subtitle">
                  {service.subtitle}
                </p>

                <h3>కావలసిన పత్రాలు</h3>

                <ul className="pan-documents">
                  {service.documents.map((document) => (
                    <li key={document}>
                      <span>✓</span>
                      {document}
                    </li>
                  ))}
                </ul>

                <a
                  className="pan-whatsapp-btn"
                  href={sendMessage(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} />
                  KMR CSC ద్వారా సంప్రదించండి
                </a>

              </article>
            );
          })}

        </div>

        <div className="pan-note">
          <h3>ముఖ్యమైన గమనిక</h3>

          <p>
            PAN మరియు Aadhaar సేవలకు అవసరమైన పత్రాలు,
            ఫీజులు మరియు సేవా లభ్యతను ముందుగా KMR CSC VLE
            ద్వారా నిర్ధారించుకోండి. అన్ని పత్రాలు అన్ని
            దరఖాస్తులకు అంగీకరించబడతాయని భావించకండి.
          </p>
        </div>

      </section>

      {/* APPLICATION PROCESS */}
      <section className="pan-section">

        <div className="pan-note">
          <h2>📝 KMR CSC VLE ద్వారా ఎలా దరఖాస్తు చేసుకోవాలి?</h2>

          <ol>
            <li>మీకు కావలసిన సేవను ఎంచుకోండి.</li>
            <li>WhatsApp ద్వారా KMR CSC VLEని సంప్రదించండి.</li>
            <li>అవసరమైన పత్రాల వివరాలను తెలుసుకోండి.</li>
            <li>CSC కేంద్రంలో అవసరమైన పత్రాలను సమర్పించండి.</li>
            <li>ప్రభుత్వ / ప్రొవైడర్ ఫీజు మరియు CSC సేవా ఛార్జీలను ముందుగా తెలుసుకోండి.</li>
            <li>దరఖాస్తు రసీదు మరియు acknowledgement number భద్రంగా ఉంచుకోండి.</li>
          </ol>
        </div>

      </section>

      {/* DELIVERY */}
      <section className="pan-section">

        <div className="pan-note">

          <h2>
            <Clock size={22} />
            PAN కార్డు డెలివరీ సమయం
          </h2>

          <div className="pan-delivery-grid">

            <div>
              <h3>కొత్త PAN కార్డు</h3>
              <p>సుమారు 10–15 రోజులు</p>
            </div>

            <div>
              <h3>PAN Correction</h3>
              <p>సుమారు 10–30 రోజులు</p>
            </div>

          </div>

          <p>
            ఇవి అంచనా సమయాలు మాత్రమే. దరఖాస్తు పరిశీలన,
            ఆమోదం, ప్రింటింగ్ మరియు పోస్టల్ సేవల ఆధారంగా
            డెలివరీ సమయం మారవచ్చు.
          </p>

        </div>

      </section>

      {/* AADHAAR ADDRESS UPDATE INFORMATION */}
      <section className="pan-section">

        <div className="pan-note pan-aadhaar-note">

          <h2>
            <MapPin size={22} />
            ఆధార్ చిరునామా మార్పు - ముఖ్యమైన సమాచారం
          </h2>

          <p>
            మీ ఆధార్ కార్డులో చిరునామా మార్చుకోవాలనుకుంటే,
            కొత్త చిరునామాకు అంగీకరించిన ఆధార పత్రం అవసరం కావచ్చు.
            పత్రాల అంగీకారం మరియు అప్డేట్ విధానం అధికారిక
            UIDAI నిబంధనలపై ఆధారపడి ఉంటాయి.
          </p>

          <p>
            KMR CSC VLEని సంప్రదించి ఈ సేవకు సంబంధించిన
            సహాయం మరియు అందుబాటును ముందుగా నిర్ధారించుకోండి.
          </p>

          <p className="pan-small-warning">
            గమనిక: ఆధార్ అప్డేట్ సేవలు అందించడానికి
            సంబంధిత అధికారిక అనుమతి మరియు సదుపాయం అవసరం.
          </p>

        </div>

      </section>

      {/* ONLY KMR CSC CONTACT */}
      <section className="pan-contact">

        <span className="pan-badge">
          మాచన్‌పల్లి గ్రామ సేవా కేంద్రం
        </span>

        <h2>KMR CSC VLE ద్వారా సేవా సహాయం పొందండి</h2>

        <p>
          PAN కార్డు, PAN Correction, PAN మొబైల్ నంబర్ మార్పు,
          Reprint మరియు అందుబాటులో ఉన్న ఆధార్ సేవల కోసం
          KMR CSC VLE K. Maheshwar Reddyని సంప్రదించండి.
        </p>

        <div className="pan-contact-grid">

          <div className="pan-contact-card">

            <div className="pan-contact-icon">🏢</div>

            <h3>KMR CSC / VLE</h3>

            <p>
              <strong>సంప్రదించవలసిన వ్యక్తి:</strong>
              <br />
              K. Maheshwar Reddy
            </p>

            <p>
              <strong>సేవలు:</strong>
              <br />
              PAN, Correction, Reprint, అందుబాటులో ఉన్న Aadhaar సేవలు
            </p>

            <p className="pan-contact-number">
              <strong>Mobile:</strong> {phone}
            </p>

            <a
              className="pan-primary-btn"
              href={`tel:${phone}`}
            >
              <Phone size={18} />
              Call CSC VLE
            </a>

            <a
              className="pan-whatsapp-btn"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp Now
            </a>

            <a
              className="pan-email-btn"
              href={`mailto:${email}`}
            >
              <Mail size={18} />
              Email CSC
            </a>

          </div>

        </div>

        <p className="pan-village-notice">
          మాచన్‌పల్లి గ్రామ ప్రజలు సేవల వివరాల కోసం
          KMR CSC VLEని సంప్రదించండి.
        </p>

      </section>

      {/* SAFETY */}
      <section className="pan-section">

        <div className="pan-note pan-safety-note">

          <h2>
            <AlertTriangle size={22} />
            మీ వ్యక్తిగత వివరాలను సురక్షితంగా ఉంచుకోండి
          </h2>

          <ul className="pan-documents">
            <li>మీ PAN మరియు Aadhaar వివరాలను జాగ్రత్తగా ఉంచుకోండి.</li>
            <li>OTP, బ్యాంకు PIN, పాస్‌వర్డ్ ఎవరికీ చెప్పవద్దు.</li>
            <li>అవసరం లేనప్పుడు పూర్తి ఆధార్ లేదా PAN ఫోటోలను WhatsAppలో పంపవద్దు.</li>
            <li>మీ పత్రాలను అధికారికంగా అనుమతించబడిన సేవా ప్రక్రియలో మాత్రమే సమర్పించండి.</li>
            <li>మీ వ్యక్తిగత వివరాలను ఈ వెబ్‌సైట్‌లో నమోదు చేయవలసిన అవసరం లేదు.</li>
          </ul>

        </div>

      </section>

      {/* DISCLAIMER */}
      <p className="pan-disclaimer">
        KMR Village Services ఒక స్వతంత్ర స్థానిక సమాచార
        మరియు CSC దరఖాస్తు సహాయక వెబ్‌సైట్ మాత్రమే.
        ఇది ప్రభుత్వ అధికారిక వెబ్‌సైట్ కాదు.
        PAN మరియు Aadhaar దరఖాస్తుల అర్హత, పత్రాలు,
        ఫీజులు, ఆమోదం మరియు సేవల లభ్యత సంబంధిత
        అధికారిక నిబంధనలపై ఆధారపడి ఉంటాయి.
      </p>

    </main>
  );
}

export default PanService;
