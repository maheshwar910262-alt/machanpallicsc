import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./UshaSewingDetails.css";

const WHATSAPP =
  "https://wa.me/916301604797?text=Hello%20VLE%20K.%20Maheshwar%20Reddy%2C%20I%20want%20to%20apply%20for%20the%20USHA%20Sewing%20%26%20Tailoring%20Course%20(%E2%82%B9499)%2C%20Certificate%20and%20Free%20Udyam%20Registration%20Assistance.";

const INSTAGRAM_URL = "https://www.instagram.com/reddy_mass8/";
const YOUTUBE_URL = "https://www.youtube.com/@reddygari_abbayi/";

// Facebook and X/Twitter profile URLs can be added when you share them.

const USHA_IMAGE =
  "https://vlesociety.com/wp-content/uploads/2023/06/CSC-Usha-1-600x600.jpeg";

const CERTIFICATE_IMAGE_1 =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTS6LXJg1gN_BMz7lcQ_3DGF9TDrSUqlsoUD2bzn5hZsQ&s=10";

const CERTIFICATE_IMAGE_2 =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKoHvPyTozsYJ-fLaxCOAaimbSx94iQiO_Y5acqqIZXg&s=10";

// === POPUP SETTINGS (తర్వాత మీరు మీ ఫోటో లింక్ ఇక్కడ మార్చుకోండి) ===
const ENABLE_POPUP = true;
const POPUP_IMAGE = USHA_IMAGE;

const USHA_APP =
  "https://play.google.com/store/apps/details?id=com.ushasilai&hl=en_GB";

const USHA_COURSE =
  "https://www.ushasew.com/download-courses/";

const CSC_SKILLS =
  "https://cscspv.in/Service-skills.html";

const UDYAM_PORTAL =
  "https://udyamregistration.gov.in/";

const MUDRA_INFO =
  "https://www.financialservices.gov.in/pradhan-mantri-mudra-yojana-pmmy";

const CONTENT = {
  te: {
    back: "← కోర్సులకు తిరిగి వెళ్ళండి",
    eyebrow: "KMR CSC • SKILL DEVELOPMENT (GOVT. PARTNERED)",
    heroTitle: "USHA Sewing Machine & Tailoring Course",
    heroDesc:
      "కుట్టు పని నేర్చుకోండి! USHA Silai App ద్వారా తెలుగుతో పాటు 12 భాషల్లో పాఠాలను అభ్యసించండి. గ్రామాలు, పల్లెటూళ్లు లేదా సిటీలు — ఎక్కడి నుంచైనా అప్లై చేసుకోవచ్చు. శిక్షణ పూర్తయ్యాక USHA + CSC SPV సంయుక్త సర్టిఫికెట్ ఉచితంగా పొందవచ్చు (డిజిటల్ కాపీ మొబైల్‌కు వస్తుంది).",
    highlights: [
      "✓ కోర్సు ఫీజు: ₹499 మాత్రమే",
      "✓ USHA + CSC సర్టిఫికెట్",
      "✓ ఉచిత Udyam సహాయం (అర్హులైన వ్యాపారులకు)",
    ],
    applyBtn: "WhatsApp లో అప్లై చేయండి",
    appBtn: "USHA Silai App",
    priceLabel: "కోర్సు ఫీజు (COURSE FEE)",
    priceTitle: "USHA Sewing & Tailoring Course",
    priceSub:
      "నేరుగా KMR CSC – మాచన్‌పల్లి వద్ద నమోదు చేసుకోండి. ఫీజు మరియు రిజిస్ట్రేషన్ కోసం సంప్రదించండి.",
    aboutLabel: "కోర్సు గురించి",
    aboutTitle: "ఈ కోర్సు & సర్టిఫికెట్ గురించి పూర్తి వివరాలు",
    aboutP1:
      "టైలరింగ్ అనేది స్వయం ఉపాధికి ఎంతో ఉపయోగపడే నైపుణ్యం. USHA International Ltd. మరియు CSC SPV సంయుక్తంగా ఈ సర్టిఫికేషన్ ప్రోగ్రామ్ అందిస్తున్నాయి.",
    aboutP2:
      "పల్లెటూళ్లు (Villages) లేదా సిటీలు (Cities) ఎక్కడి నుంచైనా సరే, ఇంట్లోనే ఉండి USHA Silai App ద్వారా కుట్టు మిషన్ ఉపయోగించడం, కొలతలు, బట్ట కటింగ్ మరియు స్టిచింగ్ నేర్చుకోవచ్చు. శిక్షణ పూర్తయ్యాక సర్టిఫికెట్ మీ మొబైల్‌కు డిజిటల్‌గా వస్తుంది; ఒకవేళ పోస్ట్ ద్వారా కావాలనుకుంటే పోస్టల్ ఛార్జీలతో మీ ఇంటికే పంపబడుతుంది.",
    whoLabel: "ఎవరు తీసుకోవచ్చు?",
    whoTitle: "ఈ కోర్సు ఎవరికి ఉపయోగపడుతుంది?",
    whoList: [
      {
        icon: "👩‍👧",
        title: "గృహిణులు (Housewives)",
        desc: "ఇంట్లో ఖాళీ సమయంలో ఉంటూనే సొంతంగా ఆదాయం సంపాదించాలనుకునే మహిళలు.",
      },
      {
        icon: "🎓",
        title: "విద్యార్థినులు (10th, Inter, Degree)",
        desc: "చదువుతో పాటు ఉపయోగపడే ప్రాక్టికల్ స్కిల్ నేర్చుకుని సర్టిఫికెట్ పొందాలనుకునే వారు.",
      },
      {
        icon: "🧵",
        title: "ఇప్పటికే టైలరింగ్ చేస్తున్న వారు",
        desc: "అధికారిక సర్టిఫికెట్ లేకుండా కుట్టు పని చేస్తున్నవారు తమ నైపుణ్యానికి గుర్తింపు కోసం తీసుకోవచ్చు.",
      },
      {
        icon: "🏘️",
        title: "గ్రామీణ & పట్టణ మహిళలు",
        desc: "పల్లెటూళ్లు లేదా సిటీలు — ఎక్కడి నుంచైనా సరే ఆన్‌లైన్‌లో అప్లై చేసి నేర్చుకోవచ్చు.",
      },
    ],
    topicsLabel: "కోర్సు సిలబస్",
    topicsTitle: "Course Topics – నేర్చుకునే అంశాలు",
    topics: [
      {
        number: "01",
        title: "Sewing Machine Basics",
        telugu: "కుట్టు మిషన్ పరిచయం",
        description:
          "కుట్టు మిషన్ భాగాలు, దారం వేయడం, మిషన్ ఉపయోగించడం వంటి ప్రాథమిక విషయాలు నేర్చుకుంటారు.",
      },
      {
        number: "02",
        title: "Measurements",
        telugu: "కొలతలు తీసుకోవడం",
        description:
          "దుస్తులు కుట్టడానికి అవసరమైన కొలతలు ఎలా తీసుకోవాలి, వాటిని ఎలా ఉపయోగించాలి తెలుసుకుంటారు.",
      },
      {
        number: "03",
        title: "Fabric Cutting",
        telugu: "బట్ట కటింగ్",
        description:
          "బట్ట మడవడం, మార్కింగ్ చేయడం మరియు కొలతలకు అనుగుణంగా కటింగ్ చేయడం నేర్చుకుంటారు.",
      },
      {
        number: "04",
        title: "Stitching Techniques",
        telugu: "కుట్టు పద్ధతులు",
        description:
          "ప్రాథమిక స్టిచింగ్, అంచులు కుట్టడం, బట్టలను కలపడం వంటి పద్ధతులను అభ్యసిస్తారు.",
      },
      {
        number: "05",
        title: "Tailoring Practice",
        telugu: "టైలరింగ్ ప్రాక్టీస్",
        description:
          "నేర్చుకున్న పాఠాలను ఉపయోగించి కుట్టు పనిలో మీ నైపుణ్యాన్ని పెంచుకోవచ్చు.",
      },
    ],
    benefitsLabel: "COURSE BENEFITS",
    benefitsTitle: "USHA Course వల్ల ప్రయోజనాలు",
    benefits: [
      "అధికారిక గుర్తింపు: CSC మరియు USHA International Ltd. సంయుక్త సర్టిఫికెట్ మీ నైపుణ్యానికి బలమైన రుజువు.",
      "కస్టమర్లలో నమ్మకం: ఇంట్లో లేదా షాపులో సర్టిఫికెట్ ఫ్రేమ్ చేసి పెట్టుకోవడం వల్ల కొత్త కస్టమర్లకు నమ్మకం పెరుగుతుంది.",
      "ఇంటి నుంచే నేర్చుకునే సౌకర్యం: కేవలం ₹499 తో మొబైల్ యాప్‌లో మీకు నచ్చిన సమయంలో నేర్చుకోవచ్చు.",
      "శిక్షణ ఇచ్చే అవకాశం: అనుభవం వచ్చాక మీ ఊరిలోని మహిళలకు కుట్టు పని నేర్పిస్తూ ఆదాయం పొందవచ్చు.",
      "బ్యాంక్ లోన్లు & ప్రభుత్వ పథకాలు: Mudra Loan, PM Vishwakarma వంటి రుణాలకు దరఖాస్తు చేసేటప్పుడు ఇది సహాయపడుతుంది.",
      "స్వయం ఉపాధి: సొంత టైలరింగ్ షాప్ లేదా బొటిక్ (Boutique) ప్రారంభించడానికి ప్రాథమిక పునాది.",
    ],
    certLabel: "JOINT CERTIFICATION",
    certTitle: "USHA + CSC SPV Joint Certificate",
    certHeading: "USHA Sewing and Tailoring Certificate",
    certIntro:
      "USHA International Ltd. మరియు Common Services Centres (CSC SPV) సంయుక్తంగా అందించే Sewing and Tailoring Course Certification కార్యక్రమం.",
    certUsesTitle: "Certificate వల్ల ఉపయోగాలు & డెలివరీ",
    certUsesList: [
      "శిక్షణ పూర్తయిన తర్వాత డిజిటల్ సర్టిఫికెట్ ఉచితంగా మీ మొబైల్‌కు వస్తుంది.",
      "ఒకవేళ ప్రింటెడ్ సర్టిఫికెట్ పోస్ట్ ద్వారా కావాలనుకుంటే, పోస్టల్ ఛార్జీలతో మీ ఇంటికే పంపబడుతుంది.",
      "టైలరింగ్ కస్టమర్లకు మరియు షాప్ వద్ద మీ నైపుణ్యానికి నమ్మకం కలిగించడానికి ఉపయోగపడుతుంది.",
      "సొంత బొటిక్ లేదా టైలరింగ్ యూనిట్ ప్రారంభించడానికి మంచి ప్రోత్సాహం ఇస్తుంది.",
    ],
    certNote:
      "గమనిక: Certificate ఉద్యోగం, ఆదాయం లేదా బ్యాంకు రుణానికి నేరుగా హామీ కాదు. దాని ఉపయోగం సంబంధిత సంస్థల అర్హత నిబంధనలపై ఆధారపడి ఉంటుంది.",
    certStepsTitle: "Certificate పొందే విధానం",
    certSteps: [
      "KMR CSC ద్వారా లేదా USHA Silai Appలో కోర్సులో నమోదు కావాలి.",
      "యాప్‌లోని పాఠాలు, వీడియోలు మరియు స్టడీ మెటీరియల్ అభ్యసించాలి.",
      "అవసరమైన మాడ్యూల్స్ అన్నీ పూర్తి చేయాలి.",
      "యాప్‌లో ఉన్న అసెస్‌మెంట్ (పరీక్ష) పూర్తి చేసి ఉత్తీర్ణత సాధించాలి.",
      "నిబంధనల ప్రకారం డిజిటల్ సర్టిఫికెట్ మొబైల్‌కు వస్తుంది (పోస్ట్ కావాలంటే ఛార్జీలు వర్తిస్తాయి).",
    ],
    certRefNote:
      "గమనిక: ఇవి మీరు అందించిన reference images. అసలు సర్టిఫికెట్ నమూనా మరియు జారీ విధానం అధికారిక USHA / CSC మార్గదర్శకాల ప్రకారం ఉంటుంది.",
    udyamLabel: "FREE UDYAM ASSISTANCE",
    udyamTitle: "అర్హులైన వ్యాపారులకు Free Udyam Registration Assistance",
    udyamTag: "MSME BUSINESS REGISTRATION",
    udyamHeading: "మీ వ్యాపారానికి Udyam Registration",
    udyamDesc:
      "USHA Sewing Courseలో చేరిన వారు టైలరింగ్ లేదా ఇతర వ్యాపారం నిర్వహిస్తూ Udyam నిబంధనలకు అర్హులైతే, KMR CSC ద్వారా Udyam Registration దరఖాస్తుకు ఉచిత సహాయం పొందవచ్చు.",
    udyamHighlightStrong: "FREE APPLICATION ASSISTANCE",
    udyamHighlightSub: "అర్హత కలిగిన వ్యాపారాలకు KMR CSC ద్వారా ఉచిత సహాయం",
    udyamBenTitle: "Udyam Registration వల్ల ప్రయోజనాలు",
    businessBenefits: [
      "Udyam Registration ద్వారా MSME గుర్తింపు పొందవచ్చు.",
      "అర్హత ఉంటే కొన్ని MSME ప్రభుత్వ పథకాలకు దరఖాస్తు చేసుకోవచ్చు.",
      "ప్రభుత్వ కొనుగోలు / టెండర్ అవకాశాలను పరిశీలించవచ్చు.",
      "వ్యాపారానికి సంబంధించిన అధికారిక రిజిస్ట్రేషన్ వివరాలు పొందవచ్చు.",
      "బ్యాంకు రుణం కోసం దరఖాస్తు చేసేటప్పుడు MSME వివరాలు ఉపయోగపడవచ్చు.",
      "కస్టమర్లు మరియు వ్యాపార భాగస్వాములలో నమ్మకం పెరుగుతుంది.",
    ],
    udyamNote:
      "Udyam Registration ప్రభుత్వ పోర్టల్‌లో ఉచితం. కోర్సు చేసిన ప్రతి ఒక్కరికీ ఆటోమేటిక్‌గా Udyam Certificate రాదు. అర్హత కలిగిన నిజమైన వ్యాపారాలు మాత్రమే దరఖాస్తు చేసుకోవాలి.",
    loanLabel: "BUSINESS LOAN INFORMATION",
    loanTitle: "వ్యాపార అభివృద్ధికి MUDRA Loan అవకాశాలు",
    loanDesc:
      "టైలరింగ్ యూనిట్, కుట్టు మిషన్లు, చిన్న వ్యాపారం లేదా అర్హత కలిగిన ఇతర వ్యాపారాల కోసం PM MUDRA Yojana కింద రుణానికి దరఖాస్తు చేసుకునే అవకాశం ఉండవచ్చు.",
    loanCategories: [
      {
        name: "Shishu",
        amount: "₹50,000 వరకు",
        description: "చిన్న స్థాయిలో కొత్త వ్యాపారం ప్రారంభించేవారికి.",
      },
      {
        name: "Kishore",
        amount: "₹50,000 పైగా – ₹5 లక్షల వరకు",
        description: "ప్రారంభించిన వ్యాపారాన్ని అభివృద్ధి చేయడానికి.",
      },
      {
        name: "Tarun",
        amount: "₹5 లక్షల పైగా – ₹10 లక్షల వరకు",
        description: "వ్యాపార విస్తరణ మరియు అవసరమైన పెట్టుబడుల కోసం.",
      },
      {
        name: "Tarun Plus",
        amount: "₹10 లక్షల పైగా – ₹20 లక్షల వరకు",
        description:
          "గతంలో Tarun loan తీసుకుని విజయవంతంగా తిరిగి చెల్లించిన అర్హులైన వారికి.",
      },
    ],
    loanUsesTitle: "MUDRA Loan వల్ల ఉపయోగాలు",
    loanUses: [
      "చిన్న వ్యాపారాన్ని ప్రారంభించడానికి లేదా విస్తరించడానికి రుణ అవకాశం.",
      "కుట్టు మిషన్లు మరియు అవసరమైన పరికరాల కొనుగోలుకు ఆర్థిక సహాయం.",
      "వ్యాపారానికి అవసరమైన working capital కోసం దరఖాస్తు చేసే అవకాశం.",
      "PMMY కింద సాధారణంగా collateral-free credit అందించే విధానం.",
    ],
    loanNote:
      "ముఖ్య గమనిక: Udyam Certificate లేదా USHA Course Certificate ఉన్నంత మాత్రాన MUDRA loan ఖచ్చితంగా మంజూరు కాదు. ఇది తిరిగి చెల్లించాల్సిన బ్యాంకు రుణం.",
    officeLabel: "VISIT OUR OFFICE",
    officeTitle: "KMR CSC Officeలో USHA Course కోసం నమోదు చేసుకోండి",
    officeHeading: "ప్రత్యక్షంగా వచ్చి వివరాలు తెలుసుకోండి",
    officeDesc:
      "USHA Sewing & Tailoring Courseలో చేరాలనుకునే వారు KMR CSC Office, Machanpalli, Mahabubnagarకు నేరుగా రావచ్చు. మా వద్ద USHA Silai App installation, course selection మరియు registration stepsలో పూర్తి సహాయం పొందవచ్చు.",
    officeList: [
      "కోర్సు ఫీజు (₹499), అర్హతలు మరియు enrollment ప్రక్రియ తెలుసుకోండి.",
      "USHA Silai App ఉపయోగించడం గురించి సహాయం పొందండి.",
      "Course completion, assessment మరియు certificate విధానం తెలుసుకోండి.",
      "అర్హత ఉంటే ఉచిత Udyam Registration సహాయం గురించి అడగండి.",
    ],
    officeWaBtn: "ముందుగా WhatsApp చేయండి",
    stepsLabel: "HOW TO APPLY",
    stepsTitle: "USHA Course + Udyam Assistance ఎలా పొందాలి?",
    steps: [
      {
        num: "01",
        title: "USHA Course Enquiry",
        desc: "₹499 కోర్సు ఫీజు మరియు అడ్మిషన్ వివరాలు KMR CSC వద్ద తెలుసుకోండి.",
      },
      {
        num: "02",
        title: "Complete Course",
        desc: "USHA Silai Appలో కోర్సు పాఠాలు మరియు అసెస్‌మెంట్ పూర్తి చేయండి.",
      },
      {
        num: "03",
        title: "USHA + CSC Certificate",
        desc: "శిక్షణ పూర్తి చేసిన తర్వాత డిజిటల్ సర్టిఫికెట్ మొబైల్‌కు వస్తుంది (పోస్ట్ కావాలంటే ఛార్జీలు వర్తిస్తాయి).",
      },
      {
        num: "04",
        title: "Udyam Eligibility Check",
        desc: "మీకు అర్హత కలిగిన వ్యాపారం ఉంటే Udyam Registration కోసం KMR CSCను సంప్రదించండి.",
      },
      {
        num: "05",
        title: "Explore Business Loan",
        desc: "వ్యాపార అవసరం ఉంటే MUDRA వంటి పథకాల అర్హతను బ్యాంకు వద్ద పరిశీలించండి.",
      },
    ],
    appLabel: "USHA SILAI APP",
    appTitle: "USHA Silai App ద్వారా నేర్చుకోండి",
    appDesc:
      "USHA Silai Appలో తెలుగుతో పాటు 12 భాషల్లో అందుబాటులో ఉన్న కోర్సు పాఠాలు, వీడియోలు మరియు లెర్నింగ్ మెటీరియల్ ద్వారా అభ్యసించండి.",
    appDownloadBtn: "Download USHA Silai App",
    faqLabel: "FAQ",
    faqTitle: "తరచుగా అడిగే ప్రశ్నలు",
    faqs: [
      {
        question: "USHA Sewing Course ఫీజు ఎంత?",
        answer:
          "కోర్సు ఫీజు ₹499 మాత్రమే. ప్రస్తుత ఫీజు మరియు చెల్లింపు విధానాన్ని అడ్మిషన్ సమయంలో KMR CSC వద్ద నిర్ధారించుకోండి.",
      },
      {
        question: "ఈ కోర్సు ఎవరు తీసుకోవచ్చు? గ్రామాల వారు అప్లై చేయవచ్చా?",
        answer:
          "అవును! గృహిణులు, 10th/Inter/Degree విద్యార్థినులు, ఇప్పటికే టైలరింగ్ చేస్తున్న వారు, గ్రామాలు లేదా సిటీలు — ఎక్కడి నుంచైనా సరే అప్లై చేసుకోవచ్చు.",
      },
      {
        question: "సర్టిఫికెట్ ఎలా వస్తుంది? పోస్ట్ ద్వారా పంపుతారా?",
        answer:
          "శిక్షణ & పరీక్ష పూర్తయిన తర్వాత డిజిటల్ సర్టిఫికెట్ ఉచితంగా మీ మొబైల్‌కు వస్తుంది. ఒకవేళ ప్రింటెడ్ సర్టిఫికెట్ పోస్ట్ ద్వారా కావాలంటే పోస్టల్ ఛార్జీలు చెల్లించి పొందవచ్చు.",
      },
      {
        question: "KMR CSCలో Udyam Registration సహాయం ఉచితమా?",
        answer:
          "ఈ కోర్సు ద్వారా దరఖాస్తు చేసుకునే అర్హులైన వ్యాపారులకు KMR CSC ఉచిత దరఖాస్తు సహాయం అందిస్తుంది. అధికారిక ప్రభుత్వ Udyam Registrationకు కూడా ప్రభుత్వ ఫీజు లేదు.",
      },
      {
        question: "Udyam Certificate ఉంటే బ్యాంకు లోన్ వస్తుందా?",
        answer:
          "Udyam Certificate ఒక్కటే loan approvalకు హామీ కాదు. బ్యాంకు వ్యాపార ప్రణాళిక, ఆదాయం, తిరిగి చెల్లించే సామర్థ్యం పరిశీలించి నిర్ణయిస్తుంది.",
      },
    ],
    socialLabel: "FOLLOW KMR CSC",
    socialTitle: "మా Social Media Pagesను Follow చేయండి",
    socialDesc:
      "USHA Course updates, training information మరియు KMR CSC సేవల వివరాల కోసం మా social media pagesను follow అవ్వండి.",
    socialNote:
      "Facebook మరియు X/Twitter profile links అందిన తర్వాత వాటిని కూడా activate చేస్తాం.",
    ctaLabel: "KMR CSC COURSE ENQUIRY",
    ctaTitle: "USHA Courseలో చేరాలనుకుంటున్నారా?",
    ctaDesc:
      "₹499 కోర్సు ఫీజు, USHA + CSC Certificate, అర్హులైన వ్యాపారులకు Free Udyam Registration Assistance మరియు MUDRA Loan వివరాల కోసం మమ్మల్ని సంప్రదించండి.",
    ctaBtn: "WhatsApp ద్వారా సంప్రదించండి",
    sidebarLabel: "COURSE ENQUIRY",
    sidebarTitle: "Join USHA Sewing Course",
    sidebarFeeLabel: "Course Fee",
    sidebarBen1Title: "🎓 USHA + CSC Certificate",
    sidebarBen1Sub: "Digital copy free to mobile; post option with charges.",
    sidebarBen2Title: "📄 Free Udyam Assistance",
    sidebarBen2Sub: "For eligible businesses only.",
    sidebarBen3Title: "🏦 Business Loan Information",
    sidebarBen3Sub: "Loan eligibility depends on the lender.",
    sidebarWaBtn: "Enquire on WhatsApp",
    sidebarAllCourses: "View All Courses",
    popupTitle: "USHA టైలరింగ్ కోర్సు (₹499)",
    popupCta: "WhatsApp లో అప్లై చేయండి",
    popupClose: "మూసివేయి",
  },
  en: {
    back: "← Back to Courses",
    eyebrow: "KMR CSC • SKILL DEVELOPMENT (GOVT. PARTNERED)",
    heroTitle: "USHA Sewing Machine & Tailoring Course",
    heroDesc:
      "Learn tailoring through the USHA Silai App in Telugu and 12 languages! Students and women from villages or cities can apply from anywhere. Upon completion, get the joint USHA + CSC SPV Certificate (free digital copy sent to your mobile).",
    highlights: [
      "✓ Course Fee: ₹499 Only",
      "✓ USHA + CSC Certificate",
      "✓ Free Udyam Assistance (Eligible Businesses)",
    ],
    applyBtn: "Apply on WhatsApp",
    appBtn: "USHA Silai App",
    priceLabel: "COURSE FEE",
    priceTitle: "USHA Sewing & Tailoring Course",
    priceSub:
      "Register directly at KMR CSC – Machanpalli. Contact us for fee and enrollment guidance.",
    aboutLabel: "ABOUT THE COURSE",
    aboutTitle: "About This Course & Certification",
    aboutP1:
      "Tailoring is a practical self-employment skill. This joint certification program is offered by USHA International Ltd. and CSC SPV.",
    aboutP2:
      "Whether you live in a village or a city, you can learn sewing machine basics, measurements, fabric cutting, and stitching right from home on the USHA Silai App. After passing, the digital certificate is sent to your mobile for free; postal delivery is also available with applicable postal charges.",
    whoLabel: "WHO CAN TAKE IT?",
    whoTitle: "Who Should Apply for This Course?",
    whoList: [
      {
        icon: "👩‍👧",
        title: "Housewives",
        desc: "Women looking to earn an independent income from home in their free time.",
      },
      {
        icon: "🎓",
        title: "Students (10th, Inter, Degree)",
        desc: "Students who want to add a practical skill certificate alongside their education.",
      },
      {
        icon: "🧵",
        title: "Existing Tailors",
        desc: "Tailors working without a formal certificate who want official recognition for their skill.",
      },
      {
        icon: "🏘️",
        title: "Village & City Women",
        desc: "Anyone from rural villages or urban cities can apply online and learn easily.",
      },
    ],
    topicsLabel: "COURSE CURRICULUM",
    topicsTitle: "Course Topics – What You Will Learn",
    topics: [
      {
        number: "01",
        title: "Sewing Machine Basics",
        telugu: "Machine parts & threading",
        description:
          "Learn sewing machine components, threading, and safe operation fundamentals.",
      },
      {
        number: "02",
        title: "Measurements",
        telugu: "Accurate body measurements",
        description:
          "Understand how to take accurate garment measurements and apply them properly.",
      },
      {
        number: "03",
        title: "Fabric Cutting",
        telugu: "Folding, marking & cutting",
        description:
          "Learn fabric folding, chalk marking, and precise cutting as per measurements.",
      },
      {
        number: "04",
        title: "Stitching Techniques",
        telugu: "Basic stitching & seams",
        description:
          "Practice essential stitching methods, hemming, and joining fabric pieces.",
      },
      {
        number: "05",
        title: "Tailoring Practice",
        telugu: "Skill building",
        description:
          "Apply the lessons in real practice to build confidence in tailoring work.",
      },
    ],
    benefitsLabel: "COURSE BENEFITS",
    benefitsTitle: "Benefits of the USHA Course",
    benefits: [
      "Official Recognition: Joint certificate from CSC and USHA International Ltd. proves your skill.",
      "Customer Trust: Displaying a framed certificate builds strong trust with new customers.",
      "Learn from Home: Just ₹499 to learn at your own pace on your mobile phone.",
      "Teaching Opportunity: After gaining experience, you can train others in your village for extra income.",
      "Bank Loans & Govt Schemes: Helpful when applying for Mudra Loan, PM Vishwakarma, or other self-employment loans.",
      "Self-Employment: Solid foundation to start your own tailoring shop or boutique.",
    ],
    certLabel: "JOINT CERTIFICATION",
    certTitle: "USHA + CSC SPV Joint Certificate",
    certHeading: "USHA Sewing and Tailoring Certificate",
    certIntro:
      "Joint certification program offered by USHA International Ltd. and Common Services Centres (CSC SPV).",
    certUsesTitle: "Certificate Uses & Delivery",
    certUsesList: [
      "After training & assessment, the digital certificate is sent to your mobile for free.",
      "If you want a printed copy delivered by post, postal charges will apply.",
      "Helps build customer trust at your home or tailoring boutique.",
      "Encourages continuous practice and business growth.",
    ],
    certNote:
      "Note: A certificate alone does not guarantee a job, income, or bank loan. Usage depends on the eligibility rules of the respective institution.",
    certStepsTitle: "How to Earn the Certificate",
    certSteps: [
      "Enroll through KMR CSC or the USHA Silai App.",
      "Study all lessons, videos, and materials inside the app.",
      "Complete the required training modules.",
      "Pass the online assessment inside the app.",
      "Receive your digital certificate on mobile (postal option available with charges).",
    ],
    certRefNote:
      "Note: These are reference images. The final certificate design and issuance follow official USHA / CSC guidelines.",
    udyamLabel: "FREE UDYAM ASSISTANCE",
    udyamTitle: "Free Udyam Registration Assistance for Eligible Businesses",
    udyamTag: "MSME BUSINESS REGISTRATION",
    udyamHeading: "Udyam Registration for Your Business",
    udyamDesc:
      "Eligible tailoring or small business owners enrolling in the USHA Sewing Course can get free Udyam Registration application assistance at KMR CSC.",
    udyamHighlightStrong: "FREE APPLICATION ASSISTANCE",
    udyamHighlightSub: "Free help at KMR CSC for eligible genuine businesses",
    udyamBenTitle: "Benefits of Udyam Registration",
    businessBenefits: [
      "Official MSME recognition through Udyam Registration.",
      "Eligibility to explore MSME government schemes and subsidies.",
      "Access to explore government procurement / tender opportunities.",
      "Official registration identity for your small business.",
      "Helpful documentation when applying for bank business loans.",
      "Builds credibility and trust with customers and suppliers.",
    ],
    udyamNote:
      "Udyam Registration is free on the official government portal. It is not automatically issued just by taking the course—only eligible genuine businesses should apply.",
    loanLabel: "BUSINESS LOAN INFORMATION",
    loanTitle: "MUDRA Loan Opportunities for Business Growth",
    loanDesc:
      "Eligible tailoring units and small businesses can explore applying for loans under PM MUDRA Yojana.",
    loanCategories: [
      {
        name: "Shishu",
        amount: "Up to ₹50,000",
        description: "For starting a new small-scale business.",
      },
      {
        name: "Kishore",
        amount: "₹50,000 – ₹5 Lakh",
        description: "For growing an existing early-stage business.",
      },
      {
        name: "Tarun",
        amount: "₹5 Lakh – ₹10 Lakh",
        description: "For business expansion and larger investments.",
      },
      {
        name: "Tarun Plus",
        amount: "₹10 Lakh – ₹20 Lakh",
        description:
          "For eligible borrowers who previously repaid a Tarun loan.",
      },
    ],
    loanUsesTitle: "MUDRA Loan Uses",
    loanUses: [
      "Start or expand a tailoring or small business.",
      "Purchase sewing machines and essential equipment.",
      "Working capital requirements for daily operations.",
      "Typically offered as collateral-free credit under PMMY rules.",
    ],
    loanNote:
      "Important: Having a Udyam or USHA Certificate does not guarantee loan approval. It is a repayable bank loan evaluated on business plan and repayment capacity.",
    officeLabel: "VISIT OUR OFFICE",
    officeTitle: "Register at KMR CSC Office",
    officeHeading: "Visit Us Directly for Full Details",
    officeDesc:
      "Interested learners can visit KMR CSC Office, Machanpalli, Mahabubnagar for USHA Silai App setup, course selection, and registration assistance.",
    officeList: [
      "Check the ₹499 fee, eligibility, and enrollment process.",
      "Get hands-on help installing and using the USHA Silai App.",
      "Understand course completion, assessment, and certificate delivery.",
      "Ask about free Udyam Registration assistance if eligible.",
    ],
    officeWaBtn: "Message on WhatsApp First",
    stepsLabel: "HOW TO APPLY",
    stepsTitle: "How to Get USHA Course + Udyam Assistance",
    steps: [
      {
        num: "01",
        title: "USHA Course Enquiry",
        desc: "Confirm the ₹499 fee and registration steps at KMR CSC.",
      },
      {
        num: "02",
        title: "Complete Course",
        desc: "Finish the lessons and assessment inside the USHA Silai App.",
      },
      {
        num: "03",
        title: "USHA + CSC Certificate",
        desc: "Get the free digital certificate on mobile (postal option available with charges).",
      },
      {
        num: "04",
        title: "Udyam Eligibility Check",
        desc: "Contact KMR CSC if you run an eligible business for Udyam help.",
      },
      {
        num: "05",
        title: "Explore Business Loan",
        desc: "Check MUDRA loan eligibility with your bank if you need business funding.",
      },
    ],
    appLabel: "USHA SILAI APP",
    appTitle: "Learn via the USHA Silai App",
    appDesc:
      "Study lessons, videos, and materials available in Telugu and 12 languages inside the USHA Silai App.",
    appDownloadBtn: "Download USHA Silai App",
    faqLabel: "FAQ",
    faqTitle: "Frequently Asked Questions",
    faqs: [
      {
        question: "What is the USHA Sewing Course fee?",
        answer:
          "The course fee is ₹499. Please confirm current fee and payment details with KMR CSC during admission.",
      },
      {
        question: "Who can apply? Can village students join?",
        answer:
          "Yes! Housewives, 10th/Inter/Degree students, existing tailors, and women from any village or city can apply.",
      },
      {
        question: "How will I receive the certificate? Is post available?",
        answer:
          "After passing the assessment, the digital certificate is sent free to your mobile. If you need a printed copy by post, postal charges apply.",
      },
      {
        question: "Is Udyam Registration help free at KMR CSC?",
        answer:
          "Yes, KMR CSC provides free application assistance for eligible businesses enrolling through this course. The official government portal also charges no fee.",
      },
      {
        question: "Does a Udyam Certificate guarantee a bank loan?",
        answer:
          "No, banks evaluate business plan, income, documents, and repayment capacity before approving any loan.",
      },
    ],
    socialLabel: "FOLLOW KMR CSC",
    socialTitle: "Follow Our Social Media Pages",
    socialDesc:
      "Follow us for USHA Course updates, training info, and KMR CSC service announcements.",
    socialNote:
      "Facebook and X/Twitter links will be activated once profile URLs are added.",
    ctaLabel: "KMR CSC COURSE ENQUIRY",
    ctaTitle: "Ready to Join the USHA Course?",
    ctaDesc:
      "Contact us for the ₹499 course fee, USHA + CSC Certificate, Free Udyam Assistance for eligible businesses, and MUDRA Loan guidance.",
    ctaBtn: "Contact on WhatsApp",
    sidebarLabel: "COURSE ENQUIRY",
    sidebarTitle: "Join USHA Sewing Course",
    sidebarFeeLabel: "Course Fee",
    sidebarBen1Title: "🎓 USHA + CSC Certificate",
    sidebarBen1Sub: "Digital copy free to mobile; post option with charges.",
    sidebarBen2Title: "📄 Free Udyam Assistance",
    sidebarBen2Sub: "For eligible businesses only.",
    sidebarBen3Title: "🏦 Business Loan Information",
    sidebarBen3Sub: "Loan eligibility depends on the lender.",
    sidebarWaBtn: "Enquire on WhatsApp",
    sidebarAllCourses: "View All Courses",
    popupTitle: "USHA Tailoring Course (₹499)",
    popupCta: "Apply on WhatsApp",
    popupClose: "Close",
  },
};

function SocialLinks({ compact = false }) {
  return (
    <div className={`usha-social-links ${compact ? "usha-social-links-compact" : ""}`}>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="KMR CSC Instagram"
        title="Instagram"
        className="usha-social-link instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r="1" className="social-dot" />
        </svg>
        {!compact && <span>Instagram</span>}
      </a>

      <a
        href={YOUTUBE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="KMR CSC YouTube"
        title="YouTube"
        className="usha-social-link youtube"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2.5" y="5" width="19" height="14" rx="4" />
          <path d="M10 9l5 3-5 3z" className="social-fill" />
        </svg>
        {!compact && <span>YouTube</span>}
      </a>

      <span
        className="usha-social-link facebook is-pending"
        title="Facebook profile link not added yet"
        aria-label="Facebook profile link not added yet"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.4-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.5V13h2.7v8z" />
        </svg>
        {!compact && <span>Facebook</span>}
      </span>

      <span
        className="usha-social-link x-twitter is-pending"
        title="X/Twitter profile link not added yet"
        aria-label="X Twitter profile link not added yet"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.6 21H3.5l7.3-8.4L2.8 3h6.5l4.5 5.9zm-1.1 16h1.7L8.3 4.9H6.5z" />
        </svg>
        {!compact && <span>X / Twitter</span>}
      </span>
    </div>
  );
}

function UshaSewingDetails() {
  const [lang, setLang] = useState("te");
  const [showPopup, setShowPopup] = useState(false);

  const t = CONTENT[lang];

  useEffect(() => {
    const pageTitle =
      "USHA Sewing Machine & Tailoring Course | ₹499 | CSC Certificate | KMR CSC";
    const description =
      "Apply for the USHA Silai App Sewing & Tailoring Course (₹499) in Telugu & 12 languages at KMR CSC, Machanpalli. Get USHA + CSC SPV Certificate, digital copy free on mobile, post option available, & Free Udyam Registration assistance for eligible businesses.";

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
      "https://machanpallicsc.site/courses/usha-sewing-machine"
    );
    setMeta(
      'link[rel="canonical"]',
      "href",
      "https://machanpallicsc.site/courses/usha-sewing-machine",
      "link"
    );
  }, []);

  useEffect(() => {
    if (!ENABLE_POPUP) return;
    const timer = setTimeout(() => setShowPopup(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="course-details usha-course-page">
      {/* POPUP MODAL */}
      {showPopup && (
        <div
          className="usha-popup-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={t.popupTitle}
          onClick={() => setShowPopup(false)}
        >
          <div className="usha-popup-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="usha-popup-close"
              onClick={() => setShowPopup(false)}
              aria-label={t.popupClose}
            >
              ×
            </button>
            <h3>{t.popupTitle}</h3>
            <div className="usha-popup-img-wrap">
              <img
                src={POPUP_IMAGE}
                alt="USHA Sewing Course Offer"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="usha-popup-actions">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.popupCta}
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
        {/* TOP UTILITY BAR: BACK + LANGUAGE SWITCHER */}
        <div className="usha-top-bar">
          <Link to="/courses" className="back-courses">
            {t.back}
          </Link>

          <div className="usha-lang-toggle" role="group" aria-label="Language switcher">
            <button
              type="button"
              className={lang === "te" ? "usha-lang-btn active" : "usha-lang-btn"}
              onClick={() => setLang("te")}
            >
              తెలుగు
            </button>
            <button
              type="button"
              className={lang === "en" ? "usha-lang-btn active" : "usha-lang-btn"}
              onClick={() => setLang("en")}
            >
              English
            </button>
          </div>
        </div>

        {/* HERO */}
        <section className="analytics-hero">
          <div className="analytics-hero-content">
            <span className="analytics-eyebrow">{t.eyebrow}</span>
            <h1>{t.heroTitle}</h1>
            <p className="analytics-hero-description">{t.heroDesc}</p>

            <div className="analytics-highlights">
              {t.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>

            <div className="analytics-hero-actions">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.applyBtn}
              </a>

              <a
                href={USHA_APP}
                target="_blank"
                rel="noreferrer"
                className="analytics-secondary-btn"
              >
                {t.appBtn}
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
              alt="USHA Sewing and Tailoring Course"
              className="analytics-hero-image"
              decoding="async"
            />
          </a>
        </section>

        {/* PRICE */}
        <section className="usha-price-banner">
          <div>
            <span className="usha-price-label">{t.priceLabel}</span>
            <h2>{t.priceTitle}</h2>
            <p>{t.priceSub}</p>
          </div>
          <div className="usha-price-amount">₹499</div>
        </section>

        <div className="analytics-main-layout">
          <div className="analytics-main-content">
            {/* ABOUT */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.aboutLabel}</span>
              <h2>{t.aboutTitle}</h2>
              <p>{t.aboutP1}</p>
              <p>{t.aboutP2}</p>
              <a
                className="analytics-text-link"
                href={CSC_SKILLS}
                target="_blank"
                rel="noreferrer"
              >
                CSC SPV Skills Services →
              </a>
            </section>

            {/* WHO CAN TAKE IT */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.whoLabel}</span>
              <h2>{t.whoTitle}</h2>
              <div className="analytics-tools-grid">
                {t.whoList.map((item) => (
                  <article className="analytics-tool-card" key={item.title}>
                    <span className="usha-who-icon">{item.icon}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* TOPICS */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.topicsLabel}</span>
              <h2>{t.topicsTitle}</h2>
              <div className="analytics-tools-grid">
                {t.topics.map((topic) => (
                  <article className="analytics-tool-card" key={topic.number}>
                    <span className="analytics-tool-number">{topic.number}</span>
                    <h3>{topic.title}</h3>
                    <h4>{topic.telugu}</h4>
                    <p>{topic.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* COURSE BENEFITS */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.benefitsLabel}</span>
              <h2>{t.benefitsTitle}</h2>
              <div className="analytics-benefit-grid">
                {t.benefits.map((item, index) => (
                  <article className="analytics-benefit-card" key={index}>
                    <span className="analytics-check">✓</span>
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* CERTIFICATE */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.certLabel}</span>
              <h2>{t.certTitle}</h2>

              <div className="usha-certificate-layout">
                <div className="usha-certificate-content">
                  <div className="certificate-icon">🎓</div>
                  <h3>{t.certHeading}</h3>
                  <p>{t.certIntro}</p>

                  <h4>{t.certUsesTitle}</h4>
                  <ul className="analytics-info-list">
                    {t.certUsesList.map((use, i) => (
                      <li key={i}>{use}</li>
                    ))}
                  </ul>
                  <div className="analytics-important-note">{t.certNote}</div>

                  <h4>{t.certStepsTitle}</h4>
                  <ol className="analytics-info-list">
                    {t.certSteps.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ol>

                  <a
                    href={USHA_COURSE}
                    target="_blank"
                    rel="noreferrer"
                    className="analytics-government-link"
                  >
                    USHA Official Course Details →
                  </a>
                </div>

                <div className="usha-certificate-gallery">
                  <figure>
                    <img
                      src={CERTIFICATE_IMAGE_1}
                      alt="USHA course certificate reference image"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>Certificate Reference Image 1</figcaption>
                  </figure>
                  <figure>
                    <img
                      src={CERTIFICATE_IMAGE_2}
                      alt="USHA and CSC certificate reference image"
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>Certificate Reference Image 2</figcaption>
                  </figure>
                </div>
              </div>

              <div className="analytics-important-note">{t.certRefNote}</div>
            </section>

            {/* UDYAM */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.udyamLabel}</span>
              <h2>{t.udyamTitle}</h2>

              <div className="analytics-government-card">
                <span className="government-tag">{t.udyamTag}</span>
                <h3>{t.udyamHeading}</h3>
                <p>{t.udyamDesc}</p>

                <div className="usha-udayam-highlight">
                  <strong>{t.udyamHighlightStrong}</strong>
                  <span>{t.udyamHighlightSub}</span>
                </div>

                <h4>{t.udyamBenTitle}</h4>
                <div className="analytics-benefit-grid">
                  {t.businessBenefits.map((item, index) => (
                    <article className="analytics-benefit-card" key={index}>
                      <span className="analytics-check">✓</span>
                      <p>{item}</p>
                    </article>
                  ))}
                </div>

                <div className="analytics-important-note">{t.udyamNote}</div>

                <a
                  href={UDYAM_PORTAL}
                  target="_blank"
                  rel="noreferrer"
                  className="analytics-government-link"
                >
                  Official Udyam Registration Portal →
                </a>
              </div>
            </section>

            {/* BUSINESS LOAN */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.loanLabel}</span>
              <h2>{t.loanTitle}</h2>
              <p>{t.loanDesc}</p>

              <div className="usha-loan-grid">
                {t.loanCategories.map((loan) => (
                  <article className="usha-loan-card" key={loan.name}>
                    <span>{loan.name}</span>
                    <strong>{loan.amount}</strong>
                    <p>{loan.description}</p>
                  </article>
                ))}
              </div>

              <h4>{t.loanUsesTitle}</h4>
              <ul className="analytics-info-list">
                {t.loanUses.map((u, i) => (
                  <li key={i}>{u}</li>
                ))}
              </ul>

              <div className="analytics-important-note">{t.loanNote}</div>

              <a
                href={MUDRA_INFO}
                target="_blank"
                rel="noreferrer"
                className="analytics-government-link"
              >
                Official PM MUDRA Scheme Details →
              </a>
            </section>

            {/* KMR CSC OFFICE REGISTRATION */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.officeLabel}</span>
              <h2>{t.officeTitle}</h2>
              <div className="usha-office-card">
                <div className="usha-office-icon" aria-hidden="true">
                  🏢
                </div>
                <div className="usha-office-content">
                  <h3>{t.officeHeading}</h3>
                  <p>{t.officeDesc}</p>
                  <ul className="analytics-info-list">
                    {t.officeList.map((li, i) => (
                      <li key={i}>{li}</li>
                    ))}
                  </ul>
                  <p className="usha-office-address">
                    <strong>Office:</strong> KMR CSC, Machanpalli, Mahabubnagar
                  </p>
                  <div className="analytics-hero-actions">
                    <a
                      href={WHATSAPP}
                      target="_blank"
                      rel="noreferrer"
                      className="analytics-primary-btn"
                    >
                      {t.officeWaBtn}
                    </a>
                    <a href="tel:+916301604797" className="analytics-secondary-btn">
                      Call: 6301604797
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.stepsLabel}</span>
              <h2>{t.stepsTitle}</h2>
              <div className="usha-steps">
                {t.steps.map((s) => (
                  <article key={s.num}>
                    <span>{s.num}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* APP */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.appLabel}</span>
              <h2>{t.appTitle}</h2>
              <p>{t.appDesc}</p>
              <a
                href={USHA_APP}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.appDownloadBtn}
              </a>
            </section>

            {/* FAQ */}
            <section className="analytics-section">
              <span className="analytics-section-label">{t.faqLabel}</span>
              <h2>{t.faqTitle}</h2>
              <div className="analytics-faq-list">
                {t.faqs.map((faq, index) => (
                  <details className="analytics-faq-item" key={index}>
                    <summary>{faq.question}</summary>
                    <p>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* SOCIAL MEDIA (UNTOUCHED) */}
            <section className="analytics-section usha-social-section">
              <span className="analytics-section-label">{t.socialLabel}</span>
              <h2>{t.socialTitle}</h2>
              <p>{t.socialDesc}</p>
              <SocialLinks />
              <p className="usha-social-note">{t.socialNote}</p>
            </section>

            {/* CTA */}
            <section className="analytics-cta">
              <span className="analytics-section-label">{t.ctaLabel}</span>
              <h2>{t.ctaTitle}</h2>
              <p>{t.ctaDesc}</p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="analytics-primary-btn"
              >
                {t.ctaBtn}
              </a>
            </section>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="analytics-demo-sidebar">
            <div className="analytics-demo-heading">
              <span className="analytics-section-label">{t.sidebarLabel}</span>
              <h2>{t.sidebarTitle}</h2>
            </div>

            <img
              src={USHA_IMAGE}
              alt="USHA Sewing Course at KMR CSC"
              className="analytics-sidebar-image"
              loading="lazy"
              decoding="async"
            />

            <div className="usha-sidebar-price">
              <span>{t.sidebarFeeLabel}</span>
              <strong>₹499</strong>
            </div>

            <div className="usha-sidebar-benefit">
              <strong>{t.sidebarBen1Title}</strong>
              <span>{t.sidebarBen1Sub}</span>
            </div>

            <div className="usha-sidebar-benefit">
              <strong>{t.sidebarBen2Title}</strong>
              <span>{t.sidebarBen2Sub}</span>
            </div>

            <div className="usha-sidebar-benefit">
              <strong>{t.sidebarBen3Title}</strong>
              <span>{t.sidebarBen3Sub}</span>
            </div>

            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="analytics-demo-register"
            >
              {t.sidebarWaBtn}
            </a>

            <div className="analytics-demo-message">
              <strong>KMR CSC</strong>
              <span>Machanpalli, Mahabubnagar</span>
              <span>Course Enquiry &amp; Student Support</span>
            </div>

            <a
              href={USHA_APP}
              target="_blank"
              rel="noreferrer"
              className="analytics-secondary-btn"
            >
              USHA Silai App
            </a>

            <div className="usha-sidebar-social">
              <strong>Follow KMR CSC</strong>
              <SocialLinks compact />
            </div>

            <Link to="/courses" className="analytics-secondary-btn">
              {t.sidebarAllCourses}
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default UshaSewingDetails;