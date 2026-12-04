
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Users,
  Monitor,
  Code,
  Trophy,
  Award,
  ArrowRight,
  Home,
  BookOpen
} from "lucide-react";
import "./StudentServices.css";

// Add or edit student information here
const studentCategories = [
  {
    id: 1,
    title: "CSC Study Certificates",
    telugu: "CSC విద్యా సర్టిఫికెట్లు",
    description: "CSC ద్వారా అందించే విద్యా కోర్సులు మరియు సర్టిఫికెట్ల సమాచారం.",
    icon: GraduationCap,
    information: []
  },
  {
    id: 2,
    title: "CSC USHA Training",
    telugu: "కుటుంబ మిషన్ శిక్షణ",
    description: "USHA / Kutumba Mission training, eligibility and certificate details.",
    icon: Users,
    information: []
  },
  {
    id: 3,
    title: "BCC Computer Course",
    telugu: "బేసిక్ కంప్యూటర్ కోర్సు",
    description: "Basic Computer Course, training and examination information.",
    icon: Monitor,
    information: []
  },
  {
    id: 4,
    title: "Online & Technical Training",
    telugu: "ఆన్‌లైన్ మరియు సాంకేతిక శిక్షణ",
    description: "Online training, application usage, website learning and technical skills.",
    icon: Code,
    information: []
  },
  {
    id: 5,
    title: "CSC Olympiad",
    telugu: "CSC ఒలింపియాడ్ పరీక్షలు",
    description: "Olympiad registrations, exams, results, prizes and certificates.",
    icon: Trophy,
    information: []
  },
  {
    id: 6,
    title: "Scholarships & Awards",
    telugu: "స్కాలర్‌షిప్స్ మరియు అవార్డులు",
    description: "Student scholarships, awards, eligibility and application notifications.",
    icon: Award,
    information: []
  }
];

function StudentServices() {
  const [selectedCard, setSelectedCard] = useState(null);

  return (
    <main className="student-services-page">

      <div className="student-services-header">
        <Link to="/" className="student-home-link">
          <Home size={18} />
          Home
        </Link>

        <div className="student-heading-icon">
          <BookOpen size={32} />
        </div>

        <h1>Student Services</h1>

        <p>
          విద్యార్థుల చదువు, శిక్షణ, పరీక్షలు మరియు సర్టిఫికెట్ల సమాచారం.
        </p>
      </div>

      <div className="student-services-grid">
        {studentCategories.map((item) => {
          const Icon = item.icon;
          const isSelected = selectedCard === item.id;

          return (
            <article className="student-service-card" key={item.id}>

              <div className="student-card-icon">
                <Icon size={32} />
              </div>

              <h2>{item.title}</h2>
              <h3>{item.telugu}</h3>

              <p className="student-card-description">
                {item.description}
              </p>

              <button
                className="student-view-button"
                onClick={() =>
                  setSelectedCard(isSelected ? null : item.id)
                }
              >
                {isSelected ? "Close Details" : "View Information"}
                <ArrowRight size={17} />
              </button>

              {isSelected && (
                <div className="student-card-details">
                  {item.information.length > 0 ? (
                    item.information.map((info, index) => (
                      <div key={index} className="student-info-item">
                        <h4>{info.title}</h4>
                        <p>{info.description}</p>
                        {info.link && (
                          <a
                            href={info.link}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Official Details →
                          </a>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="student-no-info">
                      No Information Available
                    </p>
                  )}
                </div>
              )}

            </article>
          );
        })}
      </div>

      {/* <footer className="student-services-footer">
        KMR CSC Machanpalli – Student Education & Training Information
      </footer> */}

    </main>
  );
}

export default StudentServices;
