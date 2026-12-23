import { useEffect, useState } from "react";
import type { FormEvent, CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  BriefcaseBusiness,
  ClipboardList,
  Search,
  Store,
  MapPin,
  Users,
  CalendarDays,
  Sparkles,
  Wallet,
  LogOut,
  UserRound,
  Settings,
  Mail,
  LockKeyhole,
  Eye,
  CheckCircle2,
  Globe,
  ChevronRight,
  Building2,
  GraduationCap,
  HeartHandshake,
} from "lucide-react";
import { supabase } from "./lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

type AccountType =
  | "individual"
  | "student"
  | "business"
  | "service_provider"
  | "organisation";

type Profile = {
  id: string;
  full_name: string;
  account_type: AccountType;
  bio: string | null;
  avatar_url: string | null;
  verified: boolean;
};

type PrivateProfile = {
  phone: string;
  country: string;
  state: string;
  city: string;
};

const accountTypes: { value: AccountType; label: string }[] = [
  { value: "individual", label: "Individual" },
  { value: "student", label: "Student" },
  { value: "business", label: "Business" },
  { value: "service_provider", label: "Service Provider" },
  { value: "organisation", label: "Organisation" },
];

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Jobs & Paid Gigs",
    text: "Discover jobs, freelance opportunities and paid assignments.",
  },
  {
    icon: ClipboardList,
    title: "Tasks & Microtasks",
    text: "Find simple tasks, digital assignments and activities.",
  },
  {
    icon: Search,
    title: "Surveys & Research",
    text: "Participate in surveys, research and feedback opportunities.",
  },
  {
    icon: Sparkles,
    title: "Campaigns & Testing",
    text: "Discover sponsored campaigns and product testing opportunities.",
  },
  {
    icon: CalendarDays,
    title: "Events & Programmes",
    text: "Find workshops, events, training and community programmes.",
  },
  {
    icon: Store,
    title: "Businesses & Marketplace",
    text: "Discover businesses, products and services around you.",
  },
  {
    icon: MapPin,
    title: "Maps & Discovery",
    text: "Explore places, discover nearby services and find your way.",
  },
  {
    icon: Users,
    title: "Community & Connections",
    text: "Connect, interact and build useful relationships.",
  },
  {
    icon: ShieldCheck,
    title: "ARAQ SecurePay",
    text: "A planned payment protection system for eligible transactions.",
  },
  {
    icon: Sparkles,
    title: "ARAQ AI",
    text: "An intelligent assistant designed to make things easier.",
  },
];

const inputStyle: CSSProperties = {
  width: "100%",
  padding: "13px 14px",
  border: "1px solid #dce4e0",
  borderRadius: 10,
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
  background: "#fff",
  color: "#173d30",
};

const primaryButton: CSSProperties = {
  width: "100%",
  border: "none",
  borderRadius: 10,
  background: "#176b4a",
  color: "#fff",
  padding: "14px",
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
};
export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [privateProfile, setPrivateProfile] =
    useState<PrivateProfile | null>(null);

  const [loading, setLoading] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<
    "login" | "signup" | "forgot" | "new-password"
  >("login");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accountType, setAccountType] =
    useState<AccountType>("individual");

  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [activeTab, setActiveTab] = useState("Overview");

  async function loadProfile(currentUser: User) {
    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, account_type, bio, avatar_url, verified")
      .eq("id", currentUser.id)
      .maybeSingle();

    if (profileError) {
      console.error("Profile loading error:", profileError.message);
    }

    if (profileData) {
      setProfile(profileData as Profile);
      setFullName(profileData.full_name || "");
      setAccountType(
        (profileData.account_type || "individual") as AccountType
      );
    }

    const { data: privateData, error: privateError } = await supabase
      .from("profile_private")
      .select("phone, country, state, city")
      .eq("id", currentUser.id)
      .maybeSingle();

    if (privateError) {
      console.error("Private profile loading error:", privateError.message);
    }

    setPrivateProfile(privateData as PrivateProfile | null);

    if (privateData) {
      setPhone(privateData.phone || "");
      setCountry(privateData.country || "Nigeria");
      setStateName(privateData.state || "");
      setCity(privateData.city || "");
    }
  }

  useEffect(() => {
    let mounted = true;

    async function initialise() {
      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession();

      if (!mounted) return;

      setSession(currentSession);
      setUser(currentSession?.user ?? null);

      if (currentSession?.user) {
        await loadProfile(currentSession.user);
      }

      if (mounted) setLoading(false);
    }

    initialise();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);

      if (newSession?.user) {
        setTimeout(() => {
          if (mounted) loadProfile(newSession.user);
        }, 0);
      } else {
        setProfile(null);
        setPrivateProfile(null);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);
    async function handleSignup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!termsAccepted) {
      setError("Please accept the Terms and Conditions to continue.");
      return;
    }

    if (!phone.trim() || !country.trim() || !stateName.trim() || !city.trim()) {
      setError("Please complete all your contact and location details.");
      return;
    }

    setBusy(true);

    const { data, error: signupError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: fullName.trim(),
          account_type: accountType,
          phone: phone.trim(),
          country: country.trim(),
          state: stateName.trim(),
          city: city.trim(),
        },
      },
    });

    setBusy(false);

    if (signupError) {
      setError(signupError.message);
      return;
    }

    if (data.session) {
      setMessage("Your account has been created successfully.");
      setAuthOpen(false);
    } else {
      setMessage(
        "Account created! Please check your email and confirm your address before signing in."
      );
      setAuthMode("login");
    }
  }

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);

    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setBusy(false);

    if (loginError) {
      setError(loginError.message);
      return;
    }

    setMessage("Welcome back!");
    setAuthOpen(false);
  }

  async function handleForgotPassword(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim(),
      {
        redirectTo: `${window.location.origin}/`,
      }
    );

    setBusy(false);

    if (resetError) {
      setError(resetError.message);
      return;
    }

    setMessage("Password reset instructions have been sent to your email.");
    setAuthMode("login");
  }

  async function handleNewPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 6) {
      setError("Your password must contain at least 6 characters.");
      return;
    }

    setBusy(true);

    const { error: updateError } = await supabase.auth.updateUser({
      password,
    });

    setBusy(false);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setMessage("Your password has been updated successfully.");
    setAuthMode("login");
  }

  async function handleLogout() {
    setBusy(true);

    const { error: logoutError } = await supabase.auth.signOut();

    setBusy(false);

    if (logoutError) {
      setError(logoutError.message);
      return;
    }

    setUser(null);
    setSession(null);
    setProfile(null);
    setPrivateProfile(null);
    setActiveTab("Overview");
    setMessage("You have signed out.");
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user) return;

    setError("");
    setMessage("");
    setBusy(true);

    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
      })
      .eq("id", user.id);

    if (profileError) {
      setBusy(false);
      setError(profileError.message);
      return;
    }

    const { error: privateError } = await supabase
      .from("profile_private")
      .upsert({
        id: user.id,
        phone: phone.trim(),
        country: country.trim(),
        state: stateName.trim(),
        city: city.trim(),
      });

    setBusy(false);

    if (privateError) {
      setError(privateError.message);
      return;
    }

    await loadProfile(user);
    setMessage("Your profile has been updated.");
  }

  function openAuth(mode: "login" | "signup" | "forgot" = "login") {
    setError("");
    setMessage("");
    setPassword("");
    setAuthMode(mode);
    setAuthOpen(true);
    setMobileMenuOpen(false);
  }

  if (loading) {
    return (
      <div style={styles.loadingScreen}>
        <div style={styles.loadingLogo}>ARAQ</div>
        <p>Preparing your digital ecosystem...</p>
      </div>
    );
  }
    return (
    <div style={styles.app}>
      <style>{globalStyles}</style>

      <header style={styles.header}>
        <a href="#home" style={styles.logo}>
          ARAQ<span style={styles.logoDot}>.</span>
        </a>

        <nav style={styles.desktopNav}>
          <a href="#home" style={styles.navLink}>Home</a>
          <a href="#explore" style={styles.navLink}>Explore</a>
          <a href="#features" style={styles.navLink}>Features</a>
          <a href="#about" style={styles.navLink}>About</a>
        </nav>

        <div style={styles.headerActions}>
          {user ? (
            <>
              <button
                style={styles.profileButton}
                onClick={() => setActiveTab("Profile")}
              >
                <UserRound size={17} />
                <span>{profile?.full_name || "My Account"}</span>
              </button>

              <button
                style={styles.outlineButton}
                onClick={handleLogout}
                disabled={busy}
              >
                <LogOut size={16} />
                Sign out
              </button>
            </>
          ) : (
            <>
              <button
                style={styles.loginButton}
                onClick={() => openAuth("login")}
              >
                Log in
              </button>

              <button
                style={styles.headerSignup}
                onClick={() => openAuth("signup")}
              >
                Get started <ArrowRight size={16} />
              </button>
            </>
          )}
        </div>

        <button
          style={styles.menuButton}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {mobileMenuOpen && (
        <div style={styles.mobileNav}>
          <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
          <a href="#explore" onClick={() => setMobileMenuOpen(false)}>Explore</a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>

          {!user && (
            <button
              style={styles.mobileSignup}
              onClick={() => openAuth("signup")}
            >
              Create an account
            </button>
          )}
        </div>
      )}

      <main>
        <section id="home" style={styles.hero}>
          <div style={styles.heroContent}>
            <div style={styles.eyebrow}>
              <Sparkles size={15} />
              ONE DIGITAL ECOSYSTEM
            </div>

            <h1 style={styles.heroTitle}>
              One Platform.
              <br />
              <span style={styles.heroHighlight}>Endless Possibilities.</span>
            </h1>

            <p style={styles.heroText}>
              Discover opportunities, connect with people, explore businesses
              and services, and find new possibilities — all in one place.
            </p>

            <div style={styles.heroActions}>
              <button
                style={styles.primaryButton}
                onClick={() => user ? setActiveTab("Overview") : openAuth("signup")}
              >
                {user ? "Go to my account" : "Join ARAQ"}
                <ArrowRight size={18} />
              </button>

              <a href="#features" style={styles.secondaryButton}>
                Explore ARAQ <ArrowUpRight size={17} />
              </a>
            </div>

            <div style={styles.heroNote}>
              <ShieldCheck size={17} />
              Built to connect people with possibilities.
            </div>
          </div>

          <div style={styles.heroVisual}>
            <div style={styles.visualCard}>
              <div style={styles.visualTop}>
                <span style={styles.visualDot} />
                <span style={styles.visualDot} />
                <span style={styles.visualDot} />
                <span style={styles.visualLabel}>ARAQ ECOSYSTEM</span>
              </div>

              <div style={styles.visualMain}>
                <div style={styles.visualIcon}>
                  <Globe size={30} />
                </div>
                <h3>Everything connects.</h3>
                <p>Opportunities. Businesses. People. Places.</p>
              </div>

              <div style={styles.visualGrid}>
                <div><BriefcaseBusiness size={20} /><span>Opportunities</span></div>
                <div><Store size={20} /><span>Businesses</span></div>
                <div><MapPin size={20} /><span>Discover</span></div>
                <div><Users size={20} /><span>Community</span></div>
              </div>
            </div>
          </div>
        </section>
                {user && (
          <section style={styles.dashboard} id="explore">
            <div style={styles.dashboardHeader}>
              <div>
                <span style={styles.sectionEyebrow}>YOUR ARAQ SPACE</span>
                <h2 style={styles.dashboardTitle}>
                  Welcome, {profile?.full_name || fullName || "there"}!
                </h2>
                <p style={styles.mutedText}>
                  Your digital ecosystem starts here.
                </p>
              </div>

              <div style={styles.accountBadge}>
                <CheckCircle2 size={16} />
                Account created
              </div>
            </div>

            <div style={styles.dashboardTabs}>
              {["Overview", "Profile"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    ...styles.dashboardTab,
                    ...(activeTab === tab ? styles.activeDashboardTab : {}),
                  }}
                >
                  {tab === "Overview" ? <Globe size={16} /> : <UserRound size={16} />}
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "Overview" ? (
              <div style={styles.welcomePanel}>
                <div style={styles.welcomeIcon}>
                  <Sparkles size={28} />
                </div>
                <h3>Your ARAQ journey begins here.</h3>
                <p>
                  We're building a connected space where you can discover
                  opportunities, businesses, services, events and people.
                </p>
                <div style={styles.dashboardCards}>
                  <div style={styles.dashboardCard}>
                    <BriefcaseBusiness size={23} />
                    <h4>Opportunities</h4>
                    <p>Jobs, gigs, tasks and research.</p>
                    <span>Coming soon</span>
                  </div>
                  <div style={styles.dashboardCard}>
                    <MapPin size={23} />
                    <h4>Explore places</h4>
                    <p>Discover businesses and useful places.</p>
                    <span>Coming soon</span>
                  </div>
                  <div style={styles.dashboardCard}>
                    <Users size={23} />
                    <h4>Community</h4>
                    <p>Connect and interact with others.</p>
                    <span>Coming soon</span>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={saveProfile} style={styles.profileForm}>
                <h3>Your profile</h3>
                <p style={styles.mutedText}>
                  Update your personal and contact information.
                </p>

                <label style={styles.label}>Full name</label>
                <input
                  style={inputStyle}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />

                <label style={styles.label}>Email address</label>
                <input
                  style={{ ...inputStyle, background: "#f3f6f4" }}
                  value={session?.user.email || email}
                  readOnly
                />

                <label style={styles.label}>Account type</label>
                <input
                  style={{ ...inputStyle, background: "#f3f6f4" }}
                  value={
                    accountTypes.find((item) => item.value === accountType)?.label ||
                    "Individual"
                  }
                  readOnly
                />

                <label style={styles.label}>Phone number</label>
                <input
                  style={inputStyle}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />

                <label style={styles.label}>Country</label>
                <input
                  style={inputStyle}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                />

                <label style={styles.label}>State</label>
                <input
                  style={inputStyle}
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  required
                />

                <label style={styles.label}>City</label>
                <input
                  style={inputStyle}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  style={primaryButton}
                  disabled={busy}
                >
                  {busy ? "Saving..." : "Save changes"}
                </button>

                {privateProfile && (
                  <p style={styles.smallNote}>
                    Your private contact details are saved securely.
                  </p>
                )}
              </form>
            )}
          </section>
        )}

        <section id="features" style={styles.featuresSection}>
          <div style={styles.sectionHeading}>
            <span style={styles.sectionEyebrow}>WHAT YOU CAN DO</span>
            <h2>More possibilities. One platform.</h2>
            <p>
              ARAQ brings useful digital experiences together so you can
              discover, connect and grow.
            </p>
          </div>

          <div style={styles.featureGrid}>
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div style={styles.featureCard} key={feature.title}>
                  <div style={styles.featureIcon}>
                    <Icon size={23} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                  <span style={styles.featureArrow}>
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <section id="about" style={styles.aboutSection}>
          <div style={styles.aboutContent}>
            <span style={styles.sectionEyebrow}>ABOUT ARAQ</span>
            <h2>A connected ecosystem for everyday possibilities.</h2>
            <p>
              ARAQ is designed to bring individuals, students, businesses,
              service providers and organisations into one connected digital
              space.
            </p>
            <p>
              Our goal is simple: make it easier to find opportunities,
              discover useful services, build connections and access
              possibilities.
            </p>
          </div>

          <div style={styles.aboutPromise}>
            <ShieldCheck size={30} />
            <h3>Build value first.</h3>
            <p>Monetise responsibly.</p>
            <span>One Platform. Endless Possibilities.</span>
          </div>
        </section>

        <section style={styles.finalCta}>
          <h2>Ready to explore more possibilities?</h2>
          <p>Be part of the ARAQ ecosystem.</p>
          <button
            style={styles.ctaButton}
            onClick={() => user ? setActiveTab("Overview") : openAuth("signup")}
          >
            {user ? "Go to your account" : "Create your ARAQ account"}
            <ArrowRight size={18} />
          </button>
        </section>
      </main>

      <footer style={styles.footer}>
        <a href="#home" style={styles.footerLogo}>ARAQ.</a>
        <p>One Platform. Endless Possibilities.</p>
        <span>© {new Date().getFullYear()} ARAQ. All rights reserved.</span>
      </footer>
            {authOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.authModal}>
            <button
              style={styles.closeModal}
              onClick={() => setAuthOpen(false)}
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <div style={styles.modalBrand}>ARAQ<span>.</span></div>

            <h2 style={styles.modalTitle}>
              {authMode === "signup"
                ? "Create your account"
                : authMode === "forgot"
                ? "Reset your password"
                : authMode === "new-password"
                ? "Create a new password"
                : "Welcome back"}
            </h2>

            <p style={styles.modalSubtitle}>
              {authMode === "signup"
                ? "Join the ARAQ digital ecosystem."
                : authMode === "forgot"
                ? "Enter your email to receive a reset link."
                : authMode === "new-password"
                ? "Choose a new password for your account."
                : "Sign in to continue your journey."}
            </p>

            {error && <div style={styles.errorMessage}>{error}</div>}
            {message && <div style={styles.successMessage}>{message}</div>}

            <form
              onSubmit={
                authMode === "signup"
                  ? handleSignup
                  : authMode === "forgot"
                  ? handleForgotPassword
                  : authMode === "new-password"
                  ? handleNewPassword
                  : handleLogin
              }
              style={styles.authForm}
            >
              {authMode === "signup" && (
                <>
                  <label style={styles.label}>Full name</label>
                  <input
                    style={inputStyle}
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />

                  <label style={styles.label}>Account type</label>
                  <select
                    style={inputStyle}
                    value={accountType}
                    onChange={(e) =>
                      setAccountType(e.target.value as AccountType)
                    }
                  >
                    {accountTypes.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>

                  <label style={styles.label}>Phone number</label>
                  <input
                    style={inputStyle}
                    type="tel"
                    placeholder="Enter your phone number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />

                  <label style={styles.label}>Country</label>
                  <input
                    style={inputStyle}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />

                  <label style={styles.label}>State</label>
                  <input
                    style={inputStyle}
                    placeholder="Enter your state"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    required
                  />

                  <label style={styles.label}>City</label>
                  <input
                    style={inputStyle}
                    placeholder="Enter your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </>
              )}

              {authMode !== "new-password" && (
                <>
                  <label style={styles.label}>Email address</label>
                  <input
                    style={inputStyle}
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </>
              )}

              {authMode !== "forgot" && (
                <>
                  <label style={styles.label}>
                    {authMode === "new-password"
                      ? "New password"
                      : "Password"}
                  </label>

                  <div style={styles.passwordWrap}>
                    <input
                      style={{ ...inputStyle, paddingRight: 48 }}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      minLength={6}
                      required
                    />

                    <button
                      type="button"
                      style={styles.passwordToggle}
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? <LockKeyhole size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </>
              )}

              {authMode === "signup" && (
                <label style={styles.termsRow}>
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                  />
                  <span>
                    I agree to ARAQ's Terms and Conditions and Privacy Policy.
                  </span>
                </label>
              )}

              {authMode === "login" && (
                <button
                  type="button"
                  style={styles.forgotButton}
                  onClick={() => {
                    setError("");
                    setMessage("");
                    setAuthMode("forgot");
                  }}
                >
                  Forgot password?
                </button>
              )}

              <button
                type="submit"
                style={primaryButton}
                disabled={busy}
              >
                {busy
                  ? "Please wait..."
                  : authMode === "signup"
                  ? "Create account"
                  : authMode === "forgot"
                  ? "Send reset link"
                  : authMode === "new-password"
                  ? "Update password"
                  : "Log in"}
              </button>
            </form>

            <div style={styles.authSwitch}>
              {authMode === "signup" ? (
                <>
                  Already have an account?{" "}
                  <button onClick={() => openAuth("login")}>Log in</button>
                </>
              ) : authMode === "login" ? (
                <>
                  New to ARAQ?{" "}
                  <button onClick={() => openAuth("signup")}>Create account</button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setError("");
                    setMessage("");
                    setAuthMode("login");
                  }}
                >
                  Back to login
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const styles: Record<string, CSSProperties> = {
  app: {
    minHeight: "100vh",
    background: "#ffffff",
    color: "#173d30",
    fontFamily: "Arial, sans-serif",
  },

  loadingScreen: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    color: "#557267",
    gap: 12,
  },

  loadingLogo: {
    fontSize: 38,
    fontWeight: 900,
    color: "#176b4a",
    letterSpacing: 2,
  },

  header: {
    minHeight: 76,
    padding: "0 7%",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 20,
    background: "#ffffff",
    borderBottom: "1px solid #edf1ee",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },

  logo: {
    fontSize: 29,
    fontWeight: 900,
    color: "#176b4a",
    textDecoration: "none",
    letterSpacing: 1,
  },

  logoDot: {
    color: "#e5a83b",
  },

  desktopNav: {
    display: "flex",
    alignItems: "center",
    gap: 30,
  },

  navLink: {
    textDecoration: "none",
    color: "#49665a",
    fontSize: 14,
    fontWeight: 600,
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },

  profileButton: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "none",
    background: "#edf5f0",
    color: "#176b4a",
    padding: "11px 14px",
    borderRadius: 9,
    fontWeight: 700,
    cursor: "pointer",
  },

  outlineButton: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    border: "1px solid #dce7df",
    background: "#fff",
    color: "#365b49",
    padding: "11px 14px",
    borderRadius: 9,
    cursor: "pointer",
  },

  loginButton: {
    border: "none",
    background: "transparent",
    color: "#176b4a",
    fontWeight: 700,
    padding: "11px 14px",
    cursor: "pointer",
  },

  headerSignup: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "none",
    borderRadius: 9,
    padding: "12px 17px",
    background: "#176b4a",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },

  menuButton: {
    display: "none",
    border: "none",
    background: "transparent",
    color: "#176b4a",
    cursor: "pointer",
  },

  mobileNav: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
    padding: 22,
    background: "#fff",
    borderBottom: "1px solid #e6eee8",
  },

  mobileSignup: {
    padding: 13,
    border: "none",
    borderRadius: 9,
    background: "#176b4a",
    color: "#fff",
    fontWeight: 700,
  },

  hero: {
    padding: "90px 8%",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    alignItems: "center",
    gap: 55,
    background: "linear-gradient(135deg, #f1f8f3 0%, #ffffff 75%)",
  },

  heroContent: {
    maxWidth: 650,
  },

  eyebrow: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "9px 14px",
    borderRadius: 30,
    background: "#e2f1e7",
    color: "#176b4a",
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 1.2,
  },

  heroTitle: {
    fontSize: "clamp(38px, 5vw, 64px)",
    lineHeight: 1.12,
    letterSpacing: -2,
    margin: "25px 0 18px",
    color: "#173d30",
  },

  heroHighlight: {
    color: "#20845b",
  },

  heroText: {
    maxWidth: 570,
    fontSize: 17,
    lineHeight: 1.8,
    color: "#63786d",
  },

  heroActions: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 14,
    marginTop: 30,
  },

  secondaryButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "14px 18px",
    border: "1px solid #d5e3d9",
    borderRadius: 10,
    color: "#176b4a",
    textDecoration: "none",
    fontWeight: 700,
  },

  heroNote: {
    display: "flex",
    alignItems: "center",
    gap: 9,
    marginTop: 28,
    color: "#648071",
    fontSize: 13,
  },

  heroVisual: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  visualCard: {
    width: "100%",
    maxWidth: 430,
    padding: 25,
    borderRadius: 22,
    background: "#ffffff",
    boxShadow: "0 25px 70px rgba(27, 83, 57, 0.13)",
    border: "1px solid #e8f0ea",
  },

  visualTop: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    paddingBottom: 20,
    borderBottom: "1px solid #edf1ee",
  },

  visualDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#9cc9aa",
  },

  visualLabel: {
    marginLeft: "auto",
    fontSize: 10,
    letterSpacing: 1,
    fontWeight: 800,
    color: "#81968a",
  },

  visualMain: {
    textAlign: "center",
    padding: "35px 10px 25px",
  },

  visualIcon: {
    width: 65,
    height: 65,
    margin: "0 auto 18px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    background: "#e5f3e9",
    color: "#176b4a",
  },

  visualGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 12,
  },
    dashboard: {
    padding: "65px 8%",
    background: "#f7faf8",
  },

  dashboardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 20,
    marginBottom: 30,
  },

  dashboardTitle: {
    fontSize: 30,
    margin: "10px 0",
  },

  mutedText: {
    color: "#718579",
    lineHeight: 1.6,
  },

  accountBadge: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: "10px 14px",
    borderRadius: 30,
    background: "#e5f4e9",
    color: "#176b4a",
    fontSize: 13,
    fontWeight: 700,
  },

  dashboardTabs: {
    display: "flex",
    gap: 10,
    borderBottom: "1px solid #dfe9e2",
    marginBottom: 25,
  },

  dashboardTab: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "13px 17px",
    border: "none",
    background: "transparent",
    color: "#718579",
    cursor: "pointer",
    fontWeight: 700,
  },

  activeDashboardTab: {
    color: "#176b4a",
    borderBottom: "3px solid #176b4a",
  },

  welcomePanel: {
    padding: 30,
    borderRadius: 18,
    background: "#fff",
    border: "1px solid #e6eee8",
  },

  welcomeIcon: {
    width: 55,
    height: 55,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 15,
    background: "#e5f3e9",
    color: "#176b4a",
  },

  dashboardCards: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    marginTop: 30,
  },

  dashboardCard: {
    padding: 22,
    border: "1px solid #e5eee7",
    borderRadius: 14,
    color: "#176b4a",
  },

  profileForm: {
    maxWidth: 600,
    padding: 25,
    borderRadius: 16,
    background: "#fff",
    border: "1px solid #e5eee7",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },

  label: {
    fontSize: 13,
    fontWeight: 700,
    color: "#365b49",
    marginTop: 8,
  },

  smallNote: {
    fontSize: 12,
    color: "#718579",
  },

  featuresSection: {
    padding: "85px 8%",
  },

  sectionHeading: {
    maxWidth: 650,
    margin: "0 auto 45px",
    textAlign: "center",
  },

  sectionEyebrow: {
    color: "#20845b",
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 1.5,
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 20,
  },

  featureCard: {
    position: "relative",
    padding: 25,
    border: "1px solid #e6eee8",
    borderRadius: 16,
    background: "#fff",
  },

  featureIcon: {
    width: 48,
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 13,
    background: "#e8f4eb",
    color: "#176b4a",
  },

  featureArrow: {
    display: "inline-flex",
    color: "#20845b",
    marginTop: 10,
  },

  aboutSection: {
    padding: "80px 8%",
    display: "grid",
    gridTemplateColumns: "1.2fr 0.8fr",
    gap: 50,
    alignItems: "center",
    background: "#f3f8f4",
  },

  aboutContent: {
    maxWidth: 650,
  },

  aboutPromise: {
    padding: 35,
    borderRadius: 20,
    background: "#176b4a",
    color: "#fff",
    textAlign: "center",
  },

  finalCta: {
    padding: "75px 8%",
    textAlign: "center",
    background: "#fff",
  },

  ctaButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    padding: "15px 22px",
    border: "none",
    borderRadius: 10,
    background: "#176b4a",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },

  footer: {
    padding: "35px 8%",
    textAlign: "center",
    background: "#123b2d",
    color: "#d8e9df",
  },

  footerLogo: {
    color: "#fff",
    fontSize: 27,
    fontWeight: 900,
    textDecoration: "none",
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 100,
    padding: 18,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(10, 35, 25, 0.65)",
    overflowY: "auto",
  },

  authModal: {
    position: "relative",
    width: "100%",
    maxWidth: 480,
    maxHeight: "90vh",
    overflowY: "auto",
    padding: 32,
    borderRadius: 18,
    background: "#fff",
    boxSizing: "border-box",
  },

  closeModal: {
    position: "absolute",
    top: 15,
    right: 15,
    border: "none",
    background: "transparent",
    color: "#567365",
    cursor: "pointer",
  },

  modalBrand: {
    color: "#176b4a",
    fontSize: 25,
    fontWeight: 900,
  },

  modalTitle: {
    margin: "20px 0 8px",
    color: "#173d30",
  },

  modalSubtitle: {
    color: "#718579",
    fontSize: 14,
    lineHeight: 1.6,
  },

  authForm: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    marginTop: 22,
  },

  passwordWrap: {
    position: "relative",
  },

  passwordToggle: {
    position: "absolute",
    right: 12,
    top: 12,
    border: "none",
    background: "transparent",
    color: "#718579",
    cursor: "pointer",
  },

  termsRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 9,
    margin: "12px 0",
    color: "#63786d",
    fontSize: 12,
    lineHeight: 1.5,
  },

  forgotButton: {
    alignSelf: "flex-end",
    border: "none",
    background: "transparent",
    color: "#176b4a",
    fontWeight: 700,
    cursor: "pointer",
  },

  authSwitch: {
    marginTop: 22,
    textAlign: "center",
    color: "#718579",
    fontSize: 13,
  },

  errorMessage: {
    padding: 12,
    marginTop: 15,
    borderRadius: 8,
    background: "#fff0ef",
    color: "#b42318",
    fontSize: 13,
  },

  successMessage: {
    padding: 12,
    marginTop: 15,
    borderRadius: 8,
    background: "#eaf7ee",
    color: "#176b4a",
    fontSize: 13,
  },
};

const globalStyles = `
  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: Arial, sans-serif;
  }

  button, input, select {
    font: inherit;
  }

  button:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  a {
    transition: opacity 0.2s ease;
  }

  a:hover {
    opacity: 0.8;
  }

  @media (max-width: 850px) {
    header > nav {
      display: none !important;
    }

    header > div {
      display: none !important;
    }

    header > button {
      display: block !important;
    }

    section#home {
      grid-template-columns: 1fr !important;
      padding: 65px 6% !important;
    }

    section#about {
      grid-template-columns: 1fr !important;
    }

    section#features > div:last-child {
      grid-template-columns: repeat(2, 1fr) !important;
    }

    section.dashboard {
      padding: 50px 6% !important;
    }
  }

  @media (max-width: 550px) {
    section#features > div:last-child {
      grid-template-columns: 1fr !important;
    }

    section#home {
      padding: 50px 6% !important;
    }

    section#home h1 {
      letter-spacing: -1px !important;
    }

    section.dashboard > div:nth-child(3) > div {
      grid-template-columns: 1fr !important;
    }

    .auth-modal {
      padding: 22px;
    }
  }
`;
