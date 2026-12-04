
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API_BASE_URL } from "../services/api";


const WHATSAPP_NUMBER = "916301604797";

export default function BookingForm() {
  const { id } = useParams();

  const [form, setForm] = useState({
    customer_name: "",
    mobile: "",
    email: "",
    village: "",
    details: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const updateField = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/bookings/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          service_id: Number(id),
          ...form,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Application submission failed."
        );
      }

      setMessage(
        `Application submitted successfully! Your Booking ID is ${data.booking_id}`
      );

      setForm({
        customer_name: "",
        mobile: "",
        email: "",
        village: "",
        details: "",
      });
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `Hello KMR CSC,\nI need assistance.\nService ID: ${id}\nName: ${form.customer_name}\nMobile: ${form.mobile}\nVillage: ${form.village}\nDetails: ${form.details}`
  );

  return (
    <main className="section">
      <div className="section-heading">
        <span className="tag">KMR CSC</span>
        <h1>Online Application Form</h1>
        <p>మీ వివరాలను నమోదు చేసి Submit చేయండి.</p>
      </div>

      <form
        onSubmit={submitForm}
        style={{
          maxWidth: "650px",
          margin: "auto",
          display: "grid",
          gap: "16px",
        }}
      >
        <label>
          Customer Name *
          <input
            name="customer_name"
            value={form.customer_name}
            onChange={updateField}
            required
            maxLength={150}
            placeholder="Enter your name"
          />
        </label>

        <label>
          Mobile Number *
          <input
            name="mobile"
            value={form.mobile}
            onChange={updateField}
            required
            maxLength={10}
            pattern="[0-9]{10}"
            inputMode="numeric"
            placeholder="10 digit mobile number"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            placeholder="Email address (optional)"
          />
        </label>

        <label>
          Village
          <input
            name="village"
            value={form.village}
            onChange={updateField}
            placeholder="Enter village name"
          />
        </label>

        <label>
          Application Details
          <textarea
            name="details"
            value={form.details}
            onChange={updateField}
            rows="4"
            placeholder="Describe your requirement"
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="primary-btn"
        >
          {loading ? "Submitting..." : "Submit Application"}
        </button>

        <a
          className="primary-btn"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Apply Through WhatsApp
        </a>

        {message && (
          <p role="status" aria-live="polite">{message}</p>
        )}

        <Link to={`/services/${id}`}>
          Back to Service
        </Link>
      </form>
    </main>
  );
}
