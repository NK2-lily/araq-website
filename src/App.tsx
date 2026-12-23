import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  BriefcaseBusiness,
  Store,
  UsersRound,
  ShieldCheck,
  Menu,
  X,
  Compass,
  Sparkles,
  Globe2,
  Search,
  ClipboardList,
  ShoppingBag,
  CalendarDays,
  UserRound,
  Mail,
  LockKeyhole,
} from "lucide-react";
import { supabase } from "./lib/supabase";

type AuthMode = "signup" | "login" | "reset";

const features = [
  {
    icon: BriefcaseBusiness,
    number: "01",
    title: "Paid gigs and jobs",
    text: "Discover freelance opportunities, part-time jobs, remote work, paid assignments and flexible ways to earn.",
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "Tasks and digital assignments",
    text: "Find small tasks, online assignments, business activities and other opportunities to put your skills to use.",
  },
  {
    icon: Search,
    number: "03",
    title: "Surveys and research",
    text: "Participate in surveys, academic research, data collection, interviews and paid research activities.",
  },
  {
    icon: ShoppingBag,
    number: "04",
    title: "Campaigns and product testing",
    text: "Discover sponsored campaigns, product testing, customer feedback activities and brand promotions.",
  },
  {
    icon: CalendarDays,
    number: "05",
    title: "Events and programmes",
    text: "Explore workshops, training programmes, conferences, community activities and volunteering opportunities.",
  },
  {
    icon: Store,
    number: "06",
    title: "Businesses and marketplace",
    text: "Discover businesses, products and services. Promote your business and connect with potential customers.",
  },
  {
    icon: MapPin,
    number: "07",
    title: "Maps and location discovery",
    text: "Find nearby businesses, services and useful places, explore locations and get directions.",
  },
  {
    icon: UsersRound,
    number: "08",
    title: "Community and connections",
    text: "Connect with individuals, businesses, organisations and service providers through a shared digital community.",
  },
  {
    icon: ShieldCheck,
    number: "09",
    title: "ARAQ SecurePay",
    text: "A planned trust and safety system featuring secure payments for eligible gigs, verification, ratings and dispute resolution.",
  },
  {
    icon: Sparkles,
    number: "10",
    title: "ARAQ AI",
    text: "An intelligent assistant designed to help users discover opportunities, navigate the ecosystem and find useful information.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signup");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [session, setSession] = useState<any>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
    });

    return () => subscription.unsubscribe();
  }, []);

  const openAuth = (mode: AuthMode) => {
    setAuthMode(mode);
    setAuthOpen(true);
    setError("");
    setMessage("");
    setPassword("");
    closeMenu();
  };

  const closeAuth = () => {
    setAuthOpen(false);
    setError("");
    setMessage("");
  };

  const handleAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (authMode === "signup") {
        const { data, error: signupError } =
          await supabase.auth.signUp({
            email: email.trim(),
            password,
            options: {
              data: {
                full_name: fullName.trim(),
              },
            },
          });

        if (signupError) throw signupError;

        if (data.session) {
          setMessage("Your ARAQ account has been created successfully.");
        } else {
          setMessage(
            "Account created! Please check your email to confirm your account before logging in."
          );
        }
      }

      if (authMode === "login") {
        const { error: loginError } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (loginError) throw loginError;

        setMessage("Welcome back to ARAQ!");
      }

      if (authMode === "reset") {
        const { error: resetError } =
          await supabase.auth.resetPasswordForEmail(
            email.trim(),
            {
              redirectTo: window.location.origin,
            }
          );

        if (resetError) throw resetError;

        setMessage(
          "Password reset instructions have been sent to your email."
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    const { error: logoutError } = await supabase.auth.signOut();

    if (logoutError) {
      setError(logoutError.message);
      setAuthOpen(true);
      return;
    }

    setSession(null);
    setMessage("You have been logged out.");
    setAuthOpen(true);
  };

  return (
    <div className="site-shell">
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
          <span className="brand-name">
            ARAQ<span>.</span>
          </span>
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
            <button
              className="nav-cta"
              type="button"
              onClick={handleLogout}
            >
              Log out <ArrowUpRight size={15} />
            </button>
          ) : (
            <button
              className="nav-cta"
              type="button"
              onClick={() => openAuth("signup")}
            >
              Create account <ArrowUpRight size={15} />
            </button>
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
              <a className="button button-primary" href="#opportunities">
                Explore opportunities <ArrowRight size={17} />
              </a>

              <a className="text-link" href="#about">
                Discover ARAQ <ArrowUpRight size={16} />
              </a>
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

            <div className="orbit-chip chip-top">
              <Compass size={18} /><span>Discover</span>
            </div>
            <div className="orbit-chip chip-right">
              <Store size={18} /><span>Business</span>
            </div>
            <div className="orbit-chip chip-bottom">
              <MapPin size={18} /><span>Explore</span>
            </div>
            <div className="orbit-chip chip-left">
              <UsersRound size={18} /><span>Connect</span>
            </div>

            <div className="spark spark-a">✳</div>
            <div className="spark spark-b">✦</div>
          </div>
        </section>

        <section className="trust-strip">
          <div>
            <Globe2 size={18} />
            <span>One connected ecosystem</span>
          </div>
          <div>
            <BriefcaseBusiness size={18} />
            <span>Opportunities for everyone</span>
          </div>
          <div>
            <ShieldCheck size={18} />
            <span>Designed with responsibility in mind</span>
          </div>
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
            <div className="roadmap-icon">
              <Sparkles size={25} />
            </div>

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
              ARAQ is being built for people, businesses and organisations
              looking for more connected digital experiences.
            </p>
          </div>

          <div className="contact-card">
            <span className="contact-icon">
              <ArrowUpRight size={21} />
            </span>

            <h3>Interested in ARAQ?</h3>
            <p>
              We look forward to connecting with individuals, businesses,
              organisations and potential partners.
            </p>

            <span className="contact-soon">
              OFFICIAL CONTACT DETAILS COMING SOON
            </span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">A</span>
            <span className="brand-name">
              ARAQ<span>.</span>
            </span>
          </a>

          <p>One Platform. Endless Possibilities.</p>
          <a href="#home" className="back-top">Back to top ↑</a>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} ARAQ Digital Ecosystem. All rights reserved.
          </span>
          <span>Currently in development</span>
        </div>
      </footer>

      {authOpen && (
        <div
          style={modalStyles.overlay}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeAuth();
          }}
        >
          <div style={modalStyles.card}>
            <button
              type="button"
              onClick={closeAuth}
              aria-label="Close"
              style={modalStyles.close}
            >
              <X size={22} />
            </button>

            <div style={modalStyles.logo}>A</div>

            <h2 style={modalStyles.heading}>
              {authMode === "signup"
                ? "Create your ARAQ account"
                : authMode === "login"
                ? "Welcome back"
                : "Reset your password"}
            </h2>

            <p style={modalStyles.subtitle}>
              {authMode === "signup"
                ? "Join the ARAQ digital ecosystem."
                : authMode === "login"
                ? "Log in to continue to ARAQ."
                : "Enter your email to receive password reset instructions."}
            </p>

            <form onSubmit={handleAuth}>
              {authMode === "signup" && (
                <label style={modalStyles.label}>
                  Full name
                  <div style={modalStyles.inputWrap}>
                    <UserRound size={18} />
                    <input
                      style={modalStyles.input}
                      type="text"
                      placeholder="Enter your full name"
                      value={fullName}
                      onChange={(event) => setFullName(event.target.value)}
                      required
                    />
                  </div>
                </label>
              )}

              <label style={modalStyles.label}>
                Email address
                <div style={modalStyles.inputWrap}>
                  <Mail size={18} />
                  <input
                    style={modalStyles.input}
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                  />
                </div>
              </label>

              {authMode !== "reset" && (
                <label style={modalStyles.label}>
                  Password
                  <div style={modalStyles.inputWrap}>
                    <LockKeyhole size={18} />
                    <input
                      style={modalStyles.input}
                      type="password"
                      placeholder="At least 6 characters"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                                            minLength={6}
                      required
                    />
                  </div>
                </label>
              )}

              {error && (
                <p style={modalStyles.error}>{error}</p>
              )}

              {message && (
                <p style={modalStyles.success}>{message}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  ...modalStyles.submit,
                  opacity: loading ? 0.65 : 1,
                }}
              >
                {loading
                  ? "Please wait..."
                  : authMode === "signup"
                  ? "Create account"
                  : authMode === "login"
                  ? "Log in"
                  : "Send reset instructions"}
              </button>
            </form>

            <div style={modalStyles.links}>
              {authMode === "signup" && (
                <p>
                  Already have an account?{" "}
                  <button type="button" onClick={() => openAuth("login")}>
                    Log in
                  </button>
                </p>
              )}

              {authMode === "login" && (
                <>
                  <p>
                    New to ARAQ?{" "}
                    <button type="button" onClick={() => openAuth("signup")}>
                      Create an account
                    </button>
                  </p>
                  <p>
                    <button type="button" onClick={() => openAuth("reset")}>
                      Forgot password?
                    </button>
                  </p>
                </>
              )}

              {authMode === "reset" && (
                <p>
                  Remember your password?{" "}
                  <button type="button" onClick={() => openAuth("login")}>
                    Log in
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const modalStyles: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    background: "rgba(5, 20, 35, 0.78)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    overflowY: "auto",
  },
  card: {
    position: "relative",
    width: "100%",
    maxWidth: "440px",
    background: "#ffffff",
    borderRadius: "20px",
    padding: "35px 28px",
    color: "#142b3b",
    boxShadow: "0 20px 70px rgba(0,0,0,0.25)",
    fontFamily: "inherit",
  },
  close: {
    position: "absolute",
    top: "16px",
    right: "16px",
    border: "none",
    background: "transparent",
    color: "#526575",
    cursor: "pointer",
  },
  logo: {
    width: "48px",
    height: "48px",
    borderRadius: "14px",
    background: "#087f8c",
    color: "#ffffff",
    display: "grid",
    placeItems: "center",
    fontSize: "26px",
    fontWeight: 800,
    marginBottom: "20px",
  },
  heading: {
    fontSize: "25px",
    margin: "0 0 8px",
    color: "#142b3b",
  },
  subtitle: {
    color: "#687986",
    fontSize: "14px",
    lineHeight: 1.6,
    marginBottom: "25px",
  },
  label: {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    marginBottom: "16px",
    color: "#263e4e",
  },
  inputWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    border: "1px solid #dce5e9",
    borderRadius: "10px",
    padding: "0 13px",
    marginTop: "8px",
    color: "#748793",
  },
  input: {
    width: "100%",
    minWidth: 0,
    border: "none",
    outline: "none",
    padding: "14px 0",
    fontSize: "14px",
    background: "transparent",
    color: "#142b3b",
  },
  submit: {
    width: "100%",
    border: "none",
    borderRadius: "10px",
    padding: "15px",
    marginTop: "8px",
    background: "#087f8c",
    color: "#ffffff",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
  },
  error: {
    color: "#c0392b",
    background: "#fff0ee",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "13px",
  },
  success: {
    color: "#167347",
    background: "#eaf8f0",
    padding: "10px",
    borderRadius: "8px",
    fontSize: "13px",
  },
  links: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "13px",
    color: "#687986",
  },
};

export default App;
