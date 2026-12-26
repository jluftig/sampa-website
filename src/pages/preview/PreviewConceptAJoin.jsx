import React from 'react';
import { Link } from 'react-router-dom';
import PreviewShell from '../../components/preview/PreviewShell';
import { MEMBERSHIP_TIERS, durationsForTier, durationLabel } from '../../lib/membership';
import {
  MEMBER_BENEFITS,
  MEMBERSHIP_INTRO,
  MULTIYEAR_NOTE,
  NAV_LINKS,
  ORG,
  PATRON_NOTE,
} from '../../preview/facts';

export default function PreviewConceptAJoin() {
  return (
    <PreviewShell title="Join SAMPA · Concept A">
      <div className="sampa-a">
        <header className="sampa-a-mast">
          <div className="sampa-a-wrap">
            <div className="sampa-a-mast-top">
              <div>
                <Link to="/preview/concept-a" className="sampa-a-wordmark">SAMPA</Link>
                <p>{ORG.fullName}</p>
                <p>{ORG.nonprofitLine}</p>
              </div>
              <Link to="/join" className="sampa-a-btn">Open Join</Link>
            </div>
            <nav className="sampa-a-nav" aria-label="Concept A">
              <Link to="/preview/concept-a">Home</Link>
              {NAV_LINKS.map((item) => (
                <Link key={item.href} to={item.href}>{item.label}</Link>
              ))}
            </nav>
          </div>
        </header>

        <main>
          <section className="sampa-a-hero">
            <div className="sampa-a-wrap">
              <h1>Join SAMPA</h1>
              <p className="lede">{MEMBERSHIP_INTRO}</p>
              <Link to="/join" className="sampa-a-btn">Start membership</Link>
            </div>
          </section>

          <section className="sampa-a-section">
            <div className="sampa-a-wrap sampa-a-split">
              <div>
                <p className="sampa-a-kicker">What membership includes</p>
                <h2>Benefits that are live now</h2>
              </div>
              <ul className="sampa-a-checks">
                {MEMBER_BENEFITS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sampa-a-section">
            <div className="sampa-a-wrap">
              <p className="sampa-a-kicker">Dues</p>
              <h2>Choose the level that fits your path</h2>
              <p>{MULTIYEAR_NOTE}</p>
              <p>{PATRON_NOTE}</p>
              <table className="sampa-a-table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Eligibility</th>
                    <th>Terms</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {MEMBERSHIP_TIERS.map((tier) => (
                    <tr key={tier.key}>
                      <td>
                        <strong>{tier.name}</strong>
                        {tier.lede ? <div>{tier.lede}</div> : null}
                        {tier.secondaryLabel ? <div>{tier.secondaryLabel}</div> : null}
                      </td>
                      <td>{tier.desc}</td>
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
                      </td>
                      <td>
                        <Link to={`/join?tier=${tier.key}`}>Join as {tier.name}</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Need an invoice for your employer? Start on{' '}
                <Link to="/join">Join</Link>
                {' '}and use the invoice link after you pick a tier.
              </p>
              <p>
                <Link to="/join" className="sampa-a-btn">Continue to Join</Link>
              </p>
            </div>
          </section>
        </main>

        <footer className="sampa-a-foot">
          <div className="sampa-a-wrap">
            <p>{ORG.legalName} · {ORG.nonprofitLine}</p>
            <p>
              <Link to="/privacy">Privacy</Link>
              {' · '}
              <Link to="/terms">Terms</Link>
            </p>
          </div>
        </footer>
      </div>
    </PreviewShell>
  );
}
