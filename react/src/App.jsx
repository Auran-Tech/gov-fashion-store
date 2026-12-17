import { useEffect, useRef, useState } from 'react';
import originalPage from '../../GOV-V18.html?raw';

/**
 * Visual-parity migration: React owns the page lifecycle and the app shell.
 * The legacy storefront behavior is currently loaded in a scoped compatibility
 * layer so every existing route, interaction and bundled image remains intact.
 *
 * Do not mistake this adapter for the final declarative React rewrite.
 * Replace the legacy sections with React components incrementally, with
 * screenshot/interaction regression tests for each section.
 */
export default function App() {
  const host = useRef(null);
  const [phase, setPhase] = useState('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const parser = new DOMParser();
    const legacy = parser.parseFromString(originalPage, 'text/html');
    const styleTag = legacy.querySelector('style');
    const legacyScript = legacy.querySelector('script');

    if (!styleTag || !legacyScript || !host.current) {
      setMessage('The original storefront content could not be loaded.');
      setPhase('error');
      return;
    }

    // The source has one large embedded stylesheet and a single JavaScript
    // bootstrap containing all of the original product media and interactions.
    const style = document.createElement('style');
    style.dataset.govReactCompatibility = 'true';
    style.textContent = styleTag.textContent;
    document.head.appendChild(style);

    const bootstrap = document.createElement('script');
    bootstrap.dataset.govReactCompatibility = 'true';
    bootstrap.textContent = legacyScript.textContent;

    // Inline onclick attributes in the existing V18 templates expect the
    // original function declarations to be installed as classic global script.
    const sourceBody = legacy.body.cloneNode(true);
    sourceBody.querySelectorAll('script').forEach(s => s.remove());
    host.current.innerHTML = sourceBody.innerHTML;

    try {
      document.body.appendChild(bootstrap);
      setPhase('ready');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Storefront initialization failed.');
      setPhase('error');
    }

    return () => {
      style.remove();
      bootstrap.remove();
      if (host.current) host.current.replaceChildren();
    };
  }, []);

  return (
    <>
      {phase === 'loading' && (
        <div role="status" style={{ padding: 32, fontFamily: 'Arial, sans-serif' }}>
          Opening GOV collection…
        </div>
      )}
      {phase === 'error' && (
        <div role="alert" style={{ padding: 32, fontFamily: 'Arial, sans-serif' }}>
          {message}
        </div>
      )}
      <div ref={host} data-gov-react-shell style={{ display: phase === 'error' ? 'none' : 'contents' }} />
    </>
  );
}
