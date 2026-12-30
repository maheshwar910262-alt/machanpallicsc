import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./solar-installation.css";

const REGISTER_URL =
  "https://wa.me/916301604797?text=Hello%20VLE%20K.%20Maheshwar%20Reddy%2C%20I%20want%20to%20apply%20for%20the%20Solar%20Panel%20Installation%20Technician%20Course%20(%E2%82%B9499).%20Please%20share%20the%20registration%20details.";
const CALL_URL = "tel:+916301604797";
const POSTER_IMAGE = "/solar.jpeg";
const CERTIFICATE_IMAGE =
  "https://tse4.mm.bing.net/th/id/OIP.XF1NjM2kx8lvNYyT1M_bggHaFP?r=0&pid=ImgDet&w=179&h=126&c=7&dpr=1.5&o=7&rm=3";

// === POPUP SETTINGS (తర్వాత మీరు మీ ఫోటో లింక్ ఇక్కడ మార్చుకోండి) ===
const ENABLE_POPUP = true; // పాప్-అప్ ఆఫ్ చేయాలంటే false పెట్టండి
const POPUP_IMAGE = "/solar-popup.jpg"; // మీ పాప్-అప్ ఫోటో పాత్ లేదా URL ఇక్కడ ఇవ్వండి

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/reddy_mass8/",
    className: "social-btn instagram-btn",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@reddygari_abbayi",
    className: "social-btn youtube-btn",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const CONTENT = {
  te: {
    back: "← కోర్సులకు తిరిగి వెళ్ళండి",
    eyebrow: "CSC ACADEMY • PM SURYA GHAR SKILL OPPORTUNITY",
    heroTitle: "సోలార్ ప్యానెల్ ఇన్‌స్టాలేషన్ కోర్సు & ట్రైనింగ్",
    heroDesc:
      "కేవలం ₹499/- తో మీ భవిష్యత్తుకు బంగారు బాట! ప్రస్తుతం PM Surya Ghar పథకంతో సోలార్ టెక్నీషియన్లకు భారీ డిమాండ్ ఉంది. 10th, ITI, Diploma & Electrical విద్యార్థులు నేరుగా KMR CSC, మాచన్‌పల్లి (VLE K. Maheshwar Reddy) దగ్గరే అప్లై చేసుకోండి.",
    highlights: [
      "✓ కోర్సు ఫీజు: ₹499 మాత్రమే",
      "✓ ఆన్‌లైన్ కోర్సు & పరీక్ష",
      "✓ ఉచిత Udyam (MSME) రిజిస్ట్రేషన్",
    ],
    applyBtn: "WhatsApp లో అప్లై చేయండి →",
    callBtn: "📞 కాల్ చేయండి: 6301604797",
    locNoteTitle: "నేరుగా KMR CSC – మాచన్‌పల్లి లో రిజిస్ట్రేషన్",
    locNoteDesc:
      "కోర్సు అప్లై చేసుకున్నప్పటి నుండి సర్టిఫికెట్ వచ్చే వరకు VLE K. Maheshwar Reddy గారు ప్రతిదీ మీకు వివరిస్తారు. సర్టిఫికెట్ వచ్చాక పోస్ట్ ద్వారా పంపించే ఆప్షన్ కూడా ఉంది.",
    aboutLabel: "కోర్సు వివరాలు",
    aboutTitle: "CSC సోలార్ ప్యానెల్ ఇన్‌స్టాలేషన్ కోర్సు గురించి",
    aboutP1:
      "కేంద్ర ప్రభుత్వం PM Surya Ghar: Muft Bijli Yojana ద్వారా ఇంటింటికీ సోలార్ రూఫ్‌టాప్ ప్యానెల్స్ ఏర్పాటును ప్రోత్సహిస్తోంది. దీనివల్ల దేశవ్యాప్తంగా సోలార్ టెక్నీషియన్లకు, హెల్పర్లకు భారీ డిమాండ్ ఏర్పడింది.",
    aboutP2:
      "CSC (Common Service Centre) ద్వారా అందించబడే ఈ ఆన్‌లైన్ సర్టిఫికేషన్ కోర్సులో 10వ తరగతి, ITI, డిప్లొమా, మరియు ఎలక్ట్రికల్ విద్యార్థులు ఇంట్లోనే ఉండి సౌర విద్యుత్ ప్రాథమిక అంశాలను నేర్చుకుని అధికారిక సర్టిఫికెట్ పొందవచ్చు.",
    certLabel: "సర్టిఫికెట్ నమూనా",
    certTitle: "మీరు పొందే అధికారిక సర్టిఫికెట్ నమూనా",
    certDesc:
      "కోర్సు పూర్తి చేసి ఆన్‌లైన్ పరీక్షలో ఉత్తీర్ణులైన తర్వాత మీకు లభించే CSC Academy గుర్తింపు పొందిన సర్టిఫికెట్ నమూనా:",
    certCapTitle: "CSC Academy & Skill Certification (నమూనా)",
    certCapSub:
      "*సర్టిఫికెట్ వచ్చాక మీకు డిజిటల్ కాపీతో పాటు, కావాలనుకుంటే పోస్ట్ ద్వారా కూడా పంపించే సౌకర్యం ఉంది.",
    vleSupportLabel: "VLE పూర్తి సహకారం & అదనపు లాభాలు",
    vleSupportTitle: "VLE గైడెన్స్, పోస్ట్ డెలివరీ & ఉచిత ఉద్యమ్ రిజిస్ట్రేషన్",
    vleSupportCards: [
      {
        icon: "👨‍💻",
        title: "అప్లై చేసినప్పటి నుండి సర్టిఫికెట్ వరకు గైడెన్స్",
        desc: "మీరు కోర్సు అప్లై చేసుకున్న తర్వాత, ఆన్‌లైన్ క్లాసులు, ఎగ్జామ్ మరియు సర్టిఫికెట్ వచ్చే వరకు VLE K. Maheshwar Reddy గారు ప్రతిదీ మీకు పూర్తిగా వివరిస్తూ సహాయం చేస్తారు.",
      },
      {
        icon: "📮",
        title: "పోస్ట్ ద్వారా సర్టిఫికెట్ పంపించే ఆప్షన్",
        desc: "సర్టిఫికెట్ జారీ అయిన తర్వాత నేరుగా సెంటర్‌కు రాలేని విద్యార్థులకు పోస్ట్ (Post) ద్వారా మీ ఇంటికే సర్టిఫికెట్ పంపించే ఆప్షన్ కూడా అందుబాటులో ఉంది.",
      },
      {
        icon: "🆓",
        title: "బిజినెస్ వారికి ఉచిత Udyam (MSME) రిజిస్ట్రేషన్",
        desc: "సొంతంగా సోలార్ సర్వీస్ లేదా ఏదైనా బిజినెస్ పెట్టుకోవాలనుకునే వారికి ప్రభుత్వ పోర్టల్‌లో Udyam (MSME) రిజిస్ట్రేషన్ ఉచితంగా చేసి ఇవ్వబడుతుంది.",
      },
    ],
    realityLabel: "విద్యార్థుల కోసం ప్రాక్టికల్ నిజం",
    realityTitle: "ఆన్‌లైన్ కోర్సు అయినా ఎందుకు ఉపయోగపడుతుంది?",
    realityH1: "1. సమయం, డబ్బు ఆదా (Entry Ticket లాంటిది)",
    realityP1:
      "గ్రామాల్లో ఉండే విద్యార్థులు సిటీకి వెళ్లి, హాస్టల్ ఖర్చులు పెట్టుకుని వేల రూపాయలు ఫీజు కట్టలేరు. కేవలం ₹499 లోపే మొత్తం థియరీ, సేఫ్టీ రూల్స్, ఇన్‌స్టాలేషన్ పద్ధతులు నేర్చుకుని సర్టిఫికెట్ పొందవచ్చు.",
    realityH2: "2. ప్రాక్టికల్ నాలెడ్జ్ ఎలా వస్తుంది?",
    realityP2:
      "ఈ ఆన్‌లైన్ కోర్సు ద్వారా థియరీ + అధికారిక సర్టిఫికెట్ తీసుకోండి. ఆ తర్వాత మీ దగ్గర్లోని సోలార్ డీలర్, ఎలక్ట్రీషియన్ లేదా PM Surya Ghar వెండర్ దగ్గర 15–30 రోజులు ఫీల్డ్ వర్క్ (Helper/Apprentice) చేస్తే పూర్తి ప్రాక్టికల్ అనుభవం వస్తుంది.",
    syllabusLabel: "కోర్సు సిలబస్",
    syllabusTitle: "కోర్సులో ఏమేమి నేర్పిస్తారు? (6 Modules)",
    modules: [
      {
        number: "01",
        title: "సోలార్ ఎనర్జీ పరిచయం",
        description:
          "సోలార్ ఎనర్జీ మరియు PV సిస్టమ్ ప్రాథమిక అంశాలు, సోలార్ ప్యానెల్స్ విద్యుత్ ఎలా ఉత్పత్తి చేస్తాయో నేర్చుకోండి.",
      },
      {
        number: "02",
        title: "On-Grid, Off-Grid & Hybrid సిస్టమ్స్",
        description:
          "ఇళ్లలో మరియు వ్యాపారాల్లో వాడే On-Grid, Off-Grid మరియు Hybrid సోలార్ సిస్టమ్స్ పనితీరు మరియు వాటి మధ్య తేడాలు.",
      },
      {
        number: "03",
        title: "సైట్ సర్వే & లోడ్ క్యాలిక్యులేషన్",
        description:
          "రూఫ్ లేఅవుట్ పరిశీలన, సూర్యరశ్మి లభ్యత మరియు 1kW నుండి పెద్ద సిస్టమ్స్ వరకు లోడ్ క్యాలిక్యులేషన్.",
      },
      {
        number: "04",
        title: "మౌంటింగ్ & ప్యానెల్ ఇన్‌స్టాలేషన్",
        description:
          "సోలార్ ప్యానెల్స్ అమరిక (Mounting Structures), సరైన దిశలో ప్యానెల్స్ పెట్టడం మరియు ఇన్‌స్టాలేషన్ పద్ధతులు.",
      },
      {
        number: "05",
        title: "వైరింగ్, ఇన్వర్టర్ & ఎలక్ట్రికల్ సేఫ్టీ",
        description:
          "DC/AC వైరింగ్, ఇన్వర్టర్, బ్యాటరీ కనెక్షన్లు, ఎర్తింగ్ మరియు ఎలక్ట్రికల్ సేఫ్టీ (PPE) నియమాలు.",
      },
      {
        number: "06",
        title: "టెస్టింగ్, ట్రబుల్‌షూటింగ్ & మెయింటెనెన్స్",
        description:
          "సిస్టమ్ టెస్టింగ్, సమస్యలను గుర్తించడం, క్లీనింగ్ మరియు రెగ్యులర్ మెయింటెనెన్స్ (రిపేరింగ్).",
      },
    ],
    benefitsLabel: "కోర్సు ప్రయోజనాలు",
    benefitsTitle: "సోలార్ టెక్నీషియన్ కోర్సు వల్ల ముఖ్య ప్రయోజనాలు",
    benefits: [
      {
        icon: "🏛️",
        title: "ప్రభుత్వ & పరిశ్రమ గుర్తింపు",
        description:
          "CSC Academy మరియు సంబంధిత స్కిల్ కౌన్సిల్ గుర్తింపు పొందిన ఈ సర్టిఫికెట్ దేశవ్యాప్తంగా చెల్లుబాటు అవుతుంది.",
      },
      {
        icon: "☀️",
        title: "PM Surya Ghar ప్రాజెక్టుల్లో ప్రాధాన్యత",
        description:
          "కేంద్ర ప్రభుత్వం ఇంటింటికీ సోలార్ రూఫ్‌టాప్ ప్యానెల్స్ ప్రోత్సహిస్తున్నందున, టెక్నీషియన్లకు భారీ డిమాండ్ ఉంది.",
      },
      {
        icon: "💼",
        title: "ఉద్యోగ అవకాశాలు & రెజ్యూమ్ బలం",
        description:
          "సోలార్ EPC కంపెనీలలో Solar Technician, Helper, Site Supervisor ఉద్యోగాలకు రెజ్యూమ్‌లో ఇది బలమైన యాడ్-ఆన్.",
      },
      {
        icon: "🏠",
        title: "సొంత వ్యాపారం (Self-Employment)",
        description:
          "సొంతంగా సోలార్ ఇన్‌స్టాలేషన్ & మెయింటెనెన్స్ సర్వీస్ సెంటర్ పెట్టడానికి లేదా సబ్-కాంట్రాక్టర్‌గా పనిచేయడానికి పునాది.",
      },
    ],
    careerLabel: "ఉద్యోగ & వ్యాపార అవకాశాలు",
    careerTitle: "కోర్సు తర్వాత కెరీర్ అవకాశాలు",
    careerNote:
      "సాధారణంగా ప్రారంభ వేతనం సుమారు ₹15,000 నుండి ₹25,000+ వరకు ఉండే అవకాశం ఉంటుంది. ఇది మీ నైపుణ్యాలు, అనుభవం మరియు కంపెనీ నిబంధనలపై ఆధారపడి ఉంటుంది.",
    opportunities: [
      "Solar Panel Installation Technician",
      "Solar Installation Assistant / Helper",
      "Solar System Maintenance Technician",
      "PM Surya Ghar Vendor Sub-Contractor",
      "Site Supervisor (అనుభవంతో)",
      "సొంత సోలార్ సర్వీస్ & రిపేర్ బిజినెస్",
    ],
    faqLabel: "FAQ",
    faqTitle: "విద్యార్థుల సందేహాలు & సమాధానాలు",
    faqs: [
      {
        question: "కేవలం ₹499/- ఆన్‌లైన్ కోర్సు నిజంగా ఉపయోగపడుతుందా?",
        answer:
          "అవును, ఖచ్చితంగా ఉపయోగపడుతుంది! ప్రైవేట్ ఇన్‌స్టిట్యూట్‌లలో వేల రూపాయలు ఖర్చు చేయాల్సిన అవసరం లేకుండా, కేవలం ₹499 లోపే అధికారిక CSC Academy సర్టిఫికెట్ వస్తుంది. ఇది మీ కెరీర్‌కు ఒక బలమైన 'Entry Ticket' లాగా పనిచేస్తుంది.",
      },
      {
        question: "అప్లై చేసిన తర్వాత నాకు ఎవరు గైడ్ చేస్తారు?",
        answer:
          "అప్లై చేసినప్పటి నుండి ఆన్‌లైన్ పరీక్ష పూర్తి చేసి సర్టిఫికెట్ వచ్చే వరకు VLE K. Maheshwar Reddy గారు ప్రతిదీ మీకు వివరిస్తూ సహాయం చేస్తారు.",
      },
      {
        question: "సర్టిఫికెట్ పోస్ట్ ద్వారా పంపుతారా?",
        answer:
          "అవును! సర్టిఫికెట్ జారీ అయిన తర్వాత డిజిటల్ కాపీతో పాటు, కావాలనుకునే విద్యార్థులకు పోస్ట్ ద్వారా పంపించే ఆప్షన్ కూడా ఉంది.",
      },
      {
        question: "సొంత బిజినెస్ పెట్టుకునే వారికి Udyam రిజిస్ట్రేషన్ ఫ్రీయా?",
        answer:
          "అవును! ఈ కోర్సుతో పాటు సొంత వ్యాపారం ప్రారంభించే వారికి ప్రభుత్వ పోర్టల్‌లో Udyam (MSME) రిజిస్ట్రేషన్ ఉచితంగా అప్లై చేసి ఇవ్వబడుతుంది.",
      },
      {
        question: "ఈ కోర్సు ఎక్కడ నుండి మాత్రమే అప్లై చేయబడుతుంది?",
        answer:
          "ఈ కోర్సు ఓన్లీ CSC అకాడమీ – KMR CSC (మాచన్‌పల్లి) సెంటర్ నుంచి మాత్రమే అప్లై చేయబడుతుంది. ఇంకెక్కడికో వెళ్లాల్సిన అవసరం లేదు.",
      },
    ],
    centerNoticeTitle: "ముఖ్య గమనిక (Important Notice)",
    centerNoticeText:
      "ఈ సోలార్ ప్యానెల్ ఇన్‌స్టాలేషన్ కోర్సు ఓన్లీ CSC అకాడమీ ఈ సెంటర్ (KMR CSC – మాచన్‌పల్లి) నుంచి మాత్రమే అప్లై చేయబడుతుంది. బిజినెస్ పెట్టుకునే వారికి ఉచితంగా Udyam (MSME) రిజిస్ట్రేషన్ కూడా చేయబడుతుంది.",
    ctaTitle: "ఈరోజే ₹499/- తో మీ సోలార్ కెరీర్ ప్రారంభించండి",
    ctaDesc:
      "రిజిస్ట్రేషన్, పూర్తి గైడెన్స్ మరియు ఫ్రీ Udyam రిజిస్ట్రేషన్ కోసం వెంటనే VLE K. Maheshwar Reddy (KMR CSC, Machanpalli) ను సంప్రదించండి.",
    sidebarSubtitle: "మాచన్‌పల్లి KMR CSC లో నేరుగా రిజిస్ట్రేషన్",
    sidebarFeeNote: "ఆన్‌లైన్ కోర్సు + పరీక్ష + సర్టిఫికెట్ + VLE గైడెన్స్",
    followTitle: "కోర్సు & CSC అప్డేట్స్ కోసం ఫాలో అవ్వండి",
    followDesc:
      "కొత్త కోర్సులు, ప్రభుత్వ పథకాలు మరియు విద్యార్థుల అప్డేట్స్ కోసం Instagram & YouTube లో మమ్మల్ని ఫాలో అవ్వండి.",
    popupTitle: "సోలార్ కోర్సు ప్రత్యేక సమాచారం (₹499)",
    popupCta: "WhatsApp లో అప్లై చేయండి",
    popupClose: "మూసివేయి (Close)",
  },
  en: {
    back: "← Back to Courses",
    eyebrow: "CSC ACADEMY • PM SURYA GHAR SKILL OPPORTUNITY",
    heroTitle: "Solar Panel Installation Course & Solar Technician Training",
    heroDesc:
      "Build your future for just ₹499! With the PM Surya Ghar scheme, demand for solar technicians is growing rapidly. 10th, ITI, Diploma & Electrical students can apply directly at KMR CSC, Machanpalli (VLE K. Maheshwar Reddy).",
    highlights: [
      "✓ Course Fee: ₹499 Only",
      "✓ Online Course & Exam",
      "✓ Free Udyam (MSME) Registration",
    ],
    applyBtn: "Apply Now on WhatsApp →",
    callBtn: "📞 Call: 6301604797",
    locNoteTitle: "Direct Registration at KMR CSC – Machanpalli",
    locNoteDesc:
      "From application until you receive your certificate, VLE K. Maheshwar Reddy will personally explain and guide you through every step. Postal delivery option is also available after certificate issuance.",
    aboutLabel: "ABOUT THE COURSE",
    aboutTitle: "CSC Solar Panel Installation Course Details",
    aboutP1:
      "The Central Government is promoting rooftop solar installations through PM Surya Ghar: Muft Bijli Yojana, creating strong demand for solar technicians and installation helpers across India.",
    aboutP2:
      "Through this CSC (Common Service Centre) online certification course, 10th, ITI, Diploma, and Electrical students can learn solar energy fundamentals from home and earn an official certificate.",
    certLabel: "SAMPLE CERTIFICATE",
    certTitle: "Sample Official Certificate You Will Receive",
    certDesc:
      "Here is a sample of the CSC Academy recognized certificate issued after completing the course and passing the online exam:",
    certCapTitle: "CSC Academy & Skill Certification (Sample)",
    certCapSub:
      "*After the certificate is issued, you can get a digital copy as well as an option to have it sent by post.",
    vleSupportLabel: "VLE FULL SUPPORT & EXTRA BENEFITS",
    vleSupportTitle: "VLE Guidance, Post Delivery & Free Udyam Registration",
    vleSupportCards: [
      {
        icon: "👨‍💻",
        title: "End-to-End Guidance by VLE",
        desc: "After applying, VLE K. Maheshwar Reddy will explain every step—from classes and online exam to certificate download.",
      },
      {
        icon: "📮",
        title: "Certificate via Post Option",
        desc: "Once your certificate is generated, we also provide the option to send it to your address by post if you cannot visit the center.",
      },
      {
        icon: "🆓",
        title: "Free Udyam (MSME) Registration",
        desc: "If you plan to start your own solar service or small business, we apply for your Udyam (MSME) Registration free of cost on the govt portal.",
      },
    ],
    realityLabel: "PRACTICAL REALITY FOR STUDENTS",
    realityTitle: "Why Is This ₹499 Online Course Valuable?",
    realityH1: "1. Saves Time & Money (Your Entry Ticket)",
    realityP1:
      "Students in villages cannot always travel to cities and spend thousands on fees and hostel stays. For just ₹499, you learn complete theory, safety rules, and installation methods and get an official certificate.",
    realityH2: "2. How to Gain Practical Experience?",
    realityP2:
      "Use this online course to earn theory + certification. Then work for 15–30 days in the field (Helper/Apprentice) with a local solar dealer or PM Surya Ghar vendor to gain full hands-on skills.",
    syllabusLabel: "COURSE SYLLABUS",
    syllabusTitle: "What Will You Learn? (6 Modules)",
    modules: [
      {
        number: "01",
        title: "Introduction to Solar Energy",
        description:
          "Basics of solar energy and PV systems, and how solar panels generate electricity.",
      },
      {
        number: "02",
        title: "On-Grid, Off-Grid & Hybrid Systems",
        description:
          "How On-Grid, Off-Grid, and Hybrid solar systems work in homes and businesses.",
      },
      {
        number: "03",
        title: "Site Survey & Load Calculation",
        description:
          "Inspecting roof layout, sunlight availability, and load calculation from 1kW upwards.",
      },
      {
        number: "04",
        title: "Mounting Structures & Panel Installation",
        description:
          "Basics of mounting structures, proper panel positioning, and installation procedures.",
      },
      {
        number: "05",
        title: "Wiring, Inverter & Electrical Safety",
        description:
          "DC/AC wiring, inverter and battery connections, earthing, and electrical safety (PPE).",
      },
      {
        number: "06",
        title: "Testing, Troubleshooting & Maintenance",
        description:
          "System testing, identifying faults, panel cleaning, and regular maintenance.",
      },
    ],
    benefitsLabel: "COURSE BENEFITS",
    benefitsTitle: "Key Benefits of Solar Technician Training",
    benefits: [
      {
        icon: "🏛️",
        title: "Govt. & Industry Recognition",
        description:
          "A CSC Academy recognized certificate accepted across India as proof of basic solar skills.",
      },
      {
        icon: "☀️",
        title: "Priority in PM Surya Ghar Projects",
        description:
          "With rooftop solar growing rapidly, certified freshers get preference from solar vendors.",
      },
      {
        icon: "💼",
        title: "Resume Boost for Jobs",
        description:
          "Adds strong value to your resume for Solar Technician, Helper, and Site Supervisor roles.",
      },
      {
        icon: "🏠",
        title: "Self-Employment Path",
        description:
          "Build a foundation to start your own solar installation and maintenance service.",
      },
    ],
    careerLabel: "CAREER & BUSINESS SCOPE",
    careerTitle: "Career Opportunities After Learning",
    careerNote:
      "Typical starting salaries range from about ₹15,000 to ₹25,000+ depending on skills, field experience, and employer policies.",
    opportunities: [
      "Solar Panel Installation Technician",
      "Solar Installation Assistant / Helper",
      "Solar System Maintenance Technician",
      "PM Surya Ghar Vendor Sub-Contractor",
      "Site Supervisor (With Experience)",
      "Own Solar Service & Repair Business",
    ],
    faqLabel: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        question: "Is a ₹499 online course really useful?",
        answer:
          "Yes! Instead of spending thousands at private institutes, you get an official CSC Academy certificate for under ₹499. It works as a strong entry ticket into the solar industry.",
      },
      {
        question: "Who will guide me after I apply?",
        answer:
          "VLE K. Maheshwar Reddy will personally explain every step from registration and online exam to receiving your certificate.",
      },
      {
        question: "Can the certificate be sent by post?",
        answer:
          "Yes! After the certificate is issued, along with the digital copy, there is an option to send it by post.",
      },
      {
        question: "Is Udyam Registration really free for business owners?",
        answer:
          "Yes! For those starting a business, MSME Udyam Registration is applied free of cost through the government portal.",
      },
      {
        question: "Where is this course applied from?",
        answer:
          "This course is applied ONLY through this CSC Academy center (KMR CSC – Machanpalli).",
      },
    ],
    centerNoticeTitle: "Important Notice",
    centerNoticeText:
      "This Solar Panel Installation Course is applied ONLY through this CSC Academy center (KMR CSC – Machanpalli). Free Udyam (MSME) Registration is also provided for those starting a business.",
    ctaTitle: "Start Your Solar Career Today for ₹499",
    ctaDesc:
      "Contact VLE K. Maheshwar Reddy (KMR CSC, Machanpalli) for registration, full guidance, and free Udyam registration.",
    sidebarSubtitle: "Direct Registration at KMR CSC – Machanpalli",
    sidebarFeeNote: "Online Course + Exam + Certificate + VLE Guidance",
    followTitle: "Follow Us for Course & CSC Updates",
    followDesc:
      "Follow KMR CSC on Instagram & YouTube for new courses, government schemes, and student updates.",
    popupTitle: "Solar Course Special Info (₹499)",
    popupCta: "Apply on WhatsApp",
    popupClose: "Close",
  },
};

export default function SolarInstallationDetails() {
  const [lang, setLang] = useState("te"); // Default Telugu
  const [showPopup, setShowPopup] = useState(false);

  const t = CONTENT[lang];

  useEffect(() => {
    const pageTitle =
      "Solar Panel Installation Course & Training | ₹499 | KMR CSC Machanpalli";
    const description =
      "Apply for the CSC-partnered Solar Panel Installation Technician Course (₹499) at KMR CSC, Machanpalli. Full VLE guidance, postal certificate option & Free Udyam Registration.";

    document.title = pageTitle;

    const setMeta = (selector, attribute, value, createTag = "meta") => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement(createTag);
        if (createTag === "meta") {
          const match = selector.match(/\[(name|property)=["']([^"']+)["']\]/);
          if (match) element.setAttribute(match[1], match[2]);
        } else if (createTag === "link") {
          element.setAttribute("rel", "canonical");
        }
        document.head.appendChild(element);
      }
      element.setAttribute(attribute, value);
    };

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", pageTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:type"]', "content", "website");
    setMeta(
      'meta[property="og:url"]',
      "content",
      "https://machanpallicsc.site/courses/solar-installation"
    );
    setMeta(
      'link[rel="canonical"]',
      "href",
      "https://machanpallicsc.site/courses/solar-installation",
      "link"
    );
  }, []);

  // Fast non-blocking Popup trigger (opens after 1.5s so page loads instantaneously)
  useEffect(() => {
    if (!ENABLE_POPUP) return;
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="course-details">
      {/* LIGHTWEIGHT POPUP MODAL (ఫోటో మీరు తర్వాత మార్చుకోవచ్చు) */}
      {showPopup && (
        <div
          className="solar-popup-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t.popupTitle}
          onClick={() => setShowPopup(false)}
        >
          <div
            className="solar-popup-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="solar-popup-close"
              onClick={() => setShowPopup(false)}
              aria-label={t.popupClose}
            >
              ×
            </button>
            <h3>{t.popupTitle}</h3>
            <div className="solar-popup-image-wrap">
              <img
                src={POPUP_IMAGE}
                alt="Solar Course Announcement"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = POSTER_IMAGE;
                }}
              />
            </div>
            <div className="solar-popup-actions">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.popupCta} →
              </a>
              <button
                type="button"
                className="analytics-secondary-btn"
                onClick={() => setShowPopup(false)}
              >
                {t.popupClose}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="course-details-container">
        {/* TOP BAR: BACK LINK + LANGUAGE SWITCHER */}
        <div className="top-utility-bar">
          <Link to="/courses" className="back-courses">
            {t.back}
          </Link>

          <div className="lang-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={lang === "te" ? "lang-btn active" : "lang-btn"}
              onClick={() => setLang("te")}
            >
              తెలుగు
            </button>
            <button
              type="button"
              className={lang === "en" ? "lang-btn active" : "lang-btn"}
              onClick={() => setLang("en")}
            >
              English
            </button>
          </div>
        </div>

        {/* HERO SECTION */}
        <section className="analytics-hero">
          <div className="analytics-hero-content">
            <span className="analytics-eyebrow">{t.eyebrow}</span>
            <h1>{t.heroTitle}</h1>
            <p className="analytics-hero-description">{t.heroDesc}</p>

            <div className="analytics-highlights">
              {t.highlights.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="analytics-hero-actions">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.applyBtn}
              </a>

              <a href={CALL_URL} className="analytics-secondary-btn">
                {t.callBtn}
              </a>
            </div>

            <div className="analytics-location-note">
              <strong>{t.locNoteTitle}</strong>
              <p>{t.locNoteDesc}</p>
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
              alt="Solar Panel Installation Technician Course"
              className="analytics-hero-image"
              decoding="async"
            />
          </a>
        </section>

        {/* MAIN LAYOUT */}
        <div className="analytics-main-layout">
          <main className="analytics-main-content">
            {/* ABOUT */}
            <section className="analytics-section" id="course-details">
              <span className="analytics-section-label">{t.aboutLabel}</span>
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
            </section>

            {/* VLE SUPPORT, POSTAL CERTIFICATE & FREE UDYAM */}
            <section className="analytics-section">
              <span className="analytics-section-label">
                {t.vleSupportLabel}
              </span>
              <h2>{t.vleSupportTitle}</h2>
              <div className="analytics-benefit-grid three-col-grid">
                {t.vleSupportCards.map((card) => (
                  <article className="analytics-benefit-card" key={card.title}>
                    <div className="analytics-check">{card.icon}</div>
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* SAMPLE CERTIFICATE SECTION */}
            <section className="analytics-section certificate-showcase-section">
              <span className="analytics-section-label">{t.certLabel}</span>
              <h2>{t.certTitle}</h2>
              <p>{t.certDesc}</p>

              <div className="certificate-card">
                <a
                  href={CERTIFICATE_IMAGE}
                  target="_blank"
                  rel="noreferrer"
                  className="certificate-img-link"
                >
                  <img
                    src={CERTIFICATE_IMAGE}
                    alt="CSC Solar Panel Installation Course Sample Certificate"
                    className="certificate-preview-img"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div className="certificate-caption">
                  <strong>{t.certCapTitle}</strong>
                  <span>{t.certCapSub}</span>
                </div>
              </div>
            </section>

            {/* PRACTICAL REALITY */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.realityLabel}</span>
              <h2>{t.realityTitle}</h2>

              <div className="analytics-example">
                <h3>{t.realityH1}</h3>
                <p>{t.realityP1}</p>

                <h3 style={{ marginTop: "16px" }}>{t.realityH2}</h3>
                <p>{t.realityP2}</p>
              </div>
            </section>

            {/* SYLLABUS */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.syllabusLabel}</span>
              <h2>{t.syllabusTitle}</h2>

              <div className="analytics-tools-grid">
                {t.modules.map((module) => (
                  <article className="analytics-tool-card" key={module.number}>
                    <span className="analytics-tool-number">
                      {module.number}
                    </span>
                    <h3>{module.title}</h3>
                    <p>{module.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* BENEFITS */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.benefitsLabel}</span>
              <h2>{t.benefitsTitle}</h2>

              <div className="analytics-benefit-grid">
                {t.benefits.map((benefit) => (
                  <article
                    className="analytics-benefit-card"
                    key={benefit.title}
                  >
                    <div className="analytics-check">{benefit.icon}</div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* CAREER */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.careerLabel}</span>
              <h2>{t.careerTitle}</h2>

              <div className="analytics-jobs">
                {t.opportunities.map((job) => (
                  <div className="analytics-check" key={job}>
                    ✓ {job}
                  </div>
                ))}
              </div>

              <p className="analytics-location-note">{t.careerNote}</p>
            </section>

            {/* FAQ */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.faqLabel}</span>
              <h2>{t.faqTitle}</h2>

              <div className="analytics-project-list">
                {t.faqs.map((faq) => (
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

            {/* ONLY CSC ACADEMY CENTER NOTICE */}
            <section className="center-exclusive-notice">
              <h3>{t.centerNoticeTitle}</h3>
              <p>{t.centerNoticeText}</p>
            </section>

            {/* FINAL CTA */}
            <section className="analytics-cta">
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaDesc}</p>
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.applyBtn}
              </a>
            </section>
          </main>

          {/* SIDEBAR */}
          <aside className="analytics-demo-sidebar">
            <div className="analytics-demo-heading">
              <span className="analytics-section-label">KMR CSC</span>
              <h2>Solar Technician Course</h2>
              <p>{t.sidebarSubtitle}</p>
            </div>

            <div className="analytics-demo-empty">
              <img
                src={POSTER_IMAGE}
                alt="Solar Panel Installation Technician course poster"
                loading="lazy"
                decoding="async"
              />
              <h2>₹499</h2>
              <p>{t.sidebarFeeNote}</p>
            </div>

            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noreferrer"
              className="analytics-demo-register"
            >
              <span>{t.applyBtn}</span>
            </a>

            <div className="analytics-demo-message">
              <p>
                <strong>VLE:</strong> K. Maheshwar Reddy
              </p>
              <p>
                <strong>Call / WhatsApp:</strong>{" "}
                <a href={CALL_URL} className="sidebar-phone-link">
                  6301604797
                </a>
              </p>
              <p>KMR CSC Academy – Machanpalli, Mahabubnagar</p>
            </div>
          </aside>
        </div>

        {/* KMR CSC SOCIAL LINKS WITH LOGOS */}
        <footer className="analytics-section" aria-label="KMR CSC social media">
          <span className="analytics-section-label">FOLLOW KMR CSC</span>
          <h2>{t.followTitle}</h2>
          <p>{t.followDesc}</p>
          <div className="social-links-row">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={social.className}
              >
                {social.icon}
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}