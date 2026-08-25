import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  ArrowUpRight,
  Send,
  CheckCircle2,
} from "lucide-react";

import ScrollReveal from "../components/ScrollReveal";
import SEO from "../components/SEO";
import "./Contact.css";


/* =========================================
   INSTAGRAM ICON
========================================= */

function InstagramIcon({ size = 22 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <circle
        cx="12"
        cy="12"
        r="4"
        stroke="currentColor"
        strokeWidth="1.8"
      />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}


function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);


  /* =========================================
     HANDLE INPUT
  ========================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatusMessage("");
    setIsSuccess(false);
  };


  /* =========================================
     SEND EMAIL
  ========================================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSending(true);
    setStatusMessage("");
    setIsSuccess(false);

    try {
      await emailjs.send(
        "service_lz8wyzo",
        "template_mwy10eg",
        {
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          service: formData.service,
          message: formData.message,
        },
        {
          publicKey: "Ss5YWf3tb-DfFpUeq",
        }
      );

      setIsSuccess(true);

      setStatusMessage(
        "Your enquiry has been sent successfully!"
      );

      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);

      setIsSuccess(false);

      setStatusMessage(
        "Unable to send your enquiry. Please try again."
      );

    } finally {
      setIsSending(false);
    }
  };


  return (
    <main className="contact-page">

      {/* =========================================
          SEO
      ========================================= */}

      <SEO
        title="Contact Us"
        description="Contact Delta Enterprises & Solar Power Solution for solar consultation, residential, commercial, industrial and agricultural solar enquiries."
        keywords="contact Delta Solar, contact solar company, solar consultation, solar enquiry, solar installation enquiry, Delta Enterprises, solar energy solutions"
      />


      {/* =========================================
          HERO
      ========================================= */}

      <section className="contact-hero">

        <div className="contact-container">

          <ScrollReveal direction="up">

            <span className="contact-eyebrow">
              LET'S CONNECT
            </span>

            <h1>
              Let's Build Your
              <span>Solar Future</span>
            </h1>

            <p>
              Have a solar requirement? Tell us about your
              project and let's explore the right solution
              together.
            </p>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          CONTACT MAIN
      ========================================= */}

      <section className="contact-main">

        <div className="contact-container contact-grid">


          {/* =========================================
              LEFT SIDE
          ========================================= */}

          <ScrollReveal direction="left">

            <div className="contact-intro">

              <span className="contact-section-tag">
                GET IN TOUCH
              </span>

              <h2>
                Start a Conversation
              </h2>

              <p>
                Whether you are planning solar for your home,
                business, industry or agricultural property,
                send us your requirements.
              </p>


              {/* CONTACT CARDS */}

              <div className="contact-social-cards">


                {/* EMAIL */}

                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=deltasolarsolutions94@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-card"
                >

                  <div className="contact-social-icon">

                    <Mail
                      size={22}
                      strokeWidth={1.8}
                    />

                  </div>

                  <div className="contact-social-content">

                    <span>
                      EMAIL US
                    </span>

                    <strong>
                      deltasolarsolutions94@gmail.com
                    </strong>

                  </div>

                  <ArrowUpRight
                    className="contact-social-arrow"
                    size={20}
                  />

                </a>


                {/* INSTAGRAM */}

                <a
                  href="https://www.instagram.com/deltaenterprise_solarpower/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-card"
                >

                  <div className="contact-social-icon">

                    <InstagramIcon size={22} />

                  </div>

                  <div className="contact-social-content">

                    <span>
                      FOLLOW US
                    </span>

                    <strong>
                      @deltaenterprise_solarpower
                    </strong>

                  </div>

                  <ArrowUpRight
                    className="contact-social-arrow"
                    size={20}
                  />

                </a>

              </div>


              {/* TRUST NOTE */}

              <div className="contact-trust-note">

                <span className="contact-trust-dot">
                  ✦
                </span>

                <p>
                  Tell us what you need. We'll help you
                  understand the next step.
                </p>

              </div>

            </div>

          </ScrollReveal>


          {/* =========================================
              RIGHT SIDE FORM
          ========================================= */}

          <ScrollReveal
            direction="right"
            delay={150}
          >

            <div className="contact-form-wrapper">


              {/* FORM HEADER */}

              <div className="contact-form-top">

                <span>
                  SOLAR ENQUIRY
                </span>

                <p>
                  Fill in your details and we'll get back to you.
                </p>

              </div>


              {/* FORM */}

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >


                {/* NAME + PHONE */}

                <div className="contact-form-row">

                  <div className="contact-field">

                    <label htmlFor="name">
                      Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />

                  </div>


                  <div className="contact-field">

                    <label htmlFor="phone">
                      Phone
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>


                {/* EMAIL */}

                <div className="contact-field">

                  <label htmlFor="email">
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>


                {/* SERVICE */}

                <div className="contact-field">

                  <label htmlFor="service">
                    What do you need?
                  </label>

                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select a service
                    </option>

                    <option value="Solar Consultation">
                      Solar Consultation
                    </option>

                    <option value="Residential Solar">
                      Residential Solar
                    </option>

                    <option value="Commercial Solar">
                      Commercial Solar
                    </option>

                    <option value="Industrial Solar">
                      Industrial Solar
                    </option>

                    <option value="Agricultural Solar">
                      Agricultural Solar
                    </option>

                    <option value="Solar Fencing">
                      Solar Fencing
                    </option>

                    <option value="EPC Solar Power Plant">
                      EPC Solar Power Plant
                    </option>

                    <option value="Other">
                      Other Enquiry
                    </option>

                  </select>

                </div>


                {/* MESSAGE */}

                <div className="contact-field">

                  <label htmlFor="message">
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us about your solar requirements..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                </div>


                {/* SUBMIT */}

                <button
                  type="submit"
                  className="contact-submit-button"
                  disabled={isSending}
                >

                  {isSending ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={18} />
                      Send Enquiry
                    </>
                  )}

                </button>


                {/* STATUS */}

                {statusMessage && (

                  <div
                    className={`contact-status ${
                      isSuccess
                        ? "success"
                        : "error"
                    }`}
                    role="status"
                  >

                    {isSuccess && (
                      <CheckCircle2 size={18} />
                    )}

                    <span>
                      {statusMessage}
                    </span>

                  </div>

                )}

              </form>

            </div>

          </ScrollReveal>

        </div>

      </section>


      {/* =========================================
          CTA
      ========================================= */}

      <section className="contact-cta">

        <div className="contact-container">

          <ScrollReveal direction="up">

            <div className="contact-cta-content">

              <span className="contact-section-tag">
                DELTA SOLAR ENTERPRISES
              </span>

              <h2>
                Your Solar Journey Starts Here.
              </h2>

              <p>
                Take the first step towards a cleaner and
                more sustainable energy future.
              </p>

            </div>

          </ScrollReveal>

        </div>

      </section>

    </main>
  );
}

export default Contact;