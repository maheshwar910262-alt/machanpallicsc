
import { useEffect, useState } from "react";
import { getSiteInformation } from "../services/api";

export default function Contact() {
  const [info, setInfo] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getSiteInformation()
      .then(setInfo)
      .catch(() => setError("Contact details not available."));
  }, []);

  if (error) return <main className="section">{error}</main>;
  if (!info) return <main className="section">Loading...</main>;

  const whatsapp = info.whatsapp_number.replace(/\D/g, "");

  return (
    <main className="section">
      <div className="section-heading">
        <span className="tag">KMR CSC</span>
        <h1>Contact Us</h1>
        <p>మా సేవల గురించి సమాచారం కోసం సంప్రదించండి.</p>
      </div>

      <div className="service-card">
        <h2>{info.contact_person}</h2>
        <p><strong>Village:</strong> {info.village}</p>
        <p><strong>Address:</strong> {info.address}</p>
        <p><strong>Mobile:</strong> {info.mobile}</p>
        <p><strong>Email:</strong> {info.email}</p>

        {info.mobile && (
          <a className="primary-btn" href={`tel:${info.mobile}`}>
            Call Us
          </a>
        )}

        {whatsapp && (
          <a
            className="primary-btn"
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        )}

        {info.map_url && (
          <p>
            <a href={info.map_url} target="_blank" rel="noopener noreferrer">
              View Location on Google Maps
            </a>
          </p>
        )}
      </div>
    </main>
  );
}
