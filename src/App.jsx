
import { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";

import ServiceCard from "./components/ServiceCard";
import StudentServices from "./pages/StudentServices";
import PanService from "./pages/PanService";
import ServiceInfo from "./pages/ServiceInfo";
import VoterPage from "./pages/VoterPage";
import DemoPopup from "./components/DemoPopup";
import "./App.css";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import studentsImage from "./assets/logocsc.png";
import FreeDemo from "./pages/FreeDemo";
import freeDemoImage from "./assets/free-demo-class.png";
import studentUpdatesImage from "./assets/student-updates.jpg";
import NIOS from "./pages/NIOS";
import About from "./pages/About";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SEO from "./components/SEO";
import VillageServices from "./pages/VillageServices";
import BloodDonation from "./pages/BloodDonation";
import Reviews from "./pages/Reviews";
import DigitalMarketing from "./pages/DigitalMarketing";
import EShramDetails from "./pages/EShramDetails";
import PVCBooking from "./pages/PVCBooking";
import AllServices from "./pages/AllServices";
import DynamicServiceDetails from "./pages/DynamicServiceDetails";
import BookingForm from "./pages/BookingForm";
import Contact from "./pages/Contact";
import CattleInsurance from "./pages/CattleInsurance";
import HomePage from "./pages/Home";
const services = [
  {
    title: "PAN Card",
    description: "కొత్త PAN కార్డు మరియు సవరణ వివరాలు.",
    icon: "🪪",
    link: "/pan",
    internal: true,
  },
  {
    title: "Aadhaar Services",
    description: "ఆధార్ సేవలు మరియు అధికారిక సమాచారం.",
    icon: "🆔",
    link: "https://uidai.gov.in/",
  },
  {
    title: "Voter ID",
    description: "ఓటరు నమోదు మరియు వివరాల సవరణ.",
    icon: "🗳️",
    link: "/voter",
    internal: true,
  },
  {
    title: "ABHA Card",
    description: "డిజిటల్ హెల్త్ అకౌంట్ సమాచారం.",
    icon: "🏥",
    link: "/all-services",
  },
  {
    title: "e-Shram Card",
    description: "అసంఘటిత కార్మికుల రిజిస్ట్రేషన్ సమాచారం.",
    icon: "👷",
    link: "/all-services",
  },
  {
    title: "DigiLocker",
    description: "డిజిటల్ పత్రాలు మరియు సర్టిఫికెట్లు.",
    icon: "📁",
    link: "/all-services",
  },
  {
    title: "Student Services",
    description: "విద్యార్థుల స్కాలర్‌షిప్‌లు మరియు విద్యా సమాచారం.",
    icon: "🎓",
    link: "/all-services",
    internal: true,
  },
  {
    title: "Tele-Law",
    description: "ఆన్‌లైన్ న్యాయ సహాయం గురించి సమాచారం.",
    icon: "⚖️",
    link: "/all-services",
  },
];


const updates = [
  {
    title: "Student Updates",
    image: studentUpdatesImage,
    description: "Student news, scholarships and education updates.",
    link: "/student-updates",
    button: "View Updates →",
    internal: true,
  },
  {
    title: "Free Demo Classes",
    image: freeDemoImage,
    description:
      "ఉచిత డెమో క్లాసులు, రిజిస్ట్రేషన్ మరియు కొత్త బ్యాచ్ వివరాలు.",
    link: "/free-demo",
    button: "Register Now →",
    internal: true,
  },
  {
    title: "Village Information",
    image: "/images/village-services.jpg",
    description:
      "మాచన్‌పల్లి గ్రామ సమాచారం, ప్రభుత్వ పథకాలు మరియు స్థానిక సేవలు.",
    link: "/village-services",
    button: "View Village Services →",
    internal: true,
  },
  {
    title: "PVC Card Booking",
    description:
      "Aadhaar, PAN, e-Shram, Driving Licence PVC Card Booking.",
    link: "/pvc-booking",
    button: "Book PVC Card →",
    internal: true,
  },
  {
    title: "Blood Donation Information",
    description:
      "Find verified blood banks and donation centres in Hyderabad and Mahabubnagar.",
    link: "/blood-donation",
    button: "Find Blood Banks →",
    internal: true,
  },
];


function Home() {
  const [search, setSearch] = useState("");

  const filteredServices = services.filter((service) =>
    service.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="tag">WELCOME TO MACHANPALLI</span>

          <h1>Village Online Services in Machanpalli</h1>

          <p>
            మాచన్‌పల్లి గ్రామ ప్రజలకు ప్రభుత్వ ఆన్‌లైన్ సేవలు,
            PAN కార్డు సమాచారం, ఆధార్ సేవలు, విద్యార్థుల
            స్కాలర్‌షిప్‌లు మరియు డిజిటల్ సేవల వివరాలు
            ఒకే చోట తెలుసుకోండి.
          </p>

          <a className="primary-btn" href="#services">
            Explore Services →
          </a>
        </div>

        <img
          src={studentsImage}
          alt="Student Services"
          className="service-image"
        />
      </section>


      {/* ABOUT SECTION */}
      <section className="section" id="about">
        <div className="section-heading">
          <span className="tag">ABOUT OUR CENTRE</span>

          <h2>Digital Services for Our Village</h2>

          <p>
            గ్రామ ప్రజలకు ఆన్‌లైన్ దరఖాస్తులు, ప్రభుత్వ పథకాలు,
            విద్యార్థుల అప్డేట్స్ మరియు అధికారిక వెబ్‌సైట్
            లింకుల గురించి సులభమైన సమాచారం అందించడమే మా లక్ష్యం.
          </p>
        </div>
      </section>


      {/* UPDATES SECTION */}
      <section className="section updates-section" id="updates">
        <div className="section-heading">
          <span className="tag">LATEST INFORMATION</span>

          <h2>Village Updates &amp; Information</h2>

          <p>
            విద్యార్థులు మరియు గ్రామ ప్రజలకు ఉపయోగపడే
            ముఖ్యమైన సమాచారం ఇక్కడ తెలుసుకోండి.
          </p>
        </div>

        <div className="updates-grid">
          {updates.map((item) => (
            <article className="update-card" key={item.title}>

              {item.image && (
                <img src={item.image} alt={item.title} />
              )}

              <div className="update-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                {item.internal ? (
                  <Link className="update-btn" to={item.link}>
                    {item.button}
                  </Link>
                ) : item.link.startsWith("#") ? (
                  <a className="update-btn" href={item.link}>
                    {item.button}
                  </a>
                ) : (
                  <a
                    className="update-btn"
                    href={
                      item.link === "YOUR_DEMO_REGISTRATION_LINK"
                        ? "#contact"
                        : item.link
                    }
                    target={
                      item.link === "YOUR_DEMO_REGISTRATION_LINK"
                        ? undefined
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                  >
                    {item.link === "YOUR_DEMO_REGISTRATION_LINK"
                      ? "Contact for Demo →"
                      : item.button}
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>


      {/* STUDENT SECTION - CURRENTLY DISABLED */}
      {/*
      <section className="section" id="students">
        <div className="section-heading">
          <span className="tag">FOR STUDENTS</span>
          <h2>Student Services</h2>
          <p>
            స్కాలర్‌షిప్‌లు మరియు విద్యార్థుల దరఖాస్తుల
            సమాచారం కోసం అధికారిక లింకులు ఉపయోగించండి.
          </p>

          <a
            className="primary-btn"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            National Scholarship Portal →
          </a>
        </div>
      </section>
      */}


      {/* ONLINE SERVICES SECTION */}
      <section className="section services-section" id="services">
        <div className="section-heading">
          <span className="tag">ONLINE SERVICES</span>

          <h2>Government &amp; Digital Services</h2>

          <p>
            మీకు కావలసిన సేవను ఎంచుకుని అధికారిక వెబ్‌సైట్‌లో
            వివరాలు తెలుసుకోండి.
          </p>
        </div>

        <div className="service-search">
          <input
            type="search"
            placeholder="Search PAN, Aadhaar, Voter ID..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search services"
          />
        </div>

        <div className="services-grid">
          {filteredServices.map((service) =>
            service.internal ? (
              <Link
                className="service-card"
                to={service.link}
                key={service.title}
              >
                <span className="service-icon">{service.icon}</span>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <span className="service-link">
                  View Details →
                </span>
              </Link>
            ) : (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                icon={service.icon}
                link={service.link}
              />
            )
          )}
        </div>

        {filteredServices.length === 0 && (
          <p className="no-results">
            Services కనిపించలేదు. మరో పదంతో search చేయండి.
          </p>
        )}

        <p className="disclaimer">
          సేవల అర్హత, ఫీజులు మరియు పత్రాలు మారవచ్చు.
          దరఖాస్తు చేసే ముందు అధికారిక పోర్టల్‌లో నిర్ధారించుకోండి.
          ఇది స్వతంత్ర గ్రామ సమాచార వెబ్‌సైట్ మాత్రమే.
        </p>
      </section>


      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <span className="tag">MACHANPALLI VILLAGE</span>

        <h2>Online Services కోసం సహాయం కావాలా?</h2>

        <p>
          గ్రామ సేవల సమాచారం కోసం కేంద్రాన్ని సంప్రదించండి.
        </p>

        <p>
          <strong>Village:</strong> Machanpalli
        </p>

        <p>
          <strong>Contact Person:</strong> Mr. K. Mallikarjun Reddy
        </p>

        <p>
          PAN దరఖాస్తు సహాయం మంచన్‌పల్లి గ్రామ ప్రజల కోసం మాత్రమే.
        </p>

        <a className="primary-btn" href="tel:63016047947">
          Call VLE KMR
        </a>
      </section>

    </main>
  );
}


function App() {
  return (
    <div className="website">

      <Header />
  <SEO />
      <Routes>

        <Route path="/" element={<HomePage />} />

        <Route path="/pan" element={<PanService />} />

        <Route
          path="/students"
          element={<ServiceInfo title="Student Services" />}
        />

        <Route
          path="/all-services"
          element={<AllServices />}
        />
<Route
  path="/cattle-insurance"
  element={<CattleInsurance />}
/>
        <Route
          path="/services/:id"
          element={<DynamicServiceDetails />}
        />
<Route path="/courses" element={<Courses />} />

<Route
  path="/courses/digital-marketing"
  element={<DigitalMarketing />}
/>

<Route path="/courses/:courseId" element={<CourseDetails />} />
<Route path="/e-shram" element={<EShramDetails />} />
        <Route
          path="/apply/:id"
          element={<BookingForm />}
        />

        <Route
          path="/village-services"
          element={<VillageServices />}
        />

        {/* BLOOD DONATION PAGE */}
        <Route
          path="/blood-donation"
          element={<BloodDonation />}
        />

       <Route path="/nios-admission" element={<NIOS />} />

        <Route
          path="/pvc-booking"
          element={<PVCBooking />}
        />

        <Route
          path="/voter"
          element={<VoterPage />}
        />
<Route path="/reviews" element={<Reviews />} />
        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/abha"
          element={<ServiceInfo title="ABHA Card Services" />}
        />

        <Route
          path="/free-demo"
          element={<FreeDemo />}
        />

        <Route
          path="/about"
          element={<About />}
        />

      </Routes>

      <Footer />
  <DemoPopup />

    </div>
  );
}

export default App;
