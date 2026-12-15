export const Contact = () => {
  const phoneNumbers = ['+255688333026', '+255766827484'];

  return (
    <section className="section section--muted" id="contact" aria-labelledby="contact-title">
      <div className="section-container">
        <div className="contact-panel">
          <div>
            <span className="eyebrow">Get in touch</span>
            <h2 className="section-title" id="contact-title">Let&apos;s start a conversation.</h2>
            <p className="contact-intro">
              Have a question or want to connect? You can reach me directly by phone.
            </p>
          </div>
          <div className="contact-list" aria-label="Phone contact options">
            {phoneNumbers.map((phoneNumber) => (
              <a className="contact-link" href={`tel:${phoneNumber}`} key={phoneNumber}>
                <span className="contact-icon" aria-hidden="true">↗</span>
                <span>{phoneNumber}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};