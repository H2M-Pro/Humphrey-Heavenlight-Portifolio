export const About = () => {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section-container about-grid">
        <div className="about-heading">
          <span className="eyebrow">A little about me</span>
          <h2 className="section-title" id="about-title">Learning by building</h2>
        </div>
        <div className="about-copy">
          <p>
            I&apos;m studying Computer Science at the University of Dodoma, where I&apos;m
            building a foundation in computing and software development.
          </p>
          <p>
            I enjoy creating web applications and learning how different technologies
            work together. My projects are part of an ongoing journey to strengthen my
            practical skills and turn ideas into useful software.
          </p>
          <p>
            I&apos;m looking ahead to a career in technology, with a long-term goal of
            contributing to thoughtful software and continuing to grow as a developer.
          </p>
          <span className="about-note">Curiosity, consistency, and continuous learning.</span>
        </div>
      </div>
    </section>
  );
};