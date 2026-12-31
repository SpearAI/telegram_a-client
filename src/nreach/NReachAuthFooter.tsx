/* <-- NREACH CODE START --> */
import { memo } from '../lib/teact/teact';

import './NReachAuth.scss';

const NReachAuthFooter = () => {
  return (
    <footer className="nreach-auth-footer">
      <p className="nreach-auth-disclaimer">
        Third-party Telegram Web client powered by
        {' '}
        <a href="https://nreach.io" target="_blank" rel="noopener noreferrer">
          nReach
        </a>
        . Connects directly to Telegram servers; not an official Telegram website.
      </p>
      <div className="nreach-auth-links">
        <a href="https://nreach.io" target="_blank" rel="noopener noreferrer">
          nReach Home
        </a>
        <a href="https://nreach.io/privacy-policy" target="_blank" rel="noopener noreferrer">
          Privacy Policy
        </a>
        <a href="https://nreach.io/terms-of-service" target="_blank" rel="noopener noreferrer">
          Terms of Service
        </a>
      </div>
    </footer>
  );
};

export default memo(NReachAuthFooter);
/* <-- NREACH CODE END --> */
