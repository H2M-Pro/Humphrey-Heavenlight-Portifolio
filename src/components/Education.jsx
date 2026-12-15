export const Education = () => {
  return (
    <section className="section section--muted" id="education" aria-labelledby="education-title">
      <div className="section-container">
        <div className="section-heading">
          <span className="eyebrow">Academic journey</span>
          <h2 className="section-title" id="education-title">Education</h2>
          <p className="section-subtitle">The academic foundation behind my development journey.</p>
        </div>
        <div className="education-card">
          <article className="education-entry">
            <span className="education-period">Expected graduation 2028</span>
            <h3>Bachelor of Science in Computer Science</h3>
            <p>University of Dodoma (UDOM)</p>
            <span className="education-status">Currently studying</span>
          </article>
        </div>
      </div>
    </section>
  );
};