import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import "./FloatingContact.css";

function FloatingContact() {
  return (
    <div className="floating-contact">

      {/* WhatsApp */}
      <a
        href="https://wa.me/917339074916"
        className="floating-contact-button floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Delta Enterprises on WhatsApp"
      >
        <span className="floating-contact-icon">
          <FaWhatsapp />
        </span>

        <span className="floating-contact-label">
          WhatsApp
        </span>
      </a>

      {/* Call */}
      <a
        href="tel:+917339074916"
        className="floating-contact-button floating-call"
        aria-label="Call Delta Enterprises"
      >
        <span className="floating-contact-icon">
          <FaPhoneAlt />
        </span>

        <span className="floating-contact-label">
          Call
        </span>
      </a>

    </div>
  );
}

export default FloatingContact;