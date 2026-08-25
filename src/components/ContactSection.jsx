import { useState } from "react";
import "./ContactSection.css";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    location: "",
    propertyType: "",
    monthlyBill: "",
    solution: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setSubmitted(false);

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Solar enquiry:", formData);

    setSubmitted(true);

    setFormData({
      fullName: "",
      phone: "",
      email: "",
      location: "",
      propertyType: "",
      monthlyBill: "",
      solution: "",
      message: "",
    });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-header">
          <span className="contact-tag">
            Get in Touch
          </span>

          <h2 className="contact-title">
            Let's Plan Your Solar Journey
          </h2>

          <p className="contact-description">
            Tell us about your energy requirements and property.
            Our team can help you explore a suitable solar solution.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>
              Start Your Solar Project
            </h3>

            <p>
              Share a few details about your requirements and
              we'll have the information needed to understand
              your solar enquiry.
            </p>

            <div className="contact-info-list">

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  01
                </span>

                <div>
                  <h4>Tell Us Your Requirement</h4>
                  <p>
                    Share your property and energy details.
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  02
                </span>

                <div>
                  <h4>Discuss Your Options</h4>
                  <p>
                    Understand the suitable solar solutions.
                  </p>
                </div>
              </div>

              <div className="contact-info-item">
                <span className="contact-info-icon">
                  03
                </span>

                <div>
                  <h4>Move Towards Solar</h4>
                  <p>
                    Take the next step with a solution designed
                    around your requirements.
                  </p>
                </div>
              </div>

            </div>
          </div>

          <div className="contact-form-wrapper">

            {submitted && (
              <div className="contact-success">
                <strong>Enquiry Submitted Successfully!</strong>

                <p>
                  Thank you for sharing your requirements.
                  Our team will review your enquiry.
                </p>
              </div>
            )}

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="contact-form-grid">

                <div className="form-group">
                  <label htmlFor="fullName">
                    Full Name
                  </label>

                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location">
                    Location
                  </label>

                  <input
                    type="text"
                    id="location"
                    name="location"
                    placeholder="City / District"
                    value={formData.location}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="propertyType">
                    Property Type
                  </label>

                  <select
                    id="propertyType"
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                  >
                    <option value="">
                      Select property type
                    </option>

                    <option value="residential">
                      Residential
                    </option>

                    <option value="commercial">
                      Commercial
                    </option>

                    <option value="industrial">
                      Industrial
                    </option>

                    <option value="agricultural">
                      Agricultural
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="monthlyBill">
                    Monthly Electricity Bill
                  </label>

                  <input
                    type="number"
                    id="monthlyBill"
                    name="monthlyBill"
                    placeholder="Approx. monthly bill"
                    value={formData.monthlyBill}
                    onChange={handleChange}
                    min="0"
                  />
                </div>

                <div className="form-group form-group-full">
                  <label htmlFor="solution">
                    Interested Solution
                  </label>

                  <select
                    id="solution"
                    name="solution"
                    value={formData.solution}
                    onChange={handleChange}
                  >
                    <option value="">
                      Select a solution
                    </option>

                    <option value="on-grid">
                      On-Grid Solar
                    </option>

                    <option value="off-grid">
                      Off-Grid Solar
                    </option>

                    <option value="hybrid">
                      Hybrid Solar & Battery
                    </option>

                    <option value="residential-solar">
                      Residential Solar
                    </option>

                    <option value="commercial-solar">
                      Commercial Solar
                    </option>

                    <option value="industrial-solar">
                      Industrial Solar
                    </option>

                    <option value="agricultural-solar">
                      Agricultural Solar
                    </option>
                  </select>
                </div>

                <div className="form-group form-group-full">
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

              </div>

              <button
                type="submit"
                className="contact-submit"
              >
                Submit Enquiry
              </button>

              <p className="contact-form-note">
                Your enquiry will be used only to understand
                your solar requirements.
              </p>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ContactSection;