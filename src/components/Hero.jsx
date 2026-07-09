import '../App.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">Future-ready learning</p>
        <h1>Learn the skills that shape tomorrow.</h1>
        <p className="hero-text">
          FutureTech Academy helps students build confidence in coding, design,
          and digital innovation with practical lessons and hands-on projects.
        </p>
        <div className="hero-buttons">
          <button id='primary-btn' type="button">Explore Courses</button>
          <button id='secondary-btn' type="button">Join Now</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
