
import { useEffect, useState } from "react";
import { API_BASE_URL } from "../services/api";
import "./BloodDonation.css";

function BloodDonation() {
  const [places, setPlaces] = useState([]);
  const [location, setLocation] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchPlaces() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/blood-donation-places/`
        );

        if (!response.ok) {
          throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        if (isMounted) {
          setPlaces(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (isMounted) {
          setError("Unable to load blood bank information. Please try again later.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchPlaces();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredPlaces =
    location === "all"
      ? places
      : places.filter((place) => place.location === location);

  return (
    <main className="blood-page">
      <section className="blood-hero">
        <span className="blood-tag">PUBLIC SERVICE INFORMATION</span>

        <h1>Blood Donation & Blood Banks</h1>

        <p>
          Find verified blood banks and donation centres in
          Hyderabad and Mahabubnagar.
        </p>

        <p className="blood-note">
          Please contact the blood bank directly to confirm
          availability, timings and donation requirements.
        </p>
      </section>

      <section className="blood-content">
        <div className="blood-heading">
          <h2>Find Blood Banks</h2>
          <p>Select your preferred location.</p>
        </div>

        <div className="blood-filters">
          <button
            type="button"
            className={location === "all" ? "active" : ""}
            onClick={() => setLocation("all")}
          >
            All Locations
          </button>

          <button
            type="button"
            className={location === "hyderabad" ? "active" : ""}
            onClick={() => setLocation("hyderabad")}
          >
            Hyderabad
          </button>

          <button
            type="button"
            className={location === "mahabubnagar" ? "active" : ""}
            onClick={() => setLocation("mahabubnagar")}
          >
            Mahabubnagar
          </button>
        </div>

        {loading && (
          <p className="blood-message">Loading blood bank details...</p>
        )}

        {!loading && error && (
          <p className="blood-message blood-error">{error}</p>
        )}

        {!loading && !error && filteredPlaces.length === 0 && (
          <div className="blood-empty">
            <span>🩸</span>
            <h3>No verified blood banks available</h3>
            <p>
              Verified listings for this location will appear here
              when added by the administrator.
            </p>
          </div>
        )}

        {!loading && !error && filteredPlaces.length > 0 && (
          <div className="blood-grid">
            {filteredPlaces.map((place) => (
              <article className="blood-card" key={place.id}>
                <div className="blood-card-icon">🩸</div>

                <h3>{place.name}</h3>

                <span className="blood-location">
                  {place.location === "hyderabad"
                    ? "Hyderabad"
                    : "Mahabubnagar"}
                </span>

                <p className="blood-address">
                  <strong>Address:</strong> {place.address}
                </p>

                {place.phone && (
                  <p className="blood-phone">
                    <strong>Phone:</strong> {place.phone}
                  </p>
                )}

                <div className="blood-actions">
                  {place.phone && (
                    <a
                      className="blood-call-btn"
                      href={`tel:${place.phone.replace(/[^\d+]/g, "")}`}
                    >
                      Call Blood Bank
                    </a>
                  )}

                  {place.website && (
                    <a
                      className="blood-web-btn"
                      href={place.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Official Website →
                    </a>
                  )}
                </div>

                <p className="blood-verified">
                  ✓ Verified listing
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default BloodDonation;
