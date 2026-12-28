import React from 'react';
import { Link } from 'react-router-dom';
import PreviewShell from '../../components/preview/PreviewShell';

export default function PreviewRedesignHub() {
  return (
    <PreviewShell title="SAMPA redesign concepts">
      <main className="preview-hub">
        <h1>Two homepage and Join concepts</h1>
        <p>
          These routes restyle the public homepage and the Join page only.
          Live membership checkout stays on the current Join flow.
        </p>
        <ul className="preview-hub-list">
          <li>
            <h2>Concept A. Medical-editorial</h2>
            <p>Calm clinical publication. Warm paper, Source Serif 4 headlines, one teal accent.</p>
            <Link to="/preview/concept-a">Home</Link>
            <Link to="/preview/concept-a/join">Join</Link>
          </li>
          <li>
            <h2>Concept B. Bold scroll-story</h2>
            <p>One point per section. Large verified figures, Fraunces headlines, stone and ink pacing.</p>
            <Link to="/preview/concept-b">Home</Link>
            <Link to="/preview/concept-b/join">Join</Link>
          </li>
        </ul>
      </main>
    </PreviewShell>
  );
}
