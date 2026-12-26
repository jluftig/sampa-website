import React from 'react';
import { Link } from 'react-router-dom';
import PreviewShell from '../../components/preview/PreviewShell';
import DonateLink from '../../components/DonateLink';
import { MEMBERSHIP_TIERS } from '../../lib/membership';
import {
  ABOUT,
  BUILDING_PROGRAMS,
  DOORS,
  DONATE_BLURB,
  HERO,
  LIVE_PROGRAMS,
  MEMBERSHIP_INTRO,
  MISSION,
  MULTIYEAR_NOTE,
  NAV_LINKS,
  ORG,
  STAT_SOURCES,
  STATS,
} from '../../preview/facts';

function Masthead() {
  return (
    <header className="sampa-a-mast">
      <div className="sampa-a-wrap">
        <div className="sampa-a-mast-top">
          <div>
            <Link to="/preview/concept-a" className="sampa-a-wordmark">SAMPA</Link>
            <p>{ORG.fullName}</p>
            <p>{ORG.nonprofitLine}</p>
          </div>
          <Link to="/preview/concept-a/join" className="sampa-a-btn">Join</Link>
        </div>
        <nav className="sampa-a-nav" aria-label="Concept A">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} to={item.href}>{item.label}</Link>
          ))}
          <Link to="/about#leadership">Leadership</Link>
          <DonateLink>Donate</DonateLink>
        </nav>
      </div>
    </header>
  );
}

export default function PreviewConceptAHome() {
  return (
    <PreviewShell title="SAMPA · Concept A">
      <div className="sampa-a">
        <Masthead />
        <section className="sampa-a-hero">
          <div className="sampa-a-wrap">
            <h1>{HERO.headline}</h1>
            <p className="lede">{HERO.sub}</p>
            <div className="sampa-a-actions">
              <Link to="/join" className="sampa-a-btn">Join SAMPA</Link>
              <DonateLink className="sampa-a-btn-ghost">Donate</DonateLink>
            </div>
          </div>
        </section>

        <section className="sampa-a-section">
          <div className="sampa-a-wrap sampa-a-split">
            <div>
              <p className="sampa-a-kicker">Mission</p>
              <h2>{MISSION.heading}</h2>
            </div>
            <div>
              <p>{MISSION.body}</p>
              <p>{MISSION.programsNow}</p>
              <p>{ABOUT.who}</p>
              <p>
                <Link to="/about#leadership">Meet the people who lead SAMPA</Link>
              </p>
            </div>
          </div>
        </section>

        <section className="sampa-a-section">
          <div className="sampa-a-wrap">
            <p className="sampa-a-kicker">Why it matters</p>
            <h2>{DOORS.heading}</h2>
            <div className="sampa-a-split">
              <p>{DOORS.lead}</p>
              <ul className="sampa-a-settings">
                {DOORS.settings.map((setting) => (
                  <li key={setting}>{setting}</li>
                ))}
              </ul>
            </div>
            <div className="sampa-a-stats">
              {STATS.map((stat) => (
                <div key={stat.value}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            <p>{DOORS.close}</p>
            <p className="sampa-a-source">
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

        <section className="sampa-a-section">
          <div className="sampa-a-wrap">
            <p className="sampa-a-kicker">What we do</p>
            <h2>Live programs, then the work still ahead</h2>
            <div className="sampa-a-work">
              {LIVE_PROGRAMS.map((program) => (
                <article key={program.title}>
                  <h3>{program.title}</h3>
                  <div>
                    <p>{program.desc}</p>
                    <Link to={program.href}>{program.cta}</Link>
                  </div>
                </article>
              ))}
              {BUILDING_PROGRAMS.map((program) => (
                <article key={program.title}>
                  <h3>{program.title}</h3>
                  <div>
                    <p className="sampa-a-status">{program.status}</p>
                    <p>{program.desc}</p>
                    {program.href ? <Link to={program.href}>{program.cta}</Link> : null}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sampa-a-section">
          <div className="sampa-a-wrap">
            <p className="sampa-a-kicker">Membership</p>
            <h2>Join SAMPA</h2>
            <p>{MEMBERSHIP_INTRO}</p>
            <p>{MULTIYEAR_NOTE}</p>
            <table className="sampa-a-table">
              <thead>
                <tr>
                  <th>Level</th>
                  <th>Who it is for</th>
                  <th>Annual dues</th>
                </tr>
              </thead>
              <tbody>
                {MEMBERSHIP_TIERS.map((tier) => (
                  <tr key={tier.key}>
                    <td>
                      <strong>{tier.name}</strong>
                      {tier.lede ? <div>{tier.lede}</div> : null}
                    </td>
                    <td>{tier.desc}</td>
                    <td>
                      ${tier.prices[1]}
                      {' '}
                      <Link to={`/join?tier=${tier.key}`}>Join</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link to="/join" className="sampa-a-btn">Continue to Join</Link>
          </div>
        </section>

        <section className="sampa-a-section">
          <div className="sampa-a-wrap">
            <h2>Support the work</h2>
            <p>{DONATE_BLURB}</p>
            <DonateLink className="sampa-a-btn">Donate</DonateLink>
          </div>
        </section>

        <footer className="sampa-a-foot">
          <div className="sampa-a-wrap">
            <p>{ORG.legalName} · {ORG.nonprofitLine}</p>
            <p>
              Official website{' '}
              <a href={ORG.officialSite}>{ORG.officialSite.replace('https://', '')}</a>
            </p>
            <p>
              <Link to="/privacy">Privacy</Link>
              {' · '}
              <Link to="/terms">Terms</Link>
              {' · '}
              <Link to="/about">About</Link>
            </p>
          </div>
        </footer>
      </div>
    </PreviewShell>
  );
}
