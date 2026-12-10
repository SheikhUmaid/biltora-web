import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../Logo.jsx';
import StoreBadges from '../StoreBadges.jsx';
import BuiltBy from '../BuiltBy.jsx';
import { APPS, CONTACT_EMAIL } from '../links.js';
import '../landing.css';

const NAV = [
  ['#features', 'Features'],
  ['#how', 'How it works'],
  ['#apps', 'Apps'],
  ['#pricing', 'Pricing'],
  ['#faq', 'FAQ'],
];

const FEATURES = [
  ['camera', 'Daily site updates', 'Photos, work done, materials, headcount and a voice note: today\'s progress posted from site in under a minute.'],
  ['chart', 'Progress at a glance', 'Overall progress, status and a timeline of every update, so nobody has to ask "how far along are we?"'],
  ['chat', 'Requests & replies', 'Clients raise questions or change requests on any update. You reply, and everything stays on the record.'],
  ['key', 'Invite with a code', 'Every project gets a 6-character code. Clients join in seconds, and only they see their build.'],
  ['users', 'Site manager logins', 'Give site managers a phone number and 4-digit PIN. They post updates for the sites you assign.'],
  ['star', 'Portfolio & reviews', 'Finished projects become a portfolio with highlight photos and ratings from your clients.'],
];

const STEPS = [
  ['Create your project', 'Add the site name, location, dates and a cover photo in the Biltora On-site app.'],
  ['Invite your client', 'Share the 6-character invite code. Your client joins from the Biltora Insight app.'],
  ['Post, follow, reply', 'Post updates from site every day. Your client follows along and replies in one tap.'],
];

const icons = {
  camera: 'M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm8 3.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  chart: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
  chat: 'M4 5h16v11H8l-4 4V5z',
  key: 'M15 3a6 6 0 0 0-5.7 7.9L3 17.2V21h3.8v-2.5h2.5V16h2.5l1.3-1.3A6 6 0 1 0 15 3zm1.5 3.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 10a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M19 14.5a7 7 0 0 1 3 6.5',
  star: 'm12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',
};
const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={icons[name]} />
  </svg>
);

const FAQ = [
  ['Which app do I need?', 'Engineers, contractors, builders and site managers use Biltora On-site to run projects and post updates. Home owners use Biltora Insight to follow their build.'],
  ['Is Biltora Insight free for home owners?', 'Yes. Home owners never pay. They download Biltora Insight, sign up and join their project with the invite code.'],
  ['How do site managers log in?', 'In Biltora On-site the engineer adds the site manager with a phone number and 4-digit PIN. The manager taps "Login as Manager" and posts updates for their sites.'],
  ['What does the free plan include?', 'One project with every feature: updates, photos, voice notes, client requests, invite codes and site manager logins.'],
  ['How do I get unlimited projects?', 'Log in on this website with your Biltora On-site account and buy the Unlimited plan: ₹999 for 30 days, paid securely through Razorpay (UPI, cards, net banking). There is no auto-debit; renew whenever you like and extra days are added on.'],
  ['What happens when my plan ends?', 'Nothing is deleted. One project, your most recent ongoing one, stays fully editable. The others become read-only: you and your clients can still open every update, photo and request, but nothing new can be added until you renew. The app reminds you 3 days before the plan ends.'],
];

export default function Landing({ user }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const accountLink = user ? (
    <Link to="/account" className="btn btn-dark btn-sm">
      My account
    </Link>
  ) : (
    <Link to="/login" className="btn btn-dark btn-sm">
      Log in
    </Link>
  );

  return (
    <div className="landing">
      <header className={`site-header${scrolled ? ' scrolled' : ''}${menuOpen ? ' open' : ''}`}>
        <div className="wrap header-row">
          <Logo />
          <nav className="nav" aria-label="Main">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <a href="#download" className="btn btn-ghost btn-sm hide-sm">
              Get the app
            </a>
            {accountLink}
            <button className="menu-btn" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow-pill">
                <span className="dot" /> Construction progress, made visible
              </p>
              <h1>
                Every day on site, <em>in your client's pocket.</em>
              </h1>
              <p className="lead">
                Biltora connects engineers, site managers and home owners. Post today's progress from site in under a minute, and your
                clients follow the build and reply in one tap.
              </p>
              <div id="download" className="hero-download">
                <div className="dl-group">
                  <p className="dl-label">For engineers &amp; site teams · <b>Biltora On-site</b></p>
                  <StoreBadges app={APPS.onsite} />
                </div>
                <div className="dl-group">
                  <p className="dl-label">For home owners · <b>Biltora Insight</b></p>
                  <StoreBadges app={APPS.insight} />
                </div>
              </div>
            </div>

            <div className="hero-visual">
              <img src="/img/hero-frame.jpg" alt="A two-storey house under construction with scaffolding" width="1200" height="814" />
              <div className="float-card update-card">
                <div className="uc-head">
                  <span className="uc-avatar">RK</span>
                  <div>
                    <b>Slab casting · 1st floor</b>
                    <small>Today, 5:42 pm · 14 on site</small>
                  </div>
                </div>
                <div className="uc-photos">
                  <img src="/img/site-column.jpg" alt="" />
                  <img src="/img/hero-frame.jpg" alt="" />
                  <span>+4</span>
                </div>
              </div>
              <div className="float-card progress-card">
                <small>Overall progress</small>
                <b>62%</b>
                <span className="bar">
                  <i style={{ width: '62%' }} />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Audience strip ---------- */}
        <section className="strip" aria-label="Who it's for">
          <div className="wrap strip-row">
            <span>Built for</span>
            {['Civil engineers', 'Contractors', 'Builders', 'Site managers', 'Home owners'].map((r) => (
              <b key={r}>{r}</b>
            ))}
          </div>
        </section>

        {/* ---------- Features ---------- */}
        <section id="features" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Features</p>
              <h2>Everything a build needs, nothing it doesn't.</h2>
              <p className="sub">Designed for busy sites: quick to post, easy to follow, and simple enough for everyone on the project.</p>
            </div>
            <div className="feature-grid">
              {FEATURES.map(([icon, title, text]) => (
                <article key={title} className="feature">
                  <span className="feature-icon">
                    <Icon name={icon} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section id="how" className="section how">
          <div className="wrap how-grid">
            <div className="how-image">
              <img src="/img/site-column.jpg" alt="Column shuttering with rebar on a construction site" loading="lazy" width="1200" height="814" />
            </div>
            <div>
              <p className="eyebrow">How it works</p>
              <h2>Up and running in three steps.</h2>
              <ol className="steps">
                {STEPS.map(([title, text], i) => (
                  <li key={title}>
                    <span className="step-num">{i + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ---------- Apps ---------- */}
        <section id="apps" className="section">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Two apps, one project</p>
              <h2>The right app for everyone on the build.</h2>
            </div>
            <div className="apps-grid">
              <article className="app-card dark">
                <img className="app-icon" src="/favicon.svg" alt="" width="56" height="56" />
                <h3>
                  Biltora <span>On-site</span>
                </h3>
                <p className="app-for">For engineers, contractors, builders and site managers</p>
                <ul className="checks">
                  <li>Create projects and invite clients</li>
                  <li>Post daily updates with photos and voice notes</li>
                  <li>Answer client requests in one place</li>
                  <li>Add site managers with phone + PIN logins</li>
                  <li>Showcase finished work in your portfolio</li>
                </ul>
                <StoreBadges app={APPS.onsite} light />
                {APPS.onsite.apk && (
                  <a className="apk-link" href={APPS.onsite.apk} download="Biltora-On-site.apk">
                    Or download the Android APK
                  </a>
                )}
              </article>
              <article className="app-card">
                <img className="app-icon" src="/favicon.svg" alt="" width="56" height="56" />
                <h3>
                  Biltora <span>Insight</span>
                </h3>
                <p className="app-for">For home owners following their build</p>
                <ul className="checks">
                  <li>See what happened on site today, every day</li>
                  <li>Photos, progress and a full timeline</li>
                  <li>Ask questions and raise requests on any update</li>
                  <li>Join with your contractor's invite code</li>
                  <li>Always free for home owners</li>
                </ul>
                <StoreBadges app={APPS.insight} />
                {APPS.insight.apk && (
                  <a className="apk-link" href={APPS.insight.apk} download="Biltora-Insight.apk">
                    Or download the Android APK
                  </a>
                )}
              </article>
            </div>
          </div>
        </section>

        {/* ---------- Pricing ---------- */}
        <section id="pricing" className="section pricing">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Pricing</p>
              <h2>Start free. Upgrade when you grow.</h2>
              <p className="sub">Plans are for engineers and contractors. Home owners always use Biltora Insight for free.</p>
            </div>
            <div className="price-grid">
              <article className="price-card">
                <p className="plan-name">Free</p>
                <p className="plan-price">
                  ₹0 <span>forever</span>
                </p>
                <ul className="checks">
                  <li>1 project</li>
                  <li>Unlimited updates &amp; photos</li>
                  <li>Unlimited clients per project</li>
                  <li>Site manager logins</li>
                </ul>
                <a href="#download" className="btn btn-outline">
                  Download the app
                </a>
              </article>
              <article className="price-card featured">
                <p className="plan-name">
                  Unlimited <span className="tag">For growing firms</span>
                </p>
                <p className="plan-price">
                  ₹999 <span>/ month</span>
                </p>
                <ul className="checks">
                  <li>
                    <b>Unlimited projects</b>
                  </li>
                  <li>Everything in Free</li>
                  <li>Pay by UPI, card or net banking</li>
                  <li>No auto-debit. Renew when you want</li>
                </ul>
                <Link to={user ? '/account' : '/login'} className="btn btn-primary">
                  {user ? 'Manage your plan' : 'Log in to upgrade'}
                </Link>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section id="faq" className="section faq">
          <div className="wrap faq-wrap">
            <div className="section-head left">
              <p className="eyebrow">FAQ</p>
              <h2>Questions, answered.</h2>
              {CONTACT_EMAIL && (
                <p className="sub">
                  Something else? Write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </p>
              )}
            </div>
            <div className="faq-list">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Closing CTA ---------- */}
        <section className="cta">
          <div className="wrap">
            <div className="cta-card" style={{ backgroundImage: 'url(/img/villa.jpg)' }}>
              <div className="cta-inner">
                <h2>From the first column to the final handover.</h2>
                <p>Keep every client in the loop on every site, every day.</p>
                <StoreBadges app={APPS.onsite} light />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <Logo />
            <p className="muted small footer-tag">Daily construction progress, from site to home owner.</p>
          </div>
          <div>
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
          </div>
          <div>
            <h4>Apps</h4>
            <a href="#apps">Biltora On-site</a>
            <a href="#apps">Biltora Insight</a>
          </div>
          <div>
            <h4>Account</h4>
            <Link to={user ? '/account' : '/login'}>{user ? 'My account' : 'Engineer login'}</Link>
            <Link to="/account">Upgrade plan</Link>
            {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>}
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} Biltora. All rights reserved.</span>
          <BuiltBy />
          <span>Google Play is a trademark of Google LLC. App Store is a trademark of Apple Inc.</span>
        </div>
      </footer>
    </div>
  );
}
