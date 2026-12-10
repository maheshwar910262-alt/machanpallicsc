
import { useEffect, useState } from "react";
import { getDemoClasses } from "../services/api";
import "./DemoPopup.css";

function DemoPopup() {
  const [demo, setDemo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // Fetch Demo Classes from Django API
    getDemoClasses()
      .then((data) => {
        console.log("Demo Classes API:", data);

        if (isMounted && Array.isArray(data) && data.length > 0) {
          setDemo(data[0]);
        }
      })
      .catch((error) => {
        console.error("Demo Popup API Error:", error);
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const closePopup = () => {
    sessionStorage.setItem("demoPopupClosed", "true");
    setClosed(true);
  };

  // Check session storage after component loads
  useEffect(() => {
    if (sessionStorage.getItem("demoPopupClosed") === "true") {
      setClosed(true);
    }
  }, []);

  const joinZoom = () => {
    if (demo?.zoom_url) {
      window.open(demo.zoom_url, "_blank", "noopener,noreferrer");
    } else {
      alert("Zoom meeting link is not available.");
    }
  };

  if (loading || closed || !demo) {
    return null;
  }

  return (
    <div className="demo-popup-overlay">
      <div className="demo-popup-box">

        <button
          className="demo-popup-close"
          onClick={closePopup}
          aria-label="Close popup"
        >
          ×
        </button>

        <div className="demo-popup-content">

          <p className="demo-popup-label">
            FREE LIVE DEMO CLASS
          </p>

          {demo.banner && (
            <img
              src={demo.banner}
              alt={demo.title || "Demo Class"}
              className="demo-popup-banner"
            />
          )}

          <h2>{demo.title}</h2>

          {demo.course_name && (
            <p>
              <strong>Course:</strong> {demo.course_name}
            </p>
          )}

          {demo.trainer_name && (
            <p>
              <strong>Trainer:</strong> {demo.trainer_name}
            </p>
          )}

          {demo.description && (
            <p className="demo-popup-description">
              {demo.description}
            </p>
          )}

          {demo.scheduled_at && (
            <p>
              <strong>Date & Time:</strong>{" "}
              {new Date(demo.scheduled_at).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
              })}
            </p>
          )}

          {demo.zoom_url && (
            <button
              className="demo-popup-join"
              onClick={joinZoom}
            >
              Join Live Zoom Class →
            </button>
          )}

          <p className="demo-popup-note">
            Close this popup to continue browsing the website.
          </p>

        </div>
      </div>
    </div>
  );
}

export default DemoPopup;
