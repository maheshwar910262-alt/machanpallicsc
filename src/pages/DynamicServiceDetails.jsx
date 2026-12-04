
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getService } from "../services/api";

const WHATSAPP_NUMBER = "916301604797";

export default function DynamicServiceDetails() {
  const { id } = useParams();

  const [service, setService] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getService(id)
      .then(setService)
      .catch(() => setError("Service వివరాలు లభించలేదు."));
  }, [id]);

  if (error) return <main className="section">{error}</main>;
  if (!service) return <main className="section">Loading...</main>;

  const message = `Hello KMR CSC, I need information about ${service.title}.`;

  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <main className="section">
      <span className="tag">{service.category}</span>

      <h1>{service.title}</h1>

      {service.image && (
        <img
          src={service.image}
          alt={service.title}
          style={{ width: "100%", maxWidth: "550px" }}
        />
      )}

      <p>{service.description}</p>

      {service.price_label && (
        <p>Service Charges: {service.price_label}</p>
      )}

      <h3>Required Documents</h3>
      <p>{service.required_documents || "Please contact KMR CSC."}</p>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Link
          className="primary-btn"
          to={`/apply/${service.id}`}
        >
          Apply Online
        </Link>

        <a
          className="primary-btn"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Enquiry
        </a>
      </div>
    </main>
  );
}
