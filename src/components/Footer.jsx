import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, Facebook } from 'lucide-react';
import DonateLink from './DonateLink';
import NewsletterSignup from './NewsletterSignup';
import { EMERGING_PRACTICE_NAME } from '../lib/emergingPractice';
import { signupPreset } from '../lib/subscriptionChoices';
import MemberLoginLink from './MemberLoginLink';

export default function Footer() {
  const { pathname } = useLocation();
  const showSignup = pathname !== '/newsletter-confirmed' && pathname !== '/subscriptions';

  return (
    <>
      {showSignup && <NewsletterSignup variant="banner" preset={signupPreset(pathname)} />}

      <footer className="bg-text text-white py-16 px-4 border-t border-text/10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">

          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-xl">
                <img src="/SAMPA_no_bg.svg" alt="SAMPA Logo" className="h-8 object-contain" />
              </div>
            </div>
            <p className="text-white/60 max-w-sm text-sm">
              The national society for PAs in addiction medicine — working toward
              better addiction care for the people and communities who need it.
            </p>
            <p className="text-white/50 max-w-sm text-xs font-data tracking-wide">
              501(c)(3) nonprofit · EIN 42-2288772
            </p>
            <p className="text-white/40 max-w-sm text-xs leading-relaxed">
              Official website{' '}
              <a
                href="https://www.addictionpas.org"
                className="text-white/60 hover:text-white underline underline-offset-2"
              >
                www.addictionpas.org
              </a>
              {' '}· @addictionpas.org email
            </p>
            <p className="text-white/40 max-w-sm text-xs leading-relaxed">
              30 N Gould St Ste N, Sheridan, WY 82801
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/societyofaddictionmedicinepas/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SAMPA on Instagram"
                className="p-2 -m-2 text-white/60 hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61587232361195"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="SAMPA on Facebook"
                className="p-2 -m-2 text-white/60 hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-wrap justify-center md:justify-end items-center gap-x-8 gap-y-3 text-sm font-medium text-white/60">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/news" className="hover:text-white transition-colors">News</Link>
            <Link to="/news/topic" className="hover:text-white transition-colors">{EMERGING_PRACTICE_NAME}</Link>
            <Link to="/subscriptions" className="hover:text-white transition-colors">Manage subscriptions</Link>
            <Link to="/policy" className="hover:text-white transition-colors">Policy</Link>
            <Link to="/resources" className="hover:text-white transition-colors">Resources</Link>
            <Link to="/caq" className="hover:text-white transition-colors">CAQ</Link>
            <a href="/#programs" className="hover:text-white transition-colors">Programs</a>
            <Link to="/join" className="hover:text-white transition-colors">Membership</Link>
            <a href="https://sampastore.printful.me" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Store</a>
            <DonateLink className="hover:text-white transition-colors">Donate</DonateLink>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
            <a href="https://forms.gle/YqYYRVE9z2nCYdNz5" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Contact Us</a>
            <MemberLoginLink
              className="px-4 py-2 rounded-full border border-white/40 text-white font-semibold hover:bg-white hover:text-text transition-colors"
            />
          </div>

        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/10 text-center text-xs text-white/40">
          <p className="font-data tracking-wide uppercase mb-2">
            Legal & Tax Status
          </p>
          <p>
            SAMPA, Inc. is a 501(c)(3) nonprofit organization. EIN: 42-2288772.
            SAMPA, Inc. operates{' '}
            <a
              href="https://www.addictionpas.org"
              className="text-white/60 hover:text-white/80 underline underline-offset-2"
            >
              https://www.addictionpas.org
            </a>{' '}
            as its official website and @addictionpas.org email domain. The
            shorter domain sampa.org was unavailable, so addictionpas.org is
            used; the legal name has not changed.
          </p>
          <p className="mt-2">
            Registered agent: 30 N Gould St Ste N, Sheridan, WY 82801
            (Northwest Registered Agent Service Inc). Mailing address: PO Box 8,
            Point Reyes Station, CA 94956.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} SAMPA, Inc. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
