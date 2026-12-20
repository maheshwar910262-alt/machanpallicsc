
import "./CattleInsurance.css";

const WHATSAPP_NUMBER = "916301604797";

export default function CattleInsurance() {
  const message = encodeURIComponent(
    "Hello KMR CSC, I want details about Cattle Insurance. Please share eligibility, premium and required documents."
  );

  return (
    <main className="cattle-page">
      <section className="cattle-hero">
        <div className="cattle-content">
          <span className="cattle-tag">INSURANCE SERVICES</span>

          <h1>Cattle Insurance</h1>

          <p>
            Protect your valuable livestock against eligible financial
            losses due to accidental death and covered diseases.
            Get cattle insurance information and enquiry support
            through KMR CSC.
          </p>

          <a
            className="cattle-button"
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire on WhatsApp
          </a>
        </div>

        <div className="cattle-image">
          <img
  src="/images/cattle-insurance.jpg"
  alt="Cattle Insurance - Protect Your Livestock"
/>
        </div>
      </section>

      <section className="cattle-details">
        <h2>What is Cattle Insurance?</h2>

        <p>
          Cattle insurance helps rural farmers protect themselves
          from financial loss if insured cattle die due to covered
          accidents, injuries or diseases, subject to the policy terms.
        </p>

        <h2>Covered Risks</h2>

        <ul>
          <li>Accidental injury or death, where covered by the policy.</li>
          <li>Specified diseases and infections.</li>
          <li>Complications arising from covered surgical operations.</li>
          <li>Fire, explosion, lightning and related risks.</li>
          <li>Earthquakes and specified natural calamities.</li>
          <li>Storms, floods and inundation, subject to policy conditions.</li>
          <li>Riots, strikes and other specifically insured events.</li>
        </ul>

        <h2>Important Information</h2>

        <p>
          Coverage, exclusions, eligibility, premium and claim conditions
          depend on the insurance provider and policy document.
          Please confirm the exact coverage before purchasing.
        </p>

        <a
          className="cattle-button"
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Contact KMR CSC
        </a>
      </section>
    </main>
  );
}