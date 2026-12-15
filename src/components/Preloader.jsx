import h2mLogo from '../assets/h2mlogo.jpeg';
import './Preloader.css';

export const Preloader = ({ isExiting, onLogoLoad, onLogoError }) => (
  <div
    className={`preloader${isExiting ? ' preloader--exiting' : ''}`}
    role="status"
    aria-live="polite"
    aria-label="Loading H2M portfolio"
  >
    <div className="preloader-orbit" aria-hidden="true">
      <span className="preloader-ring preloader-ring--outer" />
      <span className="preloader-ring preloader-ring--inner" />
      <span className="preloader-logo-disc">
        <img
          className="preloader-logo"
          src={h2mLogo}
          alt="H2M — Hope to Millions logo"
          fetchPriority="high"
          decoding="async"
          onLoad={onLogoLoad}
          onError={onLogoError}
        />
      </span>
    </div>
  </div>
);
