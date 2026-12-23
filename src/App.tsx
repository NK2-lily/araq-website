import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight, ArrowUpRight, MapPin, BriefcaseBusiness, Store,
  UsersRound, ShieldCheck, Menu, X, Compass, Sparkles, Globe2,
  Search, ClipboardList, ShoppingBag, CalendarDays, LockKeyhole,
  Mail, UserRound
} from "lucide-react";
import { supabase } from "./lib/supabase";

const features = [
  {
    icon: BriefcaseBusiness,
    number: "01",
    title: "Paid gigs and jobs",
    text: "Discover freelance opportunities, part-time jobs, remote work, paid assignments and flexible ways to earn."
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "Tasks and digital assignments",
    text: "Find small tasks, online assignments, business activities and other opportunities to put your skills to use."
  },
  {
    icon: Search,
    number: "03",
    title: "Surveys and research",
    text: "Participate in surveys, academic research, data collection, interviews and paid research activities."
  },
  {
    icon: ShoppingBag,
    number: "04",
    title: "Campaigns and product testing",
    text: "Discover sponsored campaigns, product testing, customer feedback activities and brand promotions."
  },
  {
    icon: CalendarDays,
    number: "05",
    title: "Events and programmes",
    text: "Explore workshops, training programmes, conferences, community activities and volunteering opportunities."
  },
  {
    icon: Store,
    number: "06",
    title: "Businesses and marketplace",
    text: "Discover businesses, products and services. Promote your business and connect with potential customers."
  },
  {
    icon: MapPin,
    number: "07",
    title: "Maps and location discovery",
    text: "Find nearby businesses, services and useful places, explore locations and get directions."
  },
  {
    icon: UsersRound,
    number: "08",
    title: "Community and connections",
    text: "Connect with individuals, businesses, organisations and service providers through a shared digital community."
  },
  {
    icon: ShieldCheck,
    number: "09",
    title: "ARAQ SecurePay",
    text: "A planned trust and safety system featuring secure payments for eligible gigs, verification, ratings and dispute resolution."
  },
  {
    icon: Sparkles,
    number: "10",
    title: "ARAQ AI",
    text: "An intelligent assistant designed to help users discover opportunities, navigate the ecosystem and find useful information."
  }
];

type AuthMode = "signup" | "login" | "reset";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [session, setSession] = useState<any>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const openAuth = (mode: AuthMode) => {
    setAuthMode(mode);
    setMessage("");
    setError("");
    setPassword("");
    setConfirmPassword("");
    closeMenu();
  };

  const handleAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (authMode === "signup") {
        if (!fullName.trim()) {
          throw new Error("Please enter your full name.");
        }

        if (password.length < 8) {
          throw new Error("Your password must contain at least 8 characters.");
        }

        if (password !== confirmPassword) {
          throw new Error("Your passwords do not match.");
        }

        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim()
            }
          }
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Your ARAQ account has been created successfully!");
        } else {
          setMessage(
            "Account created! Please check your email to verify your account before logging in."
          );
        }

        setPassword("");
        setConfirmPassword("");
      }

      else if (authMode === "login") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        });

        if (error) throw error;

        setMessage("Welcome back to ARAQ!");
        setPassword("");
        setAuthMode(null);
      }

      else if (authMode === "reset") {
        const { error } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: window.location.origin
          }
        );

        if (error) throw error;

        setMessage("Password recovery instructions have been sent to your email.");
      }

    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError(error.message);
      return;
    }

    setAuthMode(null);
    setMessage("You have successfully logged out.");
  };

  return (
    <div className="site-shell">

      <style>{`
        .auth-trigger {
          border: 1px solid #cfe4e0;
          background: transparent;
          color: #073b46;
          border-radius: 7px;
          padding: 11px 16px;
          font-weight: 700;
          cursor: pointer;
        }
        .auth-trigger:hover {
          background: #edf8f5;
        }
        .auth-overlay {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(4, 35, 42, .72);
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 18px;
          overflow-y: auto;
        }
        .auth-card {
          background: white;
          width: 100%;
          max-width: 440px;
          padding: 34px;
          border-radius: 15px;
          position: relative;
          box-shadow: 0 25px 80px #0003;
        }
        .auth-close {
          position: absolute;
          right: 17px;
          top: 17px;
          background: #f0f6f4;
          border: 0;
          border-radius: 50%;
          width: 34px;
          height: 34px;
          cursor: pointer;
          color: #073b46;
        }
        .auth-logo {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 12px 12px 12px 4px;
          background: linear-gradient(145deg, #079b91, #1767a2);
          color: white;
          font: 800 25px Manrope;
          margin-bottom: 22px;
        }
        .auth-card h2 {
          color: #073b46;
          font: 800 29px Manrope;
          margin: 0 0 9px;
        }
        .auth-description {
          color: #718488;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 25px;
        }
        .auth-field {
          margin-bottom: 17px;
        }
        .auth-field label {
          display: block;
          color: #365a60;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .auth-field input {
          width: 100%;
          padding: 13px 14px;
          border: 1px solid #dce9e6;
          border-radius: 7px;
          font: inherit;
          font-size: 13px;
          outline: none;
          background: #fbfdfd;
        }
        .auth-field input:focus {
          border-color: #0b9290;
          box-shadow: 0 0 0 3px #0b929018;
        }
        .auth-submit {
          width: 100%;
          min-height: 48px;
          border: 0;
          border-radius: 7px;
          background: linear-gradient(105deg, #078e87, #176ca3);
          color: white;
          font-weight: 700;
          cursor: pointer;
          margin-top: 8px;
        }
        .auth-submit:disabled {
          opacity: .6;
          cursor: wait;
        }
        .auth-switch {
          border: 0;
          background: none;
          color: #087f82;
          font-weight: 700;
          cursor: pointer;
          font-size: 12px;
          padding: 5px;
        }
        .auth-footer {
          text-align: center;
          margin-top: 20px;
          color: #718488;
          font-size: 12px;
        }
        .auth-message {
          padding: 12px;
          border-radius: 7px;
          background: #e9f8f1;
          color: #176b4c;
          font-size: 12px;
          line-height: 1.6;
          margin-bottom: 15px;
        }
        .auth-error {
          padding: 12px;
          border-radius: 7px;
          background: #fff0ef;
          color: #b23b36;
          font-size: 12px;
          line-height: 1.6;
          margin-bottom: 15px;
        }
        .auth-user {
          color: #087f82;
          font-size: 11px;
          font-weight: 700;
          max-width: 140px;
          overflow-wrap: anywhere;
        }
        @media(max-width: 520px) {
          .auth-card { padding: 27px 22px; }
        }
      `}</style>

      <div className="announcement">
        <span className="status-dot" />
        ARAQ is currently in development
        <a href="#about">
          Discover our vision <ArrowUpRight size={14} />
        </a>
      </div>

      <header className="header">

        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">A</span>
          <span className="brand-name">ARAQ<span>.</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#opportunities" onClick={closeMenu}>Opportunities</a>
          <a href="#ecosystem" onClick={closeMenu}>Our ecosystem</a>
          <a href="#principles" onClick={closeMenu}>Our approach</a>

          {session ? (
            <>
              <span className="auth-user">
                {session.user.email}
              </span>
              <button className="auth-trigger" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <>
              <button
                className="auth-trigger"
                onClick={() => openAuth("login")}
              >
                Log in
              </button>

              <button
                className="nav-cta"
                onClick={() => openAuth("signup")}
              >
                Create account <ArrowUpRight size={15} />
              </button>
            </>
          )}
        </nav>
      </header>

      <main>

        <section className="hero section-wrap" id="home">

          <div className="hero-copy">
            <div className="eyebrow">
              <span /> THE ALL-ROUND DIGITAL ECOSYSTEM
            </div>

            <h1>
              One platform.<br />
              <span>Endless possibilities.</span>
            </h1>

            <p className="hero-lead">
              Discover opportunities, find gigs, connect with businesses,
              explore services and become part of a connected digital
              ecosystem. Everything comes together with ARAQ.
            </p>

            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => openAuth("signup")}
              >
                Get started <ArrowRight size={17} />
              </button>

              <button
                className="text-link"
                onClick={() => openAuth("login")}
                style={{ border: 0, background: "none", cursor: "pointer" }}
              >
                Log in <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="hero-note">
              <span className="note-line" />
              More opportunities. More connections. More possibilities.
            </div>
          </div>

          <div className="hero-art" aria-label="ARAQ ecosystem illustration">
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
          <div><BriefcaseBusiness size={18} /><span>Opportunities for everyone</span></div>
          <div><ShieldCheck size={18} /><span>Designed with responsibility in mind</span></div>
        </section>

        <section className="intro section-wrap" id="about">
          <div className="section-label">01 / ABOUT ARAQ</div>

          <div className="intro-content">
            <h2>
              More connected.<br />
              <span>More possibilities.</span>
            </h2>

            <div>
              <p>
                Opportunities, businesses, services and useful connections
                are often scattered across different platforms.
              </p>
              <p>
                ARAQ is being developed to bring these experiences closer
                together, creating a digital ecosystem where individuals,
                students, businesses, service providers and organisations
                can discover, connect and participate.
              </p>
            </div>
          </div>
        </section>

        <section className="ecosystem section-wrap" id="opportunities">
          <div className="section-heading">
            <div>
              <div className="section-label">02 / OPPORTUNITY CENTRE</div>
              <h2>
                Find opportunities.<br />
                <span>Make things happen.</span>
              </h2>
            </div>

            <p>
              From paid gigs to research participation, ARAQ aims to make
              opportunities easier to discover and access.
            </p>
          </div>

          <div className="feature-grid">
            {features.slice(0, 5).map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-top">
                    <span>{feature.number}</span>
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <span className="card-accent" />
                </article>
              );
            })}
          </div>
        </section>

        <section className="ecosystem section-wrap" id="ecosystem">
          <div className="section-heading">
            <div>
              <div className="section-label">03 / THE ECOSYSTEM</div>
              <h2>
                Beyond opportunities.<br />
                <span>A world of possibilities.</span>
              </h2>
            </div>

            <p>
              ARAQ goes beyond gigs. It brings businesses, services,
              technology and people together.
            </p>
          </div>

          <div className="feature-grid">
            {features.slice(5).map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="feature-card" key={feature.number}>
                  <div className="feature-top">
                    <span>{feature.number}</span>
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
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
            <div className="section-label light-label">
              04 / OUR APPROACH
            </div>

            <div className="principles-content">
              <div>
                <span className="principle-kicker">
                  OUR GUIDING PRINCIPLE
                </span>
                <h2>
                  Build value first.<br />
                  <em>Monetise responsibly.</em>
                </h2>
              </div>

              <div className="principle-text">
                <p>
                  We believe essential digital experiences should be
                  accessible. ARAQ's direction is to keep core features
                  free while exploring optional promotions, sponsored
                  opportunities and modest fees on eligible transactions.
                </p>

                <div className="principle-pill">
                  <ShieldCheck size={17} />
                  Useful first. Sustainable over time.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="roadmap section-wrap">
          <div className="section-label">05 / WHERE WE ARE</div>

          <div className="roadmap-box">
            <div className="roadmap-icon"><Sparkles size={25} /></div>

            <div className="roadmap-copy">
              <span className="roadmap-status">
                <i /> CURRENTLY IN DEVELOPMENT
              </span>

              <h2>
                We're building<br />
                the bigger picture.
              </h2>

              <p>
                ARAQ is under active development. We are working on the
                platform foundations, database, user accounts, opportunities,
                business discovery, payments and supporting technology.
                Features described on this website represent the product
                vision and may not yet be available.
              </p>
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
            <div className="section-label">06 / STAY CONNECTED</div>
            <h2>
              Something bigger<br />
              <span>is taking shape.</span>
            </h2>

            <p>
              ARAQ is being built for people, bu
