
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://machanpallicsc.site";

const defaultSEO = {
  title: "KMR CSC | Online Government Services in Machanpalli",
  description:
    "KMR CSC Machanpalli provides information about PAN Card, Aadhaar, Voter ID, NIOS Admissions, student services and government online services.",
};

const seoPages = {
  "/": {
    title: "KMR CSC Machanpalli | Online Government Services",
    description:
      "Find PAN Card, Aadhaar, Voter ID, student services, NIOS admissions and government online service information at KMR CSC Machanpalli.",
  },

  "/about": {
    title: "About KMR CSC | Machanpalli Village Online Services",
    description:
      "Learn about KMR CSC Machanpalli, our village digital services, online application assistance and public information.",
  },

  "/pan": {
    title: "PAN Card Services in Machanpalli | KMR CSC",
    description:
      "Get information and application assistance for new PAN cards and PAN corrections at KMR CSC Machanpalli.",
  },

  "/voter": {
    title: "Voter ID Services in Machanpalli | KMR CSC",
    description:
      "Find information about voter registration, Voter ID corrections and voter services at KMR CSC Machanpalli.",
  },

  "/nios-admission": {
    title: "NIOS 10th & 12th Admissions in Machanpalli | KMR CSC",
    description:
      "Get NIOS Open Schooling 10th and 12th admission information and application assistance at KMR CSC Machanpalli.",
  },

  "/all-services": {
    title: "Government Online Services | KMR CSC Machanpalli",
    description:
      "Explore ABHA, e-Shram, DigiLocker, Tele-Law and other government digital service information at KMR CSC.",
  },

  "/student-updates": {
    title: "Student Updates & Scholarships | KMR CSC",
    description:
      "Find student updates, education information, scholarship announcements and useful student resources.",
  },

  "/courses": {
    title: "Courses & Training Information | KMR CSC",
    description:
      "Explore available courses, training information and learning opportunities.",
  },

  "/village-services": {
    title: "Machanpalli Village Information & Services | KMR CSC",
    description:
      "Explore Machanpalli village information, local services and government scheme updates.",
  },

  "/blood-donation": {
    title: "Blood Donation Information | Hyderabad & Mahabubnagar",
    description:
      "Find blood donation information and blood bank details for Hyderabad and Mahabubnagar.",
  },

  "/pvc-booking": {
    title: "PVC Card Booking Services | KMR CSC",
    description:
      "Get information about Aadhaar, PAN, e-Shram and Driving Licence PVC card booking at KMR CSC.",
  },

  "/free-demo": {
    title: "Free Demo Classes & Registration | KMR CSC",
    description:
      "Explore free demo classes, course information and registration details.",
  },

  "/contact": {
    title: "Contact KMR CSC Machanpalli | VLE KMR",
    description:
      "Contact KMR CSC Machanpalli for village online services and application assistance.",
  },

  "/students": {
    title: "Student Services & Education Information | KMR CSC",
    description:
      "Explore student services, education information and useful online resources at KMR CSC.",
  },

  "/abha": {
    title: "ABHA Card Information | KMR CSC Machanpalli",
    description:
      "Learn about ABHA digital health account services and official registration information.",
  },

  "/cattle-insurance": {
    title: "Cattle Insurance Information | KMR CSC Machanpalli",
    description:
      "Get cattle insurance information and application assistance details at KMR CSC Machanpalli.",
  },
};

function setMeta(name, content, attribute = "name") {
  let element = document.head.querySelector(
    `meta[${attribute}="${name}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');

  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }

  link.setAttribute("href", url);
}

export default function SEO() {
  const location = useLocation();

  useEffect(() => {
    const pathname =
      location.pathname.replace(/\/+$/, "") || "/";

    let pageSEO = seoPages[pathname] || defaultSEO;

    if (pathname.startsWith("/courses/")) {
      pageSEO = {
        title: "Course Details & Training Information | KMR CSC",
        description:
          "Explore course details, training information and learning opportunities.",
      };
    }

    if (pathname.startsWith("/services/")) {
      pageSEO = {
        title: "Government Service Details | KMR CSC Machanpalli",
        description:
          "Find service details, eligibility information and application guidance at KMR CSC Machanpalli.",
      };
    }

    if (pathname.startsWith("/apply/")) {
      pageSEO = {
        title: "Online Service Application | KMR CSC Machanpalli",
        description:
          "Find application information and assistance for online services at KMR CSC Machanpalli.",
      };
    }

    const title = pageSEO.title;
    const description = pageSEO.description;
    const canonicalURL = `${SITE_URL}${pathname}`;

    document.title = title;

    setMeta("description", description);
    setMeta("robots", "index, follow");
    setMeta("googlebot", "index, follow");

    setMeta("og:type", "website", "property");
    setMeta("og:site_name", "KMR CSC Machanpalli", "property");
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:url", canonicalURL, "property");
    setMeta("og:locale", "en_IN", "property");

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);

    setCanonical(canonicalURL);

  }, [location.pathname]);

  return null;
}
