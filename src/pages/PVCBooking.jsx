
import React from "react";
import {
  CreditCard,
  Fingerprint,
  BriefcaseBusiness,
  Car,
  MessageCircle,
  Phone,
  ShieldCheck,
  ClipboardList,
  Clock,
  CheckCircle,
  AlertTriangle
} from "lucide-react";

import "./PVCBooking.css";

const phone = "6301604797";
const whatsapp = "https://wa.me/916301604797";

const services = [
  {
    id: 1,
    title: "ఆధార్ PVC కార్డు",
    subtitle: "Aadhaar PVC Card",
    description:
      "ఆధార్ PVC కార్డు ప్రింటింగ్ / ఆర్డర్ సహాయం కోసం KMR CSC VLEని సంప్రదించండి.",
    icon: Fingerprint,
    documents: [
      "ఆధార్ వివరాలు",
      "రిజిస్టర్డ్ మొబైల్ నంబర్ అవసరాన్ని బట్టి",
      "VLE సూచించిన ఇతర వివరాలు"
    ]
  },
  {
    id: 2,
    title: "PAN PVC కార్డు",
    subtitle: "PAN PVC Card",
    description:
      "PAN కార్డు PVC ప్రింట్ లేదా సంబంధిత సేవ కోసం booking request పంపండి.",
    icon: CreditCard,
    documents: [
      "PAN వివరాలు",
      "పేరు నిర్ధారణ",
      "VLE సూచించిన ఇతర వివరాలు"
    ]
  },
  {
    id: 3,
    title: "e-Shram PVC కార్డు",
    subtitle: "e-Shram Card Print",
    description:
      "e-Shram కార్డు ప్రింటింగ్ సేవ అందుబాటులో ఉందో KMR CSC VLE ద్వారా తెలుసుకోండి.",
    icon: BriefcaseBusiness,
    documents: [
      "e-Shram వివరాలు",
      "రిజిస్టర్డ్ మొబైల్ నంబర్ అవసరాన్ని బట్టి",
      "VLE సూచించిన ఇతర వివరాలు"
    ]
  },
  {
    id: 4,
    title: "Driving Licence PVC కార్డు",
    subtitle: "Driving Licence PVC Card",
    description:
      "Driving Licence PVC ప్రింటింగ్ లేదా అందుబాటులో ఉన్న సేవ గురించి ముందుగా నిర్ధారించుకోండి.",
    icon: Car,
    documents: [
      "Driving Licence వివరాలు",
      "పేరు నిర్ధారణ",
      "VLE సూచించిన ఇతర వివరాలు"
    ]
  }
];

function PVCBooking({ isAdmin = false }) {

  const sendBooking = (service) => {
    const message =
      `నమస్కారం KMR CSC VLE,\n\n` +
      `నాకు ${service} కోసం PVC Card Booking చేయాలి.\n\n` +
      `దయచేసి సేవ అందుబాటు, అవసరమైన పత్రాలు, మొత్తం ఛార్జీలు తెలియజేయండి.\n\n` +
      `పేరు:\n` +
      `గ్రామం: మాచన్‌పల్లి`;

    window.open(
      `${whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="pvc-page">

      {/* HEADER */}
      <section className="pvc-hero">

        <span className="pvc-badge">
          KMR CSC - మాచన్‌పల్లి
        </span>

        <h1>PVC Card Booking Services</h1>

        <p>
          ఆధార్, PAN, e-Shram మరియు Driving Licence
          PVC కార్డుల కోసం KMR CSC VLE ద్వారా booking
          request పంపించండి.
        </p>

        <a href="#pvc-services" className="pvc-main-btn">
          కార్డులు చూడండి ↓
        </a>

      </section>

      {/* SERVICES */}
      <section className="pvc-section" id="pvc-services">

        <div className="pvc-heading">
          <span>OUR CSC SERVICES</span>
          <h2>మీకు కావలసిన PVC కార్డును ఎంచుకోండి</h2>
          <p>
            Book Now నొక్కి KMR CSC VLEకి booking request పంపండి.
          </p>
        </div>

        <div className="pvc-grid">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="pvc-card" key={service.id}>

                <div className="pvc-icon">
                  <Icon size={30} />
                </div>

                <h2>{service.title}</h2>

                <p className="pvc-subtitle">
                  {service.subtitle}
                </p>

                <p className="pvc-description">
                  {service.description}
                </p>

                <h3>కావలసిన వివరాలు</h3>

                <ul>
                  {service.documents.map((doc) => (
                    <li key={doc}>{doc}</li>
                  ))}
                </ul>

                <button
                  className="pvc-book-btn"
                  onClick={() => sendBooking(service.title)}
                >
                  <MessageCircle size={18} />
                  Book Now
                </button>

                <p className="pvc-book-note">
                  Booking request మాత్రమే. VLE నిర్ధారించిన తర్వాతే booking confirm అవుతుంది.
                </p>

              </article>
            );
          })}

        </div>

      </section>

      {/* BOOKING STEPS */}
      <section className="pvc-section">

        <div className="pvc-info">

          <h2>📝 ఎలా Booking చేసుకోవాలి?</h2>

          <div className="pvc-steps">

            <div>
              <span>1</span>
              <h3>కార్డు ఎంచుకోండి</h3>
              <p>మీకు కావలసిన PVC కార్డును ఎంచుకోండి.</p>
            </div>

            <div>
              <span>2</span>
              <h3>Booking Request</h3>
              <p>Book Now నొక్కి WhatsApp ద్వారా request పంపండి.</p>
            </div>

            <div>
              <span>3</span>
              <h3>VLE Confirmation</h3>
              <p>VLE సేవ అందుబాటు, పత్రాలు, ఛార్జీలు తెలియజేస్తారు.</p>
            </div>

            <div>
              <span>4</span>
              <h3>CSC కేంద్రంలో చెల్లింపు</h3>
              <p>Booking నిర్ధారించిన తర్వాత CSC VLE వద్ద చెల్లించండి.</p>
            </div>

          </div>

        </div>

      </section>

      {/* PAYMENT INFORMATION */}
      <section className="pvc-section">

        <div className="pvc-payment">

          <h2>💳 Payment ఎలా చేయాలి?</h2>

          <p>
            Websiteలో ముందుగా ఎలాంటి payment తీసుకోబడదు.
            ముందుగా KMR CSC VLEతో సేవ మరియు ధరను నిర్ధారించుకోండి.
            Booking confirm అయిన తర్వాత CSC కేంద్రంలో చెల్లించండి.
          </p>

          <div className="pvc-payment-points">
            <p><CheckCircle size={18} /> ముందుగా ధరను తెలుసుకోండి.</p>
            <p><CheckCircle size={18} /> VLE నిర్ధారణ తర్వాతే చెల్లించండి.</p>
            <p><CheckCircle size={18} /> చెల్లింపుకు రసీదు తీసుకోండి.</p>
          </div>

        </div>

      </section>

      {/* CONTACT CSC */}
      <section className="pvc-contact">

        <span className="pvc-badge">
          మాచన్‌పల్లి గ్రామ సేవా కేంద్రం
        </span>

        <h2>KMR CSC VLEని సంప్రదించండి</h2>

        <div className="pvc-contact-card">

          <div className="pvc-contact-icon">
            <ClipboardList size={30} />
          </div>

          <h3>K. Maheshwar Reddy</h3>

          <p>CSC Village Level Entrepreneur (VLE)</p>

          <p className="pvc-phone">{phone}</p>

          <a
            href={`tel:${phone}`}
            className="pvc-call-btn"
          >
            <Phone size={18} />
            Call CSC VLE
          </a>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="pvc-whatsapp-btn"
          >
            <MessageCircle size={18} />
            WhatsApp CSC VLE
          </a>

        </div>

      </section>

      {/* FRAUD SAFETY */}
      <section className="pvc-section">

        <div className="pvc-safety">

          <h2>
            <ShieldCheck size={23} />
            మోసాల పట్ల జాగ్రత్తగా ఉండండి
          </h2>

          <ul>
            <li>మా CSC VLE నిర్ధారించకుండా ఎవరికీ డబ్బులు పంపవద్దు.</li>
            <li>తెలియని వ్యక్తుల UPI ID లేదా QR కోడ్‌కు డబ్బులు చెల్లించవద్దు.</li>
            <li>OTP, ATM PIN, UPI PIN ఎవరికీ చెప్పవద్దు.</li>
            <li>మీ ఆధార్ మరియు PAN పూర్తి ఫోటోలను పబ్లిక్‌గా పంపవద్దు.</li>
            <li>మీ booking వివరాలు KMR CSC VLEతో నిర్ధారించుకోండి.</li>
            <li>చెల్లింపు చేసినప్పుడు రసీదు తీసుకోండి.</li>
          </ul>

          <p className="pvc-warning">
            <AlertTriangle size={18} />
            జాగ్రత్త: WhatsAppలో booking message పంపడం మాత్రమే.
            అది confirmed booking లేదా payment receipt కాదు.
          </p>

        </div>

      </section>

      {/* ADMIN CARD */}
      {isAdmin && (
        <section className="pvc-admin-section">

          <div className="pvc-admin-card">

            <div className="pvc-icon">
              <ClipboardList size={28} />
            </div>

            <h2>Admin Booking Management</h2>

            <p>
              PVC card booking requests, pending bookings,
              confirmed bookings మరియు completed bookings నిర్వహించండి.
            </p>

            <a href="/admin/bookings" className="pvc-admin-btn">
              Open Admin Dashboard
            </a>

          </div>

        </section>
      )}

      {/* FOOTER */}
      <p className="pvc-disclaimer">
        KMR Village Services ఒక స్వతంత్ర స్థానిక CSC సమాచార
        మరియు సహాయక వెబ్‌సైట్ మాత్రమే. PVC కార్డు ప్రింటింగ్,
        ఆర్డర్ మరియు సంబంధిత సేవల లభ్యతను KMR CSC VLE ముందుగా
        నిర్ధారిస్తారు. అన్ని కార్డులు ప్రభుత్వ PVC కార్డులని
        లేదా ప్రభుత్వ ఆమోదిత ప్రింటింగ్ అని భావించకండి.
      </p>

    </main>
  );
}

export default PVCBooking;
