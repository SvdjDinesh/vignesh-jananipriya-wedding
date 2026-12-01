import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  Lock,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

const LOCAL_STORAGE_KEY = "aarav_kavya_rsvps";
const SUPABASE_URL = "https://jedxefgwzkfziyicpycc.supabase.co".replace(/\/$/, "");
const SUPABASE_KEY = "sb_publishable_kipeKpImdawDNx4p8_HH0w_kwlgXl_p";
const SESSION_KEY = "wedding_admin_session";

const MEAL_LABELS = {
  breakfast: "Breakfast only",
  lunch: "Lunch only",
  both: "Breakfast & lunch",
};

const readLocalRsvps = () => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const isSupabaseConfigured = !!(SUPABASE_URL && SUPABASE_KEY);

const signIn = async (email, password) => {
  if (!SUPABASE_URL) throw new Error("Supabase is not configured.");
  const response = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await response.json();
  if (!response.ok || !data.access_token) {
    throw new Error(
      data.error_description || data.msg || "Incorrect email or password."
    );
  }
  return { accessToken: data.access_token, email: data.user?.email || email };
};

const fetchRsvps = async (accessToken) => {
  if (!SUPABASE_URL) return readLocalRsvps();
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/rsvps?select=id,guest_name,adults,kids,meal_attendance,created_at&order=created_at.desc`,
    { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${accessToken}` } }
  );
  if (!response.ok) {
    throw response.status === 401
      ? new Error("Your session has expired. Please sign in again.")
      : new Error("Unable to load RSVPs. Check admin access in Supabase.");
  }
  return (await response.json()).map((row) => ({
    id: row.id,
    name: row.guest_name,
    adults: row.adults,
    kids: row.kids,
    mealAttendance: row.meal_attendance,
    timestamp: row.created_at,
  }));
};

const readSession = () => {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const AdminDashboard = () => {
  const [session, setSession] = useState(readSession);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rsvps, setRsvps] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [error, setError] = useState("");

  const loadRsvps = useCallback(async () => {
    if (!session) return;
    setIsLoading(true);
    setError("");
    try {
      setRsvps(isSupabaseConfigured ? await fetchRsvps(session.accessToken) : readLocalRsvps());
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load RSVPs.";
      setError(message);
      if (message.includes("expired")) {
        sessionStorage.removeItem(SESSION_KEY);
        setSession(null);
      }
    } finally {
      setIsLoading(false);
    }
  }, [session]);

  useEffect(() => {
    loadRsvps();
  }, [loadRsvps]);

  const stats = useMemo(
    () => ({
      adults: rsvps.reduce((sum, item) => sum + item.adults, 0),
      kids: rsvps.reduce((sum, item) => sum + item.kids, 0),
      breakfast: rsvps
        .filter(
          (item) =>
            item.mealAttendance === "breakfast" || item.mealAttendance === "both"
        )
        .reduce((sum, item) => sum + item.adults + item.kids, 0),
      lunch: rsvps
        .filter(
          (item) => item.mealAttendance === "lunch" || item.mealAttendance === "both"
        )
        .reduce((sum, item) => sum + item.adults + item.kids, 0),
      breakfastParties: rsvps.filter(
        (item) =>
          item.mealAttendance === "breakfast" || item.mealAttendance === "both"
      ).length,
      lunchParties: rsvps.filter(
        (item) => item.mealAttendance === "lunch" || item.mealAttendance === "both"
      ).length,
      bothParties: rsvps.filter((item) => item.mealAttendance === "both").length,
    }),
    [rsvps]
  );

  const totalGuests = stats.adults + stats.kids;
  const percent = (value, total) => (total > 0 ? Math.round((value / total) * 100) : 0);

  if (!session) {
    return (
      <main className="admin-login">
        <a className="admin-login__back" href={import.meta.env.BASE_URL} aria-label="Return to invitation">
          <ChevronLeft />
        </a>
        <form
          className="admin-login__card"
          onSubmit={async (event) => {
            event.preventDefault();
            setIsSigningIn(true);
            setError("");
            try {
              const nextSession = await signIn(email.trim(), password);
              sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
              setSession(nextSession);
              setPassword("");
            } catch (err) {
              setError(err instanceof Error ? err.message : "Sign in failed.");
            } finally {
              setIsSigningIn(false);
            }
          }}
        >
          <span className="admin-login__shield">
            <ShieldCheck />
          </span>
          <p>Private access</p>
          <h1>RSVP Dashboard</h1>
          <span className="admin-login__intro">
            Sign in with your authorised Supabase admin account.
          </span>
          <label>
            Email
            <div>
              <User />
              <input
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
              />
            </div>
          </label>
          <label>
            Password
            <div>
              <Lock />
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
              />
            </div>
          </label>
          {error && <div className="admin-login__error">{error}</div>}
          <button type="submit" disabled={isSigningIn}>
            <Lock /> {isSigningIn ? "Verifying…" : "Open dashboard"}
          </button>
          <small>Protected by Supabase Auth and database row-level security.</small>
        </form>
      </main>
    );
  }

  return (
    <main className="security-admin">
      <div className="security-admin__shell">
        <header className="security-admin__header">
          <a href={import.meta.env.BASE_URL} aria-label="Return to invitation">
            <ChevronLeft />
          </a>
          <div>
            <span>
              <ShieldCheck /> Private dashboard
            </span>
            <h1>Guest Confirmations</h1>
            <p>{session.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(SESSION_KEY);
              setSession(null);
              setRsvps([]);
            }}
          >
            <ChevronLeft />
            <span>Sign out</span>
          </button>
        </header>
        <section className="security-admin__stats" aria-label="RSVP summary">
          <article className="admin-stat admin-stat--responses">
            <span className="admin-stat__icon">
              <Send />
            </span>
            <div>
              <small>RSVP responses</small>
              <strong>{rsvps.length}</strong>
              <p>Confirmed parties</p>
            </div>
          </article>
          <article className="admin-stat admin-stat--guests">
            <span className="admin-stat__icon">
              <User />
            </span>
            <div>
              <small>Total guests</small>
              <strong>{totalGuests}</strong>
              <p>Everyone attending</p>
            </div>
          </article>
          <article className="admin-stat admin-stat--adults">
            <span className="admin-stat__icon">
              <User />
            </span>
            <div>
              <small>Adults</small>
              <strong>{stats.adults}</strong>
              <p>{percent(stats.adults, totalGuests)}% of all guests</p>
            </div>
          </article>
          <article className="admin-stat admin-stat--kids">
            <span className="admin-stat__icon">
              <User />
            </span>
            <div>
              <small>Kids</small>
              <strong>{stats.kids}</strong>
              <p>{percent(stats.kids, totalGuests)}% of all guests</p>
            </div>
          </article>
          <article className="admin-stat admin-stat--breakfast">
            <span className="admin-stat__icon">
              <Send />
            </span>
            <div>
              <small>Breakfast</small>
              <strong>{stats.breakfast}</strong>
              <p>
                {stats.breakfastParties} attending{" "}
                {stats.breakfastParties === 1 ? "party" : "parties"}
              </p>
            </div>
          </article>
          <article className="admin-stat admin-stat--lunch">
            <span className="admin-stat__icon">
              <Send />
            </span>
            <div>
              <small>Lunch</small>
              <strong>{stats.lunch}</strong>
              <p>
                {stats.lunchParties} attending{" "}
                {stats.lunchParties === 1 ? "party" : "parties"}
              </p>
            </div>
          </article>
        </section>
        <section className="admin-insights" aria-label="Attendance analytics">
          <div className="admin-insights__heading">
            <div>
              <span>At a glance</span>
              <h2>Attendance Analytics</h2>
            </div>
            <p>Live totals from confirmed responses</p>
          </div>
          <div className="admin-insights__grid">
            <article>
              <div className="admin-insight__title">
                <strong>Guest composition</strong>
                <span>{totalGuests} total</span>
              </div>
              <div
                className="admin-composition"
                aria-label={`${stats.adults} adults and ${stats.kids} kids`}
              >
                <span style={{ width: `${percent(stats.adults, totalGuests)}%` }} />
              </div>
              <div className="admin-insight__legend">
                <span>
                  <i className="is-adult" /> Adults <b>{stats.adults}</b>
                </span>
                <span>
                  <i className="is-kid" /> Kids <b>{stats.kids}</b>
                </span>
              </div>
            </article>
            <article>
              <div className="admin-insight__title">
                <strong>Meal coverage</strong>
                <span>{stats.bothParties} both meals</span>
              </div>
              <div className="admin-meals">
                <div>
                  <span>Breakfast</span>
                  <b>{stats.breakfast}</b>
                  <i>
                    <em
                      style={{
                        width: `${percent(stats.breakfast, Math.max(stats.breakfast, stats.lunch))}%`,
                      }}
                    />
                  </i>
                </div>
                <div>
                  <span>Lunch</span>
                  <b>{stats.lunch}</b>
                  <i>
                    <em
                      style={{
                        width: `${percent(stats.lunch, Math.max(stats.breakfast, stats.lunch))}%`,
                      }}
                    />
                  </i>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="security-admin__wishes">
          <div className="security-admin__section-title">
            <div>
              <span>Responses received</span>
              <h2>Confirmed Guests</h2>
            </div>
            <button
              className="admin-refresh"
              type="button"
              onClick={() => void loadRsvps()}
              disabled={isLoading}
            >
              <Sparkles className={isLoading ? "is-spinning" : ""} />{" "}
              {isLoading ? "Loading" : "Refresh"}
            </button>
          </div>
          {error && <div className="admin-dashboard__error">{error}</div>}
          {!isLoading && rsvps.length > 0 ? (
            <div className="security-admin__list">
              {rsvps.map((rsvp, index) => (
                <article key={rsvp.id}>
                  <div className="security-admin__wish-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div className="security-admin__wish-content">
                    <div>
                      <h3>{rsvp.name}</h3>
                      <time>
                        {new Date(rsvp.timestamp).toLocaleString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                        })}
                      </time>
                    </div>
                    <p>
                      {rsvp.adults} {rsvp.adults === 1 ? "adult" : "adults"} ·{" "}
                      {rsvp.kids} {rsvp.kids === 1 ? "kid" : "kids"}
                      <span className={`security-admin__meal is-${rsvp.mealAttendance}`}>
                        {MEAL_LABELS[rsvp.mealAttendance]}
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            !isLoading && (
              <div className="security-admin__empty">
                <Send />
                <p>No guests have confirmed yet.</p>
              </div>
            )
          )}
        </section>
      </div>
    </main>
  );
};

export default AdminDashboard;
