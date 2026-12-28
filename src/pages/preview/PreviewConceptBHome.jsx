import React from 'react';
import { Link } from 'react-router-dom';
import PreviewShell from '../../components/preview/PreviewShell';
import DonateLink from '../../components/DonateLink';
import { MEMBERSHIP_TIERS } from '../../lib/membership';
import {
  DOORS,
  HERO,
  JOIN_STEPS,
  LIVE_PROGRAMS,
  MEMBERSHIP_INTRO,
  MISSION,
  NAV_LINKS,
  ORG,
  STAT_SOURCES,
  STATS,
} from '../../preview/facts';

export default function PreviewConceptBHome() {
  return (
    <PreviewShell title="SAMPA · Concept B">
      <div className="sampa-b">
        <header className="sampa-b-bar">
          <Link to="/preview/concept-b" className="sampa-b-wordmark">SAMPA</Link>
          <nav aria-label="Concept B">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} to={item.href}>{item.label}</Link>
            ))}
            <Link to="/preview/concept-b/join">Join</Link>
          </nav>
        </header>

        <section className="sampa-b-section sampa-b-hero sampa-b-light">
          <div className="sampa-b-inner">
            <h1>{HERO.headline}</h1>
            <p>{HERO.sub}</p>
            <p>{ORG.nonprofitLine}</p>
            <Link to="/join" className="sampa-b-btn">Join SAMPA</Link>
            <DonateLink className="sampa-b-textlink">Donate</DonateLink>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-dark">
          <div className="sampa-b-inner">
            <p className="sampa-b-stat">{STATS[0].value}</p>
            <h2>{STATS[0].label}</h2>
            <p className="sampa-b-source">
              Source:{' '}
              <a href={STAT_SOURCES.nsduhHref} target="_blank" rel="noopener noreferrer">
                {STAT_SOURCES.nsduhLabel}
              </a>
            </p>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-stone">
          <div className="sampa-b-inner">
            <p className="sampa-b-stat">{STATS[1].value}</p>
            <h2>{STATS[1].label}</h2>
            <p>Most people who need treatment still do not receive it. PAs already stand in the rooms where those patients arrive.</p>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-light">
          <div className="sampa-b-inner">
            <p className="sampa-b-stat">{STATS[2].value}</p>
            <h2>{STATS[2].label}</h2>
            <p>{DOORS.close}</p>
            <p className="sampa-b-source">
              Sources:{' '}
              <a href={STAT_SOURCES.nsduhHref} target="_blank" rel="noopener noreferrer">
                {STAT_SOURCES.nsduhLabel}
              </a>
              {' · '}
              <a href={STAT_SOURCES.cdcHref} target="_blank" rel="noopener noreferrer">
                {STAT_SOURCES.cdcLabel}
              </a>
            </p>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-dark">
          <div className="sampa-b-inner">
            <h2>{DOORS.heading}</h2>
            <p>{DOORS.lead}</p>
            <ul className="sampa-b-settings">
              {DOORS.settings.map((setting) => (
                <li key={setting}>{setting}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-stone">
          <div className="sampa-b-inner">
            <h2>{MISSION.heading}</h2>
            <p>{MISSION.body}</p>
            <p>{MISSION.programsNow}</p>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-light">
          <div className="sampa-b-inner">
            <h2>What is live now</h2>
            <ul className="sampa-b-settings">
              {LIVE_PROGRAMS.map((program) => (
                <li key={program.title}>
                  <Link to={program.href}>{program.title}</Link>
                  {'. '}
                  {program.desc}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="sampa-b-section sampa-b-dark">
          <div className="sampa-b-inner">
            <h2>A clear path to membership</h2>
            <p>{MEMBERSHIP_INTRO}</p>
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
          </div>
        </section>

        <section className="sampa-b-section sampa-b-stone">
          <div className="sampa-b-inner">
            <h2>Annual dues</h2>
            <table className="sampa-b-tiers">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Annual</th>
                </tr>
              </thead>
              <tbody>
                {MEMBERSHIP_TIERS.map((tier) => (
                  <tr key={tier.key}>
                    <td>
                      <strong>{tier.name}</strong>
                      <div>{tier.desc}</div>
                    </td>
                    <td>
                      ${tier.prices[1]}
                      {' '}
                      <Link to={`/join?tier=${tier.key}`}>Join</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              <Link to="/join" className="sampa-b-btn">Continue to Join</Link>
            </p>
          </div>
        </section>

        <footer className="sampa-b-foot">
          <p>{ORG.legalName} · {ORG.nonprofitLine}</p>
          <p>
            <Link to="/privacy">Privacy</Link>
            {' · '}
            <Link to="/terms">Terms</Link>
            {' · '}
            <Link to="/about">About</Link>
          </p>
        </footer>
      </div>
    </PreviewShell>
  );
}
