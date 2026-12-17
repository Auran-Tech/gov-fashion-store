import { useEffect, useState } from 'react';

function getRoute() {
  return decodeURIComponent(window.location.hash.replace(/^#\/?/, '') || 'home');
}

export function useHashRoute() {
  const [route, setRoute] = useState(getRoute);
  useEffect(() => {
    const onChange = () => { setRoute(getRoute()); window.scrollTo({ top: 0, behavior: 'instant' }); };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
