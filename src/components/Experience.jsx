import "./Experience.css";

function Experience() {
  return (
    <section className="experience">
      {/* Left empty column (image placeholder) */}
      <div className="exp-left"></div>

      {/* Right content */}
      <div className="exp-content">
        <h4>EXPERIENCES</h4>
        <h2>We Provide You The Best Experience</h2>
        <p>
          You don’t have to worry about the result because all of these interiors
          are made by people who are professionals in their fields with an
          elegant and luxurious style.
        </p>
        <a href="/">More Info →</a>
      </div>
    </section>
  );
}

export default Experience;