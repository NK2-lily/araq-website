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
  LogOut,
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  Globe,
  GraduationCap,
  Building2,
  HeartHandshake,
  Camera,
  Settings,
  Mail,
  Phone,
  ChevronRight,
  Wallet,
  Clock,
  Upload,
} from "lucide-react";

import { supabase } from "./lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

type AccountType =
  | "individual"
  | "student"
  | "business"
  | "service_provider"
  | "organisation";

type VerificationStatus =
  | "not_submitted"
  | "pending"
  | "verified"
  | "rejected";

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
  institution: string | null;
  faculty: string | null;
  department: string | null;
  academic_level: string | null;
  matric_number: string | null;
  campus_area: string | null;
  student_verification_status: VerificationStatus;
};

const accountTypes: {
  value: AccountType;
  label: string;
  description: string;
}[] = [
  {
    value: "individual",
    label: "Individual",
    description: "Explore, connect and discover opportunities.",
  },
  {
    value: "student",
    label: "Student",
    description: "Access student opportunities and campus services.",
  },
  {
    value: "business",
    label: "Business",
    description: "Promote your business and reach customers.",
  },
  {
    value: "service_provider",
    label: "Service Provider",
    description: "Showcase your skills and offer services.",
  },
  {
    value: "organisation",
    label: "Organisation",
    description: "Connect with people and publish opportunities.",
  },
];

const academicLevels = [
  "100 Level",
  "200 Level",
  "300 Level",
  "400 Level",
  "500 Level",
  "600 Level",
  "Postgraduate",
  "Other",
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
    text: "Find simple tasks and digital assignments.",
  },
  {
    icon: Search,
    title: "Surveys & Research",
    text: "Participate in surveys and research.",
  },
  {
    icon: Sparkles,
    title: "Campaigns & Testing",
    text: "Discover sponsored campaigns and product testing.",
  },
  {
    icon: CalendarDays,
    title: "Events & Programmes",
    text: "Find workshops, events and training.",
  },
  {
    icon: Store,
    title: "Businesses & Marketplace",
    text: "Discover businesses, products and services.",
  },
  {
    icon: MapPin,
    title: "Maps & Discovery",
    text: "Explore places and discover nearby services.",
  },
  {
    icon: Users,
    title: "Community & Connections",
    text: "Connect and interact with others.",
  },
  {
    icon: ShieldCheck,
    title: "ARAQ SecurePay",
    text: "Payment protection for eligible transactions.",
  },
  {
    icon: Sparkles,
    title: "ARAQ AI",
    text: "An intelligent assistant for everyday tasks.",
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
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const [profile, setProfile] = useState<Profile | null>(null);
  const [privateProfile, setPrivateProfile] =
    useState<PrivateProfile | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [authMode, setAuthMode] = useState<
    "login" | "signup" | "forgot" | "new-password"
  >("signup");

  const [showAuth, setShowAuth] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [editingProfile, setEditingProfile] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Account information
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [accountType, setAccountType] =
    useState<AccountType>("individual");

  // Location information
  const [country, setCountry] = useState("Nigeria");
  const [stateName, setStateName] = useState("");
  const [city, setCity] = useState("");

  // Student information
  const [institution, setInstitution] = useState("");
  const [faculty, setFaculty] = useState("");
  const [department, setDepartment] = useState("");
  const [academicLevel, setAcademicLevel] = useState("");
  const [matricNumber, setMatricNumber] = useState("");
  const [campusArea, setCampusArea] = useState("");

  // Business and organisation information
  const [entityName, setEntityName] = useState("");
  const [entityCategory, setEntityCategory] = useState("");
  const [entityDescription, setEntityDescription] = useState("");

  // Profile information
  const [bio, setBio] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  const [termsAccepted, setTermsAccepted] = useState(false);

  const [menuOpen, setMenuOpen] = useState(false);

  const isLoggedIn = Boolean(session?.user);

  const isStudent = accountType === "student";

  const isBusinessAccount =
    accountType === "business" ||
    accountType === "service_provider" ||
    accountType === "organisation";

  const resetMessages = () => {
    setError("");
    setSuccess("");
  };

  const resetRegistration = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setAccountType("individual");

    setCountry("Nigeria");
    setStateName("");
    setCity("");

    setInstitution("");
    setFaculty("");
    setDepartment("");
    setAcademicLevel("");
    setMatricNumber("");
    setCampusArea("");

    setEntityName("");
    setEntityCategory("");
    setEntityDescription("");

    setTermsAccepted(false);
    resetMessages();
  };

  const closeAuth = () => {
    setShowAuth(false);
    resetMessages();
  };
    // Load the user's profile and private information
  const loadUserData = async (currentUser: User) => {
    setLoading(true);

    try {
      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select("*")
          .eq("id", currentUser.id)
          .maybeSingle();

      if (profileError) throw profileError;

      if (profileData) {
        setProfile(profileData as Profile);
        setFullName(profileData.full_name || "");
        setAccountType(
          profileData.account_type || "individual"
        );
        setBio(profileData.bio || "");
        setAvatarUrl(profileData.avatar_url || "");
      }

      const { data: privateData, error: privateError } =
        await supabase
          .from("profile_private")
          .select("*")
          .eq("id", currentUser.id)
          .maybeSingle();

      if (privateError) throw privateError;

      if (privateData) {
        setPrivateProfile(privateData as PrivateProfile);

        setPhone(privateData.phone || "");
        setCountry(privateData.country || "Nigeria");
        setStateName(privateData.state || "");
        setCity(privateData.city || "");

        setInstitution(privateData.institution || "");
        setFaculty(privateData.faculty || "");
        setDepartment(privateData.department || "");
        setAcademicLevel(privateData.academic_level || "");
        setMatricNumber(privateData.matric_number || "");
        setCampusArea(privateData.campus_area || "");
      }
    } catch (err) {
      console.error("Profile loading error:", err);
      setError("Unable to load your profile. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  // Monitor authentication changes
  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, currentSession) => {
        if (!mounted) return;

        setSession(currentSession);
        setUser(currentSession?.user || null);

        if (event === "PASSWORD_RECOVERY") {
          setAuthMode("new-password");
          setShowAuth(true);
        }

        if (currentSession?.user) {
          void loadUserData(currentSession.user);
        } else {
          setProfile(null);
          setPrivateProfile(null);
          setLoading(false);
        }
      }
    );

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error("Session error:", error);
        setLoading(false);
        return;
      }

      setSession(data.session);
      setUser(data.session?.user || null);

      if (data.session?.user) {
        void loadUserData(data.session.user);
      } else {
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Keep the browser title updated
  useEffect(() => {
    document.title = "ARAQ — One Platform. Endless Possibilities.";
  }, []);
    // Create a new ARAQ account
  const handleSignup = async (event: FormEvent) => {
    event.preventDefault();
    resetMessages();

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError("Please complete all required personal details.");
      return;
    }

    if (!password || password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!country || !stateName.trim() || !city.trim()) {
      setError("Please complete your location details.");
      return;
    }

    if (isStudent) {
      if (
        !institution.trim() ||
        !faculty.trim() ||
        !department.trim() ||
        !academicLevel ||
        !matricNumber.trim()
      ) {
        setError("Please complete all required student details.");
        return;
      }
    }

    if (isBusinessAccount && !entityName.trim()) {
      setError("Please enter your business or organisation name.");
      return;
    }

    if (!termsAccepted) {
      setError("Please accept the Terms and Privacy Policy.");
      return;
    }

    setSaving(true);

    try {
      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: fullName.trim(),
              account_type: accountType,
              phone: phone.trim(),
              country,
              state: stateName.trim(),
              city: city.trim(),
              institution: institution.trim(),
              faculty: faculty.trim(),
              department: department.trim(),
              academic_level: academicLevel,
              matric_number: matricNumber.trim(),
              campus_area: campusArea.trim(),
              entity_name: entityName.trim(),
              entity_category: entityCategory.trim(),
              entity_description: entityDescription.trim(),
              terms_accepted: true,
            },
          },
        });

      if (signupError) throw signupError;

      if (data.session) {
        const { error: privateError } = await supabase
          .from("profile_private")
          .update({
            institution: institution.trim() || null,
            faculty: faculty.trim() || null,
            department: department.trim() || null,
            academic_level: academicLevel || null,
            matric_number: matricNumber.trim() || null,
            campus_area: campusArea.trim() || null,
          })
          .eq("id", data.user!.id);

        if (privateError) throw privateError;

        setSuccess("Your ARAQ account has been created!");
        await loadUserData(data.user!);
        setShowAuth(false);
      } else {
        setSuccess(
          "Registration successful! Please check your email and confirm your account before signing in."
        );
        setAuthMode("login");
      }

      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Sign in
  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    resetMessages();
    setSaving(true);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

      if (loginError) throw loginError;

      setSuccess("Welcome back to ARAQ!");
      setShowAuth(false);
      setPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to sign in. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Request password reset
  const handleForgotPassword = async (
    event: FormEvent
  ) => {
    event.preventDefault();
    resetMessages();
    setSaving(true);

    try {
      if (!email.trim()) {
        throw new Error("Please enter your email address.");
      }

      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(
          email.trim().toLowerCase(),
          {
            redirectTo: window.location.origin,
          }
        );

      if (resetError) throw resetError;

      setSuccess(
        "If an account exists with that email, a password reset link has been sent."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send the reset email."
      );
    } finally {
      setSaving(false);
    }
  };

  // Save a new password after recovery
  const handleNewPassword = async (
    event: FormEvent
  ) => {
    event.preventDefault();
    resetMessages();

    if (password.length < 8) {
      setError("Your new password must have at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

        setSaving(true);

    try {
      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: fullName.trim(),
              account_type: accountType,
              phone: phone.trim(),
              country,
              state: stateName.trim(),
              city: city.trim(),
              institution: institution.trim(),
              faculty: faculty.trim(),
              department: department.trim(),
              academic_level: academicLevel,
              matric_number: matricNumber.trim(),
              campus_area: campusArea.trim(),
              entity_name: entityName.trim(),
              entity_category: entityCategory.trim(),
              entity_description: entityDescription.trim(),
              terms_accepted: true,
            },
          },
        });

      if (signupError) throw signupError;

      setSuccess(
        "Registration successful! Please check your email to confirm your account."
      );
      setAuthMode("login");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Registration failed. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Save profile changes
  const handleSaveProfile = async (
    event: FormEvent
  ) => {
        // Save profile changes
  const handleSaveProfile = async (
    event: FormEvent
  ) => {
    event.preventDefault();
    resetMessages();

    if (!user) {
      setError("Please sign in first.");
      return;
    }

    if (!fullName.trim()) {
      setError("Your full name is required.");
      return;
    }

    if (accountType === "student") {
      if (
        !institution.trim() ||
        !faculty.trim() ||
        !department.trim() ||
        !academicLevel ||
        !matricNumber.trim()
      ) {
        setError("Please complete your student information.");
        return;
      }
    }

    setSaving(true);

    try {
      // Update public profile information
      const { error: profileError } = await supabase
        .from("profiles")
        .update({
          full_name: fullName.trim(),
          bio: bio.trim() || null,
          avatar_url: avatarUrl.trim() || null,
          account_type: accountType,
        })
        .eq("id", user.id);

      if (profileError) throw profileError;

      // Update private personal and academic information
      const { error: privateError } = await supabase
        .from("profile_private")
        .upsert(
          {
            id: user.id,
            phone: phone.trim(),
            country: country.trim(),
            state: stateName.trim(),
            city: city.trim(),
            institution: institution.trim() || null,
            faculty: faculty.trim() || null,
            department: department.trim() || null,
            academic_level: academicLevel || null,
            matric_number: matricNumber.trim() || null,
            campus_area: campusArea.trim() || null,
          },
          { onConflict: "id" }
        );

      if (privateError) throw privateError;

      setSuccess("Your profile has been updated successfully.");

      await loadUserData(user);

      setEditingProfile(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save your profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // Sign out
  const handleLogout = async () => {
    resetMessages();

    const { error: logoutError } = await supabase.auth.signOut();

    if (logoutError) {
      setError("Unable to sign out. Please try again.");
      return;
    }

    setProfile(null);
    setPrivateProfile(null);
    setShowAuth(false);
    setActiveSection("home");
    resetRegistration();
    setSuccess("You have signed out successfully.");
  };

  // Display student verification status
  const getVerificationLabel = (
    status?: VerificationStatus
  ) => {
    switch (status) {
      case "pending":
        return "Verification Pending";
      case "verified":
        return "Verified Student";
      case "rejected":
        return "Verification Rejected";
      default:
        return "Not Submitted";
    }
  };

  const getVerificationColor = (
    status?: VerificationStatus
    ) => {
    switch (status) {
      case "verified":
        return "#16834a";
      case "pending":
        return "#b7791f";
      case "rejected":
        return "#c0392b";
      default:
        return "#64748b";
    }
  };

  // Open account registration
  const openSignup = () => {
    resetRegistration();
    setAuthMode("signup");
    setShowAuth(true);
  };

  // Open sign-in
  const openLogin = () => {
    resetMessages();
    setAuthMode("login");
    setShowAuth(true);
  };
      return (
    <div style={styles.app}>
      <header style={styles.header}>
        <a href="#home" style={styles.brand}>
          <img
            src="/araq%20logo.jpg"
            alt="ARAQ"
            style={styles.logo}
          />
        </a>

        <nav style={styles.desktopNav}>
          <a href="#home">Home</a>
          <a href="#features">Explore</a>
          <a href="#about">About</a>
        </nav>

        <div style={styles.headerActions}>
          {isLoggedIn ? (
            <>
              <button
                style={styles.outlineButton}
                onClick={() => setActiveSection("profile")}
              >
                <UserRound size={17} /> My Profile
              </button>
              <button
                style={styles.iconButton}
                onClick={handleLogout}
                aria-label="Sign out"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <button style={styles.textButton} onClick={openLogin}>
                Log in
              </button>
              <button style={styles.headerButton} onClick={openSignup}>
                Join ARAQ <ArrowRight size={16} />
              </button>
            </>
          )}

          <button
            style={styles.mobileMenuButton}
            onClick={() => setMobileNav(!mobileNav)}
            aria-label="Toggle navigation"
          >
            {mobileNav ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {mobileNav && (
        <nav style={styles.mobileNav}>
          <a href="#home" onClick={() => setMobileNav(false)}>Home</a>
          <a href="#features" onClick={() => setMobileNav(false)}>Explore</a>
          <a href="#about" onClick={() => setMobileNav(false)}>About</a>
          {!isLoggedIn && (
            <button onClick={openSignup}>Create account</button>
          )}
        </nav>
      )}

      {error && (
        <div style={styles.errorBanner}>
          {error}
          <button onClick={() => setError("")}><X size={16} /></button>
        </div>
      )}

      {success && (
        <div style={styles.successBanner}>
          {success}
          <button onClick={() => setSuccess("")}><X size={16} /></button>
        </div>
      )}

      {isLoggedIn && profile ? (
        <main style={styles.dashboard}>
          <div style={styles.dashboardHeading}>
            <div>
              <span style={styles.eyebrow}>YOUR ARAQ SPACE</span>
              <h1>Hello, {profile.full_name}!</h1>
              <p>Welcome to your all-round digital ecosystem.</p>
            </div>
            <button
              style={styles.primaryButton}
              onClick={() => {
                setEditingProfile(true);
                setActiveSection("profile");
              }}
            >
              <Settings size={17} /> Edit profile
            </button>
          </div>

          <div style={styles.dashboardNav}>
            <button onClick={() => setActiveSection("home")}>Overview</button>
            <button onClick={() => setActiveSection("profile")}>My Profile</button>
          </div>

          {activeSection === "profile" ? (
            <section style={styles.profileCard}>
              <h2>My Profile</h2>

              {!editingProfile ? (
                <>
                  <div style={styles.profileIdentity}>
                    <div style={styles.avatar}>
                      {profile.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3>{profile.full_name}</h3>
                      <p>
                        {accountTypes.find(
                          (item) => item.value === profile.account_type
                        )?.label}
                      </p>
                    </div>
                  </div>

                  <p>{profile.bio || "No biography added yet."}</p>

                  {profile.account_type === "student" && (
                    <div style={styles.studentDetails}>
                      <h3>Academic Information</h3>
                      <p>Institution: {privateProfile?.institution || "Not added"}</p>
                      <p>Faculty: {privateProfile?.faculty || "Not added"}</p>
                      <p>Department: {privateProfile?.department || "Not added"}</p>
                      <p>Level: {privateProfile?.academic_level || "Not added"}</p>
                      <p>
                        Student verification:{" "}
                        <span
                          style={{
                            color: getVerificationColor(
                              privateProfile?.student_verification_status
                            ),
                          }}
                        >
                          {getVerificationLabel(
                            privateProfile?.student_verification_status
                          )}
                        </span>
                      </p>
                      <p style={styles.privateNotice}>
                        Your matriculation number and contact details are private.
                      </p>
                    </div>
                  )}

                  <button
                    style={styles.primaryButton}
                    onClick={() => setEditingProfile(true)}
                  >
                    Edit my information
                  </button>
                </>
              ) : (
                <form onSubmit={handleSaveProfile} style={styles.form}>
                  <h3>Personal Information</h3>

                  <label>Full name *</label>
                  <input
                    style={inputStyle}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />

                  <label>Phone number *</label>
                  <input
                    style={inputStyle}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />

                  <label>Country *</label>
                  <input
                    style={inputStyle}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />

                  <label>State *</label>
                  <input
                    style={inputStyle}
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    required
                  />

                  <label>City *</label>
                  <input
                    style={inputStyle}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />

                  <label>About me</label>
                  <textarea
                    style={inputStyle}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                  />

                  {profile.account_type === "student" && (
                    <>
                      <h3>Academic Information</h3>

                      <label>Institution *</label>
                      <input
                        style={inputStyle}
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        required
                      />

                      <label>Faculty / School *</label>
                      <input
                        style={inputStyle}
                        value={faculty}
                        onChange={(e) => setFaculty(e.target.value)}
                        required
                      />

                      <label>Department *</label>
                      <input
                        style={inputStyle}
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        required
                      />

                      <label>Academic level *</label>
                      <select
                        style={inputStyle}
                        value={academicLevel}
                        onChange={(e) => setAcademicLevel(e.target.value)}
                        required
                      >
                        <option value="">Select level</option>
                        {academicLevels.map((level) => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>

                      <label>Matriculation number *</label>
                      <input
                        style={inputStyle}
                        value={matricNumber}
                        onChange={(e) => setMatricNumber(e.target.value)}
                        required
                      />

                      <label>Campus / Residential area (optional)</label>
                      <input
                        style={inputStyle}
                        value={campusArea}
                        onChange={(e) => setCampusArea(e.target.value)}
                      />

                      <p style={styles.privateNotice}>
                        Your matriculation number is private. No physical ID card is required.
                      </p>
                    </>
                  )}

                  <button
                    type="submit"
                    style={styles.primaryButton}
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save changes"}
                  </button>

                  <button
                    type="button"
                    style={styles.outlineButton}
                    onClick={() => setEditingProfile(false)}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </section>
          ) : (
            <section style={styles.dashboardWelcome}>
              <h2>Your digital ecosystem starts here.</h2>
              <p>
                Discover opportunities, businesses, services, events and
                useful connections.
              </p>
              <button
                style={styles.primaryButton}
                onClick={() => setActiveSection("profile")}
              >
                Complete your profile <ArrowRight size={17} />
              </button>
            </section>
          )}
        </main>
      ) : (
        <main>
          <section id="home" style={styles.hero}>
            <div style={styles.heroContent}>
              <span style={styles.eyebrow}>ONE DIGITAL ECOSYSTEM</span>
              <h1>
                One Platform.
                <br />
                <span>Endless Possibilities.</span>
              </h1>
              <p>
                Discover opportunities, connect with people, explore
                businesses and services, and do more with ARAQ.
              </p>

              <div style={styles.heroButtons}>
                <button style={styles.primaryButton} onClick={openSignup}>
                  Get Started <ArrowRight size={18} />
                </button>
                <button style={styles.outlineButton} onClick={openLogin}>
                  Sign in
                </button>
              </div>
            </div>
          </section>

          <section id="features" style={styles.featuresSection}>
            <div style={styles.sectionHeading}>
              <span style={styles.eyebrow}>EXPLORE ARAQ</span>
              <h2>Everything connected in one place.</h2>
              <p>Discover what you can do with ARAQ.</p>
            </div>

            <div style={styles.featureGrid}>
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.title} style={styles.featureCard}>
                    <div style={styles.featureIcon}>
                      <Icon size={23} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="about" style={styles.aboutSection}>
            <span style={styles.eyebrow}>ABOUT ARAQ</span>
            <h2>More possibilities. Fewer limitations.</h2>
            <p>
              ARAQ brings individuals, students, businesses, service
              providers and organisations into one connected digital
              ecosystem.
            </p>
            <button style={styles.primaryButton} onClick={openSignup}>
              Join ARAQ <ArrowRight size={17} />
            </button>
          </section>
        </main>
      )}

      <footer style={styles.footer}>
        <img
          src="/araq%20logo.jpg"
          alt="ARAQ"
          style={styles.footerLogo}
        />
        <p>One Platform. Endless Possibilities.</p>
        <span>© {new Date().getFullYear()} ARAQ. All rights reserved.</span>
      </footer>
        return (
    <div style={styles.app}>
      <header style={styles.header}>
        <a href="#home" style={styles.brand}>
          <img
            src="/araq%20logo.jpg"
            alt="ARAQ"
            style={styles.logo}
          />
        </a>

        <nav style={styles.desktopNav}>
          <a href="#home">Home</a>
          <a href="#features">Explore</a>
          <a href="#about">About</a>
        </nav>

        <div style={styles.headerActions}>
          {isLoggedIn ? (
            <>
              <button
                style={styles.outlineButton}
                onClick={() => setActiveSection("profile")}
              >
                <UserRound size={17} /> My Profile
              </button>
              <button
                style={styles.iconButton}
                onClick={handleLogout}
                aria-label="Sign out"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <button style={styles.textButton} onClick={openLogin}>
                Log in
              </button>
              <button style={styles.headerButton} onClick={openSignup}>
                Join ARAQ <ArrowRight size={16} />
              </button>
            </>
          )}

          <button
            style={styles.mobileMenuButton}
            onClick={() => setMobileNav(!mobileNav)}
            aria-label="Toggle navigation"
          >
            {mobileNav ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {mobileNav && (
        <nav style={styles.mobileNav}>
          <a href="#home" onClick={() => setMobileNav(false)}>Home</a>
          <a href="#features" onClick={() => setMobileNav(false)}>Explore</a>
          <a href="#about" onClick={() => setMobileNav(false)}>About</a>
          {!isLoggedIn && (
            <button onClick={openSignup}>Create account</button>
          )}
        </nav>
      )}

      {error && (
        <div style={styles.errorBanner}>
          {error}
          <button onClick={() => setError("")}><X size={16} /></button>
        </div>
      )}

      {success && (
        <div style={styles.successBanner}>
          {success}
          <button onClick={() => setSuccess("")}><X size={16} /></button>
        </div>
      )}

      {isLoggedIn && profile ? (
        <main style={styles.dashboard}>
          <div style={styles.dashboardHeading}>
            <div>
              <span style={styles.eyebrow}>YOUR ARAQ SPACE</span>
              <h1>Hello, {profile.full_name}!</h1>
              <p>Welcome to your all-round digital ecosystem.</p>
            </div>
            <button
              style={styles.primaryButton}
              onClick={() => {
                setEditingProfile(true);
                setActiveSection("profile");
              }}
            >
              <Settings size={17} /> Edit profile
            </button>
          </div>

          <div style={styles.dashboardNav}>
            <button onClick={() => setActiveSection("home")}>Overview</button>
            <button onClick={() => setActiveSection("profile")}>My Profile</button>
          </div>

          {activeSection === "profile" ? (
            <section style={styles.profileCard}>
              <h2>My Profile</h2>

              {!editingProfile ? (
                <>
                  <div style={styles.profileIdentity}>
                    <div style={styles.avatar}>
                      {profile.full_name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3>{profile.full_name}</h3>
                      <p>
                        {accountTypes.find(
                          (item) => item.value === profile.account_type
                        )?.label}
                      </p>
                    </div>
                  </div>

                  <p>{profile.bio || "No biography added yet."}</p>

                  {profile.account_type === "student" && (
                    <div style={styles.studentDetails}>
                      <h3>Academic Information</h3>
                      <p>Institution: {privateProfile?.institution || "Not added"}</p>
                      <p>Faculty: {privateProfile?.faculty || "Not added"}</p>
                      <p>Department: {privateProfile?.department || "Not added"}</p>
                      <p>Level: {privateProfile?.academic_level || "Not added"}</p>
                      <p>
                        Student verification:{" "}
                        <span
                          style={{
                            color: getVerificationColor(
                              privateProfile?.student_verification_status
                            ),
                          }}
                        >
                          {getVerificationLabel(
                            privateProfile?.student_verification_status
                          )}
                        </span>
                      </p>
                      <p style={styles.privateNotice}>
                        Your matriculation number and contact details are private.
                      </p>
                    </div>
                  )}

                  <button
                    style={styles.primaryButton}
                    onClick={() => setEditingProfile(true)}
                  >
                    Edit my information
                  </button>
                </>
              ) : (
                <form onSubmit={handleSaveProfile} style={styles.form}>
                  <h3>Personal Information</h3>

                  <label>Full name *</label>
                  <input
                    style={inputStyle}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />

                  <label>Phone number *</label>
                  <input
                    style={inputStyle}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />

                  <label>Country *</label>
                  <input
                    style={inputStyle}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    required
                  />

                  <label>State *</label>
                  <input
                    style={inputStyle}
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    required
                  />

                  <label>City *</label>
                  <input
                    style={inputStyle}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />

                  <label>About me</label>
                  <textarea
                    style={inputStyle}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                  />

                  {profile.account_type === "student" && (
                    <>
                      <h3>Academic Information</h3>

                      <label>Institution *</label>
                      <input
                        style={inputStyle}
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        required
                      />

                      <label>Faculty / School *</label>
                      <input
                        style={inputStyle}
                        value={faculty}
                        onChange={(e) => setFaculty(e.target.value)}
                        required
                      />

                      <label>Department *</label>
                      <input
                        style={inputStyle}
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        required
                      />

                      <label>Academic level *</label>
                      <select
                        style={inputStyle}
                        value={academicLevel}
                        onChange={(e) => setAcademicLevel(e.target.value)}
                        required
                      >
                        <option value="">Select level</option>
                        {academicLevels.map((level) => (
                          <option key={level} value={level}>{level}</option>
                        ))}
                      </select>

                      <label>Matriculation number *</label>
                      <input
                        style={inputStyle}
                        value={matricNumber}
                        onChange={(e) => setMatricNumber(e.target.value)}
                        required
                      />

                      <label>Campus / Residential area (optional)</label>
                      <input
                        style={inputStyle}
                        value={campusArea}
                        onChange={(e) => setCampusArea(e.target.value)}
                      />

                      <p style={styles.privateNotice}>
                        Your matriculation number is private. No physical ID card is required.
                      </p>
                    </>
                  )}

                  <button
                    type="submit"
                    style={styles.primaryButton}
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save changes"}
                  </button>

                  <button
                    type="button"
                    style={styles.outlineButton}
                    onClick={() => setEditingProfile(false)}
                  >
                    Cancel
                  </button>
                </form>
              )}
            </section>
          ) : (
            <section style={styles.dashboardWelcome}>
              <h2>Your digital ecosystem starts here.</h2>
              <p>
                Discover opportunities, businesses, services, events and
                useful connections.
              </p>
              <button
                style={styles.primaryButton}
                onClick={() => setActiveSection("profile")}
              >
                Complete your profile <ArrowRight size={17} />
              </button>
            </section>
          )}
        </main>
      ) : (
        <main>
          <section id="home" style={styles.hero}>
            <div style={styles.heroContent}>
              <span style={styles.eyebrow}>ONE DIGITAL ECOSYSTEM</span>
              <h1>
                One Platform.
                <br />
                <span>Endless Possibilities.</span>
              </h1>
              <p>
                Discover opportunities, connect with people, explore
                businesses and services, and do more with ARAQ.
              </p>

              <div style={styles.heroButtons}>
                <button style={styles.primaryButton} onClick={openSignup}>
                  Get Started <ArrowRight size={18} />
                </button>
                <button style={styles.outlineButton} onClick={openLogin}>
                  Sign in
                </button>
              </div>
            </div>
          </section>

          <section id="features" style={styles.featuresSection}>
            <div style={styles.sectionHeading}>
              <span style={styles.eyebrow}>EXPLORE ARAQ</span>
              <h2>Everything connected in one place.</h2>
              <p>Discover what you can do with ARAQ.</p>
            </div>

            <div style={styles.featureGrid}>
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article key={feature.title} style={styles.featureCard}>
                    <div style={styles.featureIcon}>
                      <Icon size={23} />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.text}</p>
                  </article>
                );
              })}
            </div>
          </section>

          <section id="about" style={styles.aboutSection}>
            <span style={styles.eyebrow}>ABOUT ARAQ</span>
            <h2>More possibilities. Fewer limitations.</h2>
            <p>
              ARAQ brings individuals, students, businesses, service
              providers and organisations into one connected digital
              ecosystem.
            </p>
            <button style={styles.primaryButton} onClick={openSignup}>
              Join ARAQ <ArrowRight size={17} />
            </button>
          </section>
        </main>
      )}

      <footer style={styles.footer}>
        <img
          src="/araq%20logo.jpg"
          alt="ARAQ"
          style={styles.footerLogo}
        />
        <p>One Platform. Endless Possibilities.</p>
        <span>© {new Date().getFullYear()} ARAQ. All rights reserved.</span>
      </footer>
            {showAuth && (
        <div style={styles.modalOverlay}>
          <div style={styles.authModal}>
            <button
              style={styles.modalClose}
              onClick={closeAuth}
              aria-label="Close"
            >
              <X size={22} />
            </button>

            <div style={styles.authHeading}>
              <span style={styles.eyebrow}>WELCOME TO ARAQ</span>

              <h2>
                {authMode === "signup"
                  ? "Create your account"
                  : authMode === "forgot"
                  ? "Reset your password"
                  : authMode === "new-password"
                  ? "Create a new password"
                  : "Welcome back"}
              </h2>

              <p>
                {authMode === "signup"
                  ? "Join a connected world of opportunities and possibilities."
                  : authMode === "forgot"
                  ? "Enter your email address to receive a reset link."
                  : authMode === "new-password"
                  ? "Choose a secure password for your account."
                  : "Sign in to continue to your ARAQ account."}
              </p>
            </div>

            {authMode === "signup" && (
              <form onSubmit={handleSignup} style={styles.form}>
                <h3>Choose your account type</h3>

                <div style={styles.accountTypeGrid}>
                  {accountTypes.map((type) => (
                    <button
                      key={type.value}
                      type="button"
                      onClick={() => setAccountType(type.value)}
                      style={{
                        ...styles.accountTypeCard,
                        border:
                          accountType === type.value
                            ? "2px solid #176b4a"
                            : "1px solid #dce4e0",
                        background:
                          accountType === type.value
                            ? "#edf7f1"
                            : "#fff",
                      }}
                    >
                      <strong>{type.label}</strong>
                      <small>{type.description}</small>
                    </button>
                  ))}
                </div>

                <h3>Personal Information</h3>

                <label>Full name *</label>
                <input
                  style={inputStyle}
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />

                <label>Email address *</label>
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label>Phone number *</label>
                <input
                  style={inputStyle}
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />

                <label>Profile picture URL (optional)</label>
                <input
                  style={inputStyle}
                  type="url"
                  placeholder="Add a link to your profile picture"
                  value={avatarUrl}
                  onChange={(e) => setAvatarUrl(e.target.value)}
                />

                <h3>Location Information</h3>

                <label>Country *</label>
                <input
                  style={inputStyle}
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  required
                />

                <label>State *</label>
                <input
                  style={inputStyle}
                  placeholder="Enter your state"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  required
                />

                <label>City *</label>
                <input
                  style={inputStyle}
                  placeholder="Enter your city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />

                {isStudent && (
                  <>
                    <h3>Student Information</h3>

                    <label>Institution / University *</label>
                    <input
                      style={inputStyle}
                      placeholder="Enter your institution"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      required
                    />

                    <label>Faculty / School *</label>
                    <input
                      style={inputStyle}
                      placeholder="Enter your faculty or school"
                      value={faculty}
                      onChange={(e) => setFaculty(e.target.value)}
                      required
                    />

                    <label>Department *</label>
                    <input
                      style={inputStyle}
                      placeholder="Enter your department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      required
                    />

                    <label>Academic level *</label>
                    <select
                      style={inputStyle}
                      value={academicLevel}
                      onChange={(e) => setAcademicLevel(e.target.value)}
                      required
                    >
                      <option value="">Select your level</option>
                      {academicLevels.map((level) => (
                        <option key={level} value={level}>
                          {level}
                        </option>
                      ))}
                    </select>

                    <label>Matriculation number *</label>
                    <input
                      style={inputStyle}
                      placeholder="Enter your matric number"
                      value={matricNumber}
                      onChange={(e) => setMatricNumber(e.target.value)}
                      required
                    />

                    <label>Campus / Residential area (optional)</label>
                    <input
                      style={inputStyle}
                      placeholder="e.g. FUTO Umuchima"
                      value={campusArea}
                      onChange={(e) => setCampusArea(e.target.value)}
                    />

                    <p style={styles.privateNotice}>
                      Your matriculation number is private. You do not need
                      to upload a physical student ID card.
                    </p>
                  </>
                )}

                {isBusinessAccount && (
                  <>
                    <h3>Business / Organisation Information</h3>

                    <label>
                      {accountType === "business"
                        ? "Business name *"
                        : accountType === "service_provider"
                        ? "Professional / Service name *"
                        : "Organisation name *"}
                    </label>

                    <input
                      style={inputStyle}
                      placeholder="Enter your name"
                      value={entityName}
                      onChange={(e) => setEntityName(e.target.value)}
                      required
                    />

                    <label>Category</label>
                    <input
                      style={inputStyle}
                      placeholder="Enter your category"
                      value={entityCategory}
                      onChange={(e) => setEntityCategory(e.target.value)}
                    />

                    <label>Description</label>
                    <textarea
                      style={inputStyle}
                      placeholder="Tell people about what you do"
                      rows={3}
                      value={entityDescription}
                      onChange={(e) =>
                        setEntityDescription(e.target.value)
                      }
                    />
                  </>
                )}

                <h3>Security</h3>

                <label>Password *</label>
                <div style={styles.passwordWrapper}>
                  <input
                    style={inputStyle}
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    style={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <label>Confirm password *</label>
                <div style={styles.passwordWrapper}>
                  <input
                    style={inputStyle}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Enter your password again"
                    value={confirmPassword}
                    onChange={(e) =>
                      setConfirmPassword(e.target.value)
                    }
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    style={styles.passwordToggle}
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}
                  </button>
                </div>

                <label style={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                  />
                  <span>
                    I agree to ARAQ's Terms of Service and Privacy Policy.
                  </span>
                </label>

                <button
                  type="submit"
                  style={styles.primaryButton}
                  disabled={saving}
                >
                  {saving ? "Creating account..." : "Create ARAQ account"}
                  {!saving && <ArrowRight size={17} />}
                </button>

                <p style={styles.authSwitch}>
                  Already have an account?{" "}
                  <button type="button" onClick={openLogin}>
                    Sign in
                  </button>
                </p>
              </form>
            )}

            {authMode === "login" && (
              <form onSubmit={handleLogin} style={styles.form}>
                <label>Email address</label>
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <label>Password</label>
                <div style={styles.passwordWrapper}>
                  <input
                    style={inputStyle}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    style={styles.passwordToggle}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                <button
                  type="button"
                  style={styles.forgotButton}
                  onClick={() => {
                    resetMessages();
                    setAuthMode("forgot");
                  }}
                >
                  Forgot password?
                </button>

                <button
                  type="submit"
                  style={styles.primaryButton}
                  disabled={saving}
                >
                  {saving ? "Signing in..." : "Sign in"}
                  {!saving && <ArrowRight size={17} />}
                </button>

                <p style={styles.authSwitch}>
                  New to ARAQ?{" "}
                  <button type="button" onClick={() => {
                    resetRegistration();
                    setAuthMode("signup");
                  }}>
                    Create an account
                  </button>
                </p>
              </form>
            )}

            {authMode === "forgot" && (
              <form onSubmit={handleForgotPassword} style={styles.form}>
                <label>Email address</label>
                <input
                  style={inputStyle}
                  type="email"
                  placeholder="Enter your registered email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  style={styles.primaryButton}
                  disabled={saving}
                >
                  {saving ? "Sending..." : "Send reset link"}
                </button>

                <p style={styles.authSwitch}>
                  Remembered your password?{" "}
                  <button type="button" onClick={openLogin}>
                    Sign in
                  </button>
                </p>
              </form>
            )}

            {authMode === "new-password" && (
              <form onSubmit={handleNewPassword} style={styles.form}>
                <label>New password</label>
                <input
                  style={inputStyle}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <label>Confirm new password</label>
                <input
                  style={inputStyle}
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="submit"
                  style={styles.primaryButton}
                  disabled={saving}
                >
                  {saving ? "Updating..." : "Update password"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
      const styles: Record<string, CSSProperties> = {
  app: {
    minHeight: "100vh",
    background: "#f7faf8",
    color: "#173d30",
    fontFamily: "Arial, sans-serif",
    overflowX: "hidden",
  },

  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 6%",
    background: "#ffffff",
    borderBottom: "1px solid #e6eee9",
    position: "sticky",
    top: 0,
    zIndex: 20,
    gap: 20,
  },

  brand: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
  },

  logo: {
    width: 145,
    maxHeight: 65,
    objectFit: "contain",
  },

  desktopNav: {
    display: "flex",
    alignItems: "center",
    gap: 30,
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: 12,
  },

  desktopLink: {
    color: "#315b49",
    textDecoration: "none",
  },

  textButton: {
    border: "none",
    background: "transparent",
    color: "#176b4a",
    fontWeight: 700,
    cursor: "pointer",
    padding: 10,
  },

  headerButton: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "none",
    borderRadius: 9,
    background: "#176b4a",
    color: "#fff",
    padding: "12px 17px",
    fontWeight: 700,
    cursor: "pointer",
  },

  primaryButton: {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 9,
    border: "none",
    borderRadius: 10,
    background: "#176b4a",
    color: "#fff",
    padding: "13px 19px",
    fontSize: 14,
    fontWeight: 700,
    cursor: "pointer",
  },

  outlineButton: {
    display: "inline-flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    border: "1px solid #176b4a",
    borderRadius: 10,
    background: "#fff",
    color: "#176b4a",
    padding: "12px 17px",
    fontWeight: 700,
    cursor: "pointer",
  },

  iconButton: {
    border: "none",
    background: "#edf7f1",
    color: "#176b4a",
    borderRadius: 9,
    padding: 11,
    cursor: "pointer",
  },

  mobileMenuButton: {
    display: "none",
    border: "none",
    background: "transparent",
    color: "#176b4a",
    cursor: "pointer",
  },

  mobileNav: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: 20,
    background: "#fff",
    borderBottom: "1px solid #e6eee9",
  },

  errorBanner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    background: "#fff0f0",
    color: "#b42318",
    padding: "13px 6%",
    fontSize: 14,
  },

  successBanner: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    background: "#eaf8ef",
    color: "#176b4a",
    padding: "13px 6%",
    fontSize: 14,
  },

  eyebrow: {
    display: "inline-block",
    color: "#16845a",
    fontSize: 11,
    fontWeight: 800,
    letterSpacing: 2,
    marginBottom: 12,
  },

  hero: {
    minHeight: 510,
    display: "flex",
    alignItems: "center",
    padding: "75px 9%",
    background: "linear-gradient(120deg, #edf8f1, #ffffff)",
  },

  heroContent: {
    maxWidth: 720,
  },

  heroButtons: {
    display: "flex",
    flexWrap: "wrap",
    gap: 13,
    marginTop: 28,
  },

  featuresSection: {
    padding: "80px 7%",
    background: "#fff",
  },

  sectionHeading: {
    textAlign: "center",
    maxWidth: 650,
    margin: "0 auto 42px",
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20,
    maxWidth: 1150,
    margin: "0 auto",
  },

  featureCard: {
    background: "#fff",
    border: "1px solid #e5eee8",
    borderRadius: 15,
    padding: 24,
    boxShadow: "0 5px 20px rgba(23, 61, 48, 0.04)",
  },

  featureIcon: {
    width: 48,
    height: 48,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#eaf6ef",
    color: "#176b4a",
    borderRadius: 12,
    marginBottom: 17,
  },

  aboutSection: {
    padding: "80px 9%",
    textAlign: "center",
    background: "#edf7f1",
  },

  footer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 9,
    padding: "35px 20px",
    background: "#123d2d",
    color: "#fff",
    textAlign: "center",
    fontSize: 13,
  },

  footerLogo: {
    width: 125,
    maxHeight: 65,
    objectFit: "contain",
    background: "#fff",
    borderRadius: 8,
    padding: 5,
  },

  dashboard: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "45px 6%",
    minHeight: "70vh",
  },

  dashboardHeading: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 20,
    marginBottom: 30,
  },

  dashboardNav: {
    display: "flex",
    gap: 12,
    borderBottom: "1px solid #dce8e0",
    paddingBottom: 15,
    marginBottom: 25,
  },

  dashboardWelcome: {
    background: "#fff",
    border: "1px solid #e3ece6",
    borderRadius: 16,
    padding: 35,
    marginTop: 20,
  },

  profileCard: {
    background: "#fff",
    border: "1px solid #e3ece6",
    borderRadius: 16,
    padding: 28,
    maxWidth: 750,
  },

  profileIdentity: {
    display: "flex",
    alignItems: "center",
    gap: 15,
    margin: "22px 0",
  },

  avatar: {
    width: 58,
    height: 58,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    background: "#176b4a",
    color: "#fff",
    fontSize: 23,
    fontWeight: 700,
  },

  studentDetails: {
    background: "#f3f8f5",
    borderRadius: 12,
    padding: 18,
    margin: "20px 0",
    lineHeight: 1.8,
  },

  privateNotice: {
    background: "#edf7f1",
    color: "#176b4a",
    padding: 12,
    borderRadius: 8,
    fontSize: 12,
    lineHeight: 1.6,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
    marginTop: 20,
  },

  modalOverlay: {
    position: "fixed",
    inset: 0,
    zIndex: 100,
    background: "rgba(8, 30, 20, 0.65)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    overflowY: "auto",
  },

  authModal: {
    position: "relative",
    background: "#fff",
    width: "100%",
    maxWidth: 570,
    maxHeight: "94vh",
    overflowY: "auto",
    borderRadius: 18,
    padding: "30px 25px",
    boxSizing: "border-box",
  },

  modalClose: {
    position: "absolute",
    top: 17,
    right: 17,
    border: "none",
    background: "transparent",
    color: "#456456",
    cursor: "pointer",
  },

  authHeading: {
    paddingRight: 25,
    marginBottom: 20,
  },

  accountTypeGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: 10,
  },

  accountTypeCard: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 7,
    padding: 13,
    borderRadius: 10,
    textAlign: "left",
    cursor: "pointer",
    color: "#173d30",
  },

  passwordWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },

  passwordToggle: {
    position: "absolute",
    right: 12,
    border: "none",
    background: "transparent",
    color: "#567365",
    cursor: "pointer",
  },

  checkboxLabel: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    fontSize: 13,
    lineHeight: 1.5,
    margin: "8px 0",
  },

  authSwitch: {
    textAlign: "center",
    fontSize: 13,
    color: "#526b5e",
  },

  forgotButton: {
    alignSelf: "flex-end",
    border: "none",
    background: "transparent",
    color: "#176b4a",
    fontWeight: 700,
    cursor: "pointer",
  },
};
      
