import React, { Suspense, lazy, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';

const MOBILE_QUERY = '(max-width: 767px)';

const DesktopLandingApp = lazy(() =>
  import('./LandingApp').then(mod => ({ default: mod.LandingApp }))
);
const MobileLandingApp = lazy(() =>
  import('./MobileLandingApp').then(mod => ({ default: mod.MobileLandingApp }))
);

function LandingRouter() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia(MOBILE_QUERY).matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <Suspense fallback={<div style={{ minHeight: '100vh', backgroundColor: '#080A10' }} />}>
      {isMobile ? <MobileLandingApp /> : <DesktopLandingApp />}
    </Suspense>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <LandingRouter />
  </React.StrictMode>
);
