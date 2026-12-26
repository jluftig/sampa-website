import React from 'react';
import { Link } from 'react-router-dom';
import PreviewShell from '../../components/preview/PreviewShell';
import { MEMBERSHIP_TIERS, durationsForTier, durationLabel } from '../../lib/membership';
import {
  JOIN_STEPS,
  MEMBER_BENEFITS,
  MEMBERSHIP_INTRO,
  MULTIYEAR_NOTE,
  NAV_LINKS,
  ORG,
  PATRON_NOTE,
} from '../../preview/facts';

export default function PreviewConceptBJoin() {
  return (
    <PreviewShell title="Join SAMPA · Concept B">
      <div className="sampa-b">
        <header className="sampa-b-bar">
          <Link to="/preview/concept-b" className="sampa-b-wordmark">SAMPA</Link>
          <nav aria-label="Concept B">
            <Link to="/preview/concept-b">Home</Link>
            {NAV_LINKS.map((item) => (
              <Link key={item.href} to={item.href}>{item.label}</Link>
            ))}
          </nav>
        </header>

        <main className="sampa-b-join">
          <div className="sampa-b-inner">
            <h1>Join SAMPA</h1>
            <p>{MEMBERSHIP_INTRO}</p>
            <p>
              <Link to="/join" className="sampa-b-btn">Start membership</Link>
            </p>

            <h2>What you get</h2>
            <ul className="sampa-b-checks">
              {MEMBER_BENEFITS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2>How joining works</h2>
            <ol className="sampa-b-steps">
              {JOIN_STEPS.map((step) => (
                <li key={step.n}>
                  <strong>{step.n}</strong>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2>Dues</h2>
            <p>{MULTIYEAR_NOTE}</p>
            <p>{PATRON_NOTE}</p>
            <table className="sampa-b-tiers">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Terms</th>
                </tr>
              </thead>
              <tbody>
                {MEMBERSHIP_TIERS.map((tier) => (
                  <tr key={tier.key}>
                    <td>
                      <strong>{tier.name}</strong>
                      {tier.lede ? <div>{tier.lede}</div> : null}
                      <div>{tier.desc}</div>
                    </td>
                    <td>
                      {durationsForTier(tier).map((duration) => {
                        const amount = duration === 'lifetime' ? tier.lifetime : tier.prices[duration];
                        return (
                          <div key={String(duration)}>
                            {durationLabel(duration)} · ${amount}
                            {duration === 'lifetime' ? ' once' : ''}
                          </div>
                        );
                      })}
                      <div>
                        <Link to={`/join?tier=${tier.key}`}>Join as {tier.name}</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <p>
              Need an invoice for your employer? Open{' '}
              <Link to="/join">Join</Link>
              {' '}and use the invoice link after you pick a tier.
            </p>
            <p>
              <Link to="/join" className="sampa-b-btn">Continue to Join</Link>
            </p>
          </div>
        </main>

        <footer className="sampa-b-foot">
          <p>{ORG.legalName} · {ORG.nonprofitLine}</p>
          <p>
            <Link to="/privacy">Privacy</Link>
            {' · '}
            <Link to="/terms">Terms</Link>
          </p>
        </footer>
      </div>
    </PreviewShell>
  );
}
