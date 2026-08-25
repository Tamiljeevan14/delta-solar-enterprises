import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Customer Testimonial",
    role: "Verified customer review will appear here",
    review:
      "Real customer feedback will be added here once verified information is provided by Delta Solar Enterprises.",
  },
  {
    id: 2,
    name: "Customer Testimonial",
    role: "Verified customer review will appear here",
    review:
      "Real customer feedback will be added here once verified information is provided by Delta Solar Enterprises.",
  },
  {
    id: 3,
    name: "Customer Testimonial",
    role: "Verified customer review will appear here",
    review:
      "Real customer feedback will be added here once verified information is provided by Delta Solar Enterprises.",
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-container">

        <div className="testimonials-header">
          <span className="testimonials-tag">
            Customer Stories
          </span>

          <h2 className="testimonials-title">
            Trusted by Customers
          </h2>

          <p className="testimonials-description">
            Hear from the people and businesses who have chosen solar
            energy for a cleaner and more sustainable future.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <article
              className="testimonial-card"
              key={testimonial.id}
            >
              <div className="testimonial-quote">
                “
              </div>

              <p className="testimonial-review">
                {testimonial.review}
              </p>

              <div className="testimonial-author">
                <div className="testimonial-avatar">
                  {testimonial.id}
                </div>

                <div>
                  <h3>{testimonial.name}</h3>
                  <p>{testimonial.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;