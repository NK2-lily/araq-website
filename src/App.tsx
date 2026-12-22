import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, MapPin, BriefcaseBusiness, Store,
  UsersRound, ShieldCheck, Menu, X, Compass, Sparkles, Globe2
} from "lucide-react";

const features = [
  {
    icon: Compass,
    number: "01",
    title: "Discover opportunities",
    text: "Explore campaigns, events, research activities, programmes and other opportunities in one place."
  },
  {
    icon: Store,
    number: "02",
    title: "Find businesses and services",
    text: "Discover products, local businesses and service providers, and help people find what they need."
  },
  {
    icon: MapPin,
    number: "03",
    title: "Explore with maps",
    text: "Find nearby places and services through location-based discovery and navigation features."
  },
  {
    icon: UsersRound,
    number: "04",
    title: "Connect and communicate",
    text: "Bring individuals, organisations and businesses into a more connected digital community."
  },
  {
    icon: BriefcaseBusiness,
    number: "05",
    title: "Support digital commerce",
    text: "Create room for eligible marketplace activity and transactions as the platform develops."
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "Build with trust in mind",
    text: "ARAQ is being designed with safety, transparency and responsible participation as important principles."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="status-dot" />
        ARAQ is currently in development
        <a href="#about">Learn about our vision <ArrowUpRight size={14} /></a>
      </div>

      <header className="header">
        <a className="brand" href="#home" aria-label="ARAQ home" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span className="brand-name">ARAQ<span>.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#ecosystem" onClick={closeMenu}>Our ecosystem</a>
          <a href="#principles" onClick={closeMenu}>Our approach</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span /> THE ALL-ROUND DIGITAL ECOSYSTEM</div>
            <h1>One platform.<br /><span>Endless possibilities.</span></h1>
            <p className="hero-lead">
              ARAQ is being built to bring people, businesses, services and opportunities closer together — all within one connected digital ecosystem.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#ecosystem">Explore the vision <ArrowRight size={17} /></a>
              <a className="text-link" href="#about">Discover ARAQ <ArrowUpRight size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> Thoughtfully building what comes next.</div>
          </div>

          <div className="hero-art" aria-label="Abstract ARAQ ecosystem illustration">
            <div className="art-glow" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="core">
              <div className="core-symbol">A</div>
              <strong>ARAQ</strong>
              <small>CONNECTED POSSIBILITIES</small>
            </div>
            <div className="orbit-chip chip-top"><Compass size={18} /><span>Discover</span></div>
            <div className="orbit-chip chip-right"><Store size={18} /><span>Business</span></div>
            <div className="orbit-chip chip-bottom"><MapPin size={18} /><span>Explore</span></div>
            <div className="orbit-chip chip-left"><UsersRound size={18} /><span>Connect</span></div>
            <div className="spark spark-a">✳</div>
            <div className="spark spark-b">✦</div>
          </div>
        </section>

        <section className="trust-strip">
          <div><Globe2 size={18} /><span>One connected ecosystem</span></div>
          <div><Sparkles size={18} /><span>Built around useful experiences</span></div>
          <div><ShieldCheck size={18} /><span>Designed with responsibility in mind</span></div>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label">01 / ABOUT ARAQ</div>
          <div className="intro-content">
            <h2>More connected.<br /><span>More possibilities.</span></h2>
            <div>
              <p>Finding opportunities, discovering a business, locating a service or connecting with the right people can happen across many different platforms.</p>
              <p>ARAQ is being developed with a broader vision: to make these everyday digital experiences easier to discover and access through one ecosystem.</p>
            </div>
          </div>
        </section>

        <section className="ecosystem section-wrap" id="ecosystem">
          <div className="section-heading">
            <div>
              <div className="section-label">02 / THE ECOSYSTEM</div>
              <h2>Many needs.<br /><span>One connected place.</span></h2>
            </div>
            <p>ARAQ is planned to support different kinds of discovery, connection and participation as development progresses.</p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-top"><span>{feature.number}</span><Icon size={22} strokeWidth={1.7} /></div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <span className="card-accent" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="principles" id="principles">
          <div className="principles-inner section-wrap">
            <div className="section-label light-label">03 / OUR APPROACH</div>
            <div className="principles-content">
              <div>
                <span className="principle-kicker">OUR GUIDING PRINCIPLE</span>
                <h2>Build value first.<br /><em>Monetise responsibly.</em></h2>
              </div>
              <div className="principle-text">
                <p>We believe essential digital experiences should be accessible. ARAQ's direction is to keep core features free, while exploring optional paid services that create clear value for the people and organisations who choose to use them.</p>
                <div className="principle-pill"><ShieldCheck size={17} /> Useful first. Sustainable over time.</div>
              </div>
            </div>
          </div>
        </section>

        <section className="roadmap section-wrap">
          <div className="section-label">04 / WHERE WE ARE</div>
          <div className="roadmap-box">
            <div className="roadmap-icon"><Sparkles size={25} /></div>
            <div className="roadmap-copy">
              <span className="roadmap-status"><i /> CURRENTLY IN DEVELOPMENT</span>
              <h2>We're building<br />the bigger picture.</h2>
              <p>ARAQ is under active development. We're working on the foundations of the ecosystem, including its platform experience and supporting technology. Features described on this website represent the product vision and may not yet be available.</p>
            </div>
            <div className="roadmap-side">
              <div className="progress-track"><span /></div>
              <small>BUILDING THE FOUNDATIONS</small>
              <strong>Coming together, step by step.</strong>
            </div>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div>
            <div className="section-label">05 / STAY CONNECTED</div>
            <h2>Something bigger<br /><span>is taking shape.</span></h2>
            <p>ARAQ is on its way. Follow our progress as we work towards bringing the ecosystem to life.</p>
          </div>
          <div className="contact-card">
            <span className="contact-icon"><ArrowUpRight size={21} /></span>
            <h3>Interested in ARAQ?</h3>
            <p>Business, organisation or collaboration enquiries can be directed to our team when our official contact channel is available.</p>
            <span className="contact-soon">OFFICIAL CONTACT DETAILS COMING SOON</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">A</span>
            <span className="brand-name">ARAQ<span>.</span></span>
          </a>
          <p>One Platform. Endless Possibilities.</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ARAQ Digital Ecosystem. All rights reserved.</span>
          <span>Currently in development</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
