import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../services/api";
import {
  MapPin, Home, Landmark, Users, Sprout,
  Flame, Building2, Phone, ArrowRight
} from "lucide-react";
import "./VillageServices.css";

const villageCategories = [
  {
    id: "temple",
    title: "Temple Information",
    telugu: "దేవాలయ సమాచారం",
    icon: Landmark,
    description: "గ్రామంలోని దేవాలయాలు, పూజలు, పండుగల వివరాలు."
  },
  {
    id: "panchayat",
    title: "Gram Panchayat",
    telugu: "గ్రామ పంచాయతీ",
    icon: Users,
    description: "గ్రామ సర్పంచ్ మరియు గ్రామ కార్యదర్శి వివరాలు."
  },
  {
    id: "aeo-gas",
    title: "AEO & Gas Agency",
    telugu: "వ్యవసాయ అధికారి మరియు గ్యాస్ ఏజెన్సీ",
    icon: Sprout,
    description: "వ్యవసాయ అధికారి మరియు గ్యాస్ ఏజెన్సీ సంప్రదింపు వివరాలు."
  },
  {
    id: "vle",
    title: "Village VLE Information",
    telugu: "గ్రామ CSC కేంద్రం",
    icon: Building2,
    description: "గ్రామ VLE మరియు CSC కేంద్రం వివరాలు."
  }
];

function VillageServices() {
  const [villageInfo, setVillageInfo] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);

  const galleryImages = [
    "/images/village-1.jpg",
    "/images/village-2.jpg",
    "/images/schemes-1.jpg",
    "/images/schemes-2.jpg"
  ];

  useEffect(() => {
   fetch(`${API_BASE_URL}/village-info/`)
      .then((response) => {
        if (!response.ok) throw new Error("API error");
        return response.json();
      })
      .then((data) => setVillageInfo(data))
      .catch((error) => console.error("Village API:", error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % galleryImages.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <main className="village-services-page">

      <div className="village-top">
        <Link to="/" className="village-home-link">
          <Home size={18} /> Home
        </Link>

        <h1>Machanpalli Village Information</h1>
        <p>మాచనపల్లి గ్రామ ప్రజలకు అవసరమైన సమాచారం</p>
      </div>

      <div className="village-main-layout">

        <section className="village-info-section">
          <h2>Village Information & Services</h2>

          {loading ? (
            <p>Loading village information...</p>
          ) : (
            <div className="village-info-grid">
              {villageCategories.map((category) => {
                const Icon = category.icon;
                const info = villageInfo.find(
                  (item) => item.category === category.id
                );

                return (
                  <article className="village-info-card" key={category.id}>
                    <div className="village-info-icon">
                      <Icon size={28} />
                    </div>

                    <h3>{category.title}</h3>
                    <h4>{category.telugu}</h4>
                    <p>{info?.description || category.description}</p>

                    {info ? (
                      <>
                        <div className="village-contact-details">
                          <p>
                            <strong>Name:</strong>{" "}
                            {info.contact_name || "No information"}
                          </p>
                          <p>
                            <strong>Details:</strong>{" "}
                            {info.details || "No information"}
                          </p>
                          <p>
                            <strong>Phone:</strong>{" "}
                            {info.phone || "No information"}
                          </p>
                          <p>
                            <strong>Address:</strong>{" "}
                            {info.address || "No information"}
                          </p>
                        </div>

                        {info.phone && (
                          <a
                            className="village-call-btn"
                            href={`tel:${info.phone}`}
                          >
                            <Phone size={16} /> Call Now
                          </a>
                        )}
                      </>
                    ) : (
                      <p className="village-empty">
                        No Information Available
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <aside className="village-gallery">
          <h2>Village Gallery</h2>

          <div className="village-slider">
            <img
              src={galleryImages[currentImage]}
              alt="Machanpalli village and schemes"
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
            />
          </div>

          <div className="village-slider-dots">
            {galleryImages.map((image, index) => (
              <button
                key={image}
                className={currentImage === index ? "active" : ""}
                onClick={() => setCurrentImage(index)}
                aria-label={`Show image ${index + 1}`}
              />
            ))}
          </div>

          <h3>Village & Government Schemes</h3>
          <p>
            గ్రామ ఫోటోలు, ప్రభుత్వ పథకాలు మరియు ముఖ్యమైన సమాచారం.
          </p>
        </aside>

      </div>

      <footer className="village-services-footer">
        KMR CSC Machanpalli – Village Information & Public Services
      </footer>

    </main>
  );
}

export default VillageServices;
