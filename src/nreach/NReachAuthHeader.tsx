/* <-- NREACH CODE START --> */
import { memo } from '../lib/teact/teact';

import './NReachAuth.scss';

const NReachAuthHeader = () => {
  return (
    <div className="nreach-auth-header" aria-label="nReach Telegram Integration">
      <span className="nreach-auth-badge-brand">nReach</span>
      <span className="nreach-auth-badge-sep" aria-hidden="true">×</span>
      <span>Telegram CRM Integration</span>
    </div>
  );
};

export default memo(NReachAuthHeader);
/* <-- NREACH CODE END --> */
