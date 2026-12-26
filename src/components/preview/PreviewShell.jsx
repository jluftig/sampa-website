import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePageMeta } from '../useDailyMeta';
import '../../preview/redesign.css';

const FONT_HREF = {
  hub: 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&display=swap',
  a: 'https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;500;600;700&family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&display=swap',
  b: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap',
};

function conceptFromPath(pathname) {
  if (pathname.startsWith('/preview/concept-a')) return 'a';
  if (pathname.startsWith('/preview/concept-b')) return 'b';
  return 'hub';
}

function pageKind(pathname) {
  return pathname.endsWith('/join') ? 'join' : 'home';
}

function Switcher({ pathname }) {
  const concept = conceptFromPath(pathname);
  const kind = pageKind(pathname);
  const homeTo = concept === 'b' ? '/preview/concept-b' : '/preview/concept-a';
  const joinTo = concept === 'b' ? '/preview/concept-b/join' : '/preview/concept-a/join';
  const conceptATo = kind === 'join' ? '/preview/concept-a/join' : '/preview/concept-a';
  const conceptBTo = kind === 'join' ? '/preview/concept-b/join' : '/preview/concept-b';

  return (
    <nav className="preview-switcher" aria-label="Compare redesign concepts">
      <Link to="/preview/redesign" className={pathname === '/preview/redesign' ? 'is-current' : undefined}>
        Compare
      </Link>
      <Link to={conceptATo} className={concept === 'a' ? 'is-current' : undefined}>
        Concept A
      </Link>
      <Link to={conceptBTo} className={concept === 'b' ? 'is-current' : undefined}>
        Concept B
      </Link>
      {concept !== 'hub' && (
        <>
          <Link to={homeTo} className={kind === 'home' ? 'is-current' : undefined}>
            Home
          </Link>
          <Link to={joinTo} className={kind === 'join' ? 'is-current' : undefined}>
            Join
          </Link>
        </>
      )}
    </nav>
  );
}

export default function PreviewShell({ title, children }) {
  const { pathname } = useLocation();
  const concept = conceptFromPath(pathname);

  usePageMeta({
    title,
    robots: 'noindex, nofollow',
  });

  useEffect(() => {
    const id = 'sampa-preview-fonts';
    let link = document.getElementById(id);
    if (!link) {
      link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = FONT_HREF[concept];
    document.documentElement.classList.add('sampa-preview-root');
    return () => {
      document.documentElement.classList.remove('sampa-preview-root');
      const current = document.getElementById(id);
      if (current) current.remove();
    };
  }, [concept]);

  return (
    <div className={`preview-frame preview-frame-${concept}`}>
      <Switcher pathname={pathname} />
      {children}
      <Switcher pathname={pathname} />
    </div>
  );
}
