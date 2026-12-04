
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getServices } from "../services/api";

export default function AllServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getServices()
      .then(setServices)
      .catch(() => setError("Services load కాలేదు. మళ్లీ ప్రయత్నించండి."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading services...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="section">
      <div className="section-heading">
        <span className="tag">KMR CSC</span>
        <h1>All CSC Services</h1>
        <p>మా దగ్గర అందుబాటులో ఉన్న సేవల వివరాలు.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <Link
            className="service-card"
            key={service.id}
            to={`/services/${service.id}`}
          >
            {service.image && (
              <img
                src={service.image}
                alt={service.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                }}
              />
            )}

            <h3>{service.title}</h3>
            <p>{service.short_description || service.description}</p>
            <span className="service-link">View Details →</span>
          </Link>
        ))}
      </div>

      {services.length === 0 && (
        <p>ప్రస్తుతం Services అందుబాటులో లేవు.</p>
      )}
    </main>
  );
}
