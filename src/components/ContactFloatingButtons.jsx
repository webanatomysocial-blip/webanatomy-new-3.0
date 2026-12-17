import { PiPhoneFill } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";
import "@/css/CareersComponentsCss/CareersFloatingButtons.css";

const PHONE = "919705030977";

export default function ContactFloatingButtons() {
  return (
    <div className="careers-floating-buttons">
      <a
        href={`tel:+${PHONE}`}
        className="careers-floating-icon"
        aria-label="Call +91 97050 30977"
        title="Call"
      >
        <PiPhoneFill size={20} />
      </a>
      <a
        href={`https://wa.me/${PHONE}`}
        target="_blank"
        rel="noopener noreferrer"
        className="careers-floating-cta"
        style={{ textDecoration: "none" }}
      >
        <FaWhatsapp size={18} />
        WhatsApp
      </a>
    </div>
  );
}
