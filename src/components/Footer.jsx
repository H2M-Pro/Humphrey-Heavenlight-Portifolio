import myLogo from '../assets/h2mlogo.jpeg';

// const footerLinks = [
//   { label: 'About', href: '#about' },
//   { label: 'Education', href: '#education' },
//   { label: 'Skills', href: '#skills' },
//   { label: 'Projects', href: '#projects' },
//   { label: 'Contact', href: '#contact' },
// ];

const copyrightYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="section-container footer-inner">
        <a className="footer-brand" href="#home" aria-label="H2M, back to home">
          <img src={myLogo} alt="" />
          {/* <span>H2M</span> */}
        </a>
        {/* <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map(({ label, href }) => (
            <a href={href} key={href}>{label}</a>
          ))} */}
        {/* </nav> */}
        <p className="footer-copyright">
          &copy; {copyrightYear} Humphrey Heavenlight.
        </p>
        <a className="back-to-top" href="#home">Back to top ↑</a>

      </div>
      
    </footer>
  );
}