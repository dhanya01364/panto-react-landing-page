import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">
      <h2>Testimonials</h2>

      <div className="testi-grid">
        <div className="testi-card">
          <p>
            “Great products and amazing service. My living room looks
            fantastic!”
          </p>
          <h4>— Alex</h4>
        </div>

        <div className="testi-card">
          <p>
            “High quality furniture at a reasonable price. Highly recommended
           !”
          </p>
          <h4>— Maria</h4>
        </div>

        <div className="testi-card">
          <p>
            “Fast delivery and excellent customer support. Very satisfied!”
          </p>
          <h4>— John</h4>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;