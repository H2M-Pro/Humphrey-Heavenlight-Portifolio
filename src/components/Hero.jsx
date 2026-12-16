import myPicture from '../assets/mypicture.jpg';
import { DownloadCV } from './public/DownloadCV';
export const Hero = () => {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="section-container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">Computer Scientist &amp; developer</p>
          <h1 className="hero-title" id="hero-title">
            Humphrey <span>Heavenlight</span>
          </h1>
          <p className="hero-role">Curious about software. Focused on what&apos;s next.</p>
          <p className="hero-description">
            I&apos;m a Computer Science student at the University of Dodoma with a passion for
            building software and exploring emerging technologies. I&apos;m growing my skills
            through hands-on projects and working toward a future in technology.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">
              Explore projects <span aria-hidden="true">→</span>
            </a>
            {/* <a className="btn btn-outline" href="#contact">Contact me</a> */}
            <DownloadCV />
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <span className="hero-orbit-label hero-orbit-label--top">Software Developer</span>
          <div className="hero-portrait">
            <img src={myPicture} alt="" />
          </div>
          <span className="hero-orbit-label hero-orbit-label--bottom">See Me  Crowned At The Top</span>
        </div>
      </div>
    </section>
  );
};