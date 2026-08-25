import { useState, type ReactNode } from "react";
import { Lock, KeyRound, ArrowLeft, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const ADMIN_AUTH_KEY = "sasya_admin_authenticated";
// Default passcode for store owner. Can also be updated in session.
const DEFAULT_PASSCODE = "sasya2026";

export function AdminAuthGuard({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(ADMIN_AUTH_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError("Please enter the store passcode.");
      return;
    }

    if (passcode.trim() === DEFAULT_PASSCODE) {
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, "true");
      } catch {
        // ignore
      }
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Incorrect passcode. Please try again.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-primary/15 bg-white p-8 shadow-card text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-cream shadow-soft">
            <Lock size={26} strokeWidth={2.2} />
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold text-ink">
            Admin Authentication
          </h1>
          <p className="mt-1.5 text-xs text-ink/60">
            Please enter your store passcode to access the catalogue management dashboard.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4 text-left">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink/70">
                Store Passcode
              </label>
              <div className="relative">
                <KeyRound
                  size={17}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40"
                />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Enter passcode (default: sasya2026)"
                  className={`min-h-12 w-full rounded-2xl border bg-cream pl-10 pr-4 text-sm text-ink outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 ${
                    error ? "border-red-500" : "border-primary/20"
                  }`}
                  autoFocus
                />
              </div>
              {error && <p className="mt-1.5 text-xs font-semibold text-red-600">{error}</p>}
            </div>

            <button
              type="submit"
              className="min-h-12 w-full rounded-full bg-primary text-xs font-bold text-cream shadow-sm transition hover:bg-deep focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              Sign In to Dashboard
            </button>
          </form>

          <div className="mt-6 border-t border-primary/10 pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
            >
              <ArrowLeft size={13} /> Back to Public Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

export function logoutAdmin() {
  try {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    window.location.reload();
  } catch {
    // ignore
  }
}
