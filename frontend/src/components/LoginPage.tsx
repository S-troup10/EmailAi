import { useEffect, useState } from "react";

export type LoginMode = "signin" | "signup";

export type AuthPayload = {
  email: string;
  password: string;
  fullName?: string;
};

type AuthResult = {
  ok: boolean;
  error?: string;
};

type LoginPageProps = {
  mode: LoginMode;
  onModeChange: (mode: LoginMode) => void;
  onAuth: (payload: AuthPayload, mode: LoginMode) => Promise<AuthResult>;
  onGoogleAuth: () => void;
  onMicrosoftAuth: () => void;
};

export function LoginPage({
  mode,
  onModeChange,
  onAuth,
  onGoogleAuth,
  onMicrosoftAuth,
}: LoginPageProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState("");
  const isPasswordLongEnough = password.length >= 8;
  const showSignupSuccess = status === "success" && mode === "signup";
  const showPasswordHints = password.length > 0;

  useEffect(() => {
    setStatus("idle");
    setMessage("");
  }, [mode]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    if (!email || !password) {
      setStatus("error");
      setMessage("Please enter your email and password.");
      return;
    }

    if (mode === "signup" && password !== confirmPassword) {
      setStatus("error");
      setMessage("Passwords do not match.");
      return;
    }

    const result = await onAuth({ email, password, fullName }, mode);
    if (result.ok) {
      setStatus("success");
      setMessage(
        mode === "signin"
          ? "Signed in. Redirecting..."
          : "Account created. Check your email to confirm.",
      );
    } else {
      setStatus("error");
      setMessage(result.error ?? "Unable to sign in. Please try again.");
    }
  };

  const isLoading = status === "loading";

  if (showSignupSuccess) {
    return (
      <section className="login-page signup-success">
        <div className="login-card success-card">
          <div className="success-hero">
            <div className="success-orb" aria-hidden="true" />
            <div>
              <p className="eyebrow">Welcome to Email-AI</p>
              <h2>Confirm your email</h2>
            </div>
          </div>
          <p className="success-message">
            Thanks for signing up. We sent a confirmation link to{" "}
            <strong>{email || "your email"}</strong>. Open the email to activate your account.
          </p>
          <div className="success-actions">
            <button className="ghost" type="button" onClick={() => onModeChange("signin")}>
              Back to sign in
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="login-page">
      <div className="login-card">
        <div className="tab-row">
          <span
            className={`tab-indicator ${mode === "signup" ? "signup" : ""}`}
            aria-hidden
          />
          <button
            className={`tab ${mode === "signin" ? "active" : ""}`}
            type="button"
            onClick={() => onModeChange("signin")}
          >
            Sign in
          </button>
          <button
            className={`tab ${mode === "signup" ? "active" : ""}`}
            type="button"
            onClick={() => onModeChange("signup")}
          >
            Create account
          </button>
        </div>
        <div className="oauth-stack">
          <button className="oauth-button" type="button" onClick={onGoogleAuth}>
            <img src="/oauth-google.svg" alt="" aria-hidden />
            Continue with Google
          </button>
          <button
            className="oauth-button"
            type="button"
            onClick={onMicrosoftAuth}
            disabled
            aria-disabled="true"
            title="Coming soon"
          >
            <img src="/oauth-microsoft.svg" alt="" aria-hidden />
            Continue with Microsoft
          </button>
        </div>
        <div className="divider">
          <span>or</span>
        </div>
        <div className="auth-form" key={mode}>
          {mode === "signin" ? (
            <form className="form" onSubmit={handleSubmit}>
              <label>
                Work email
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                />
              </label>
              <button className="primary full" type="submit" disabled={isLoading}>
                {isLoading ? (
                  <span className="button-loading">
                    <span className="spinner" aria-hidden />
                    <span className="loading-text">Signing in</span>
                    <span className="loading-dots" aria-hidden>
                      <span />
                      <span />
                      <span />
                    </span>
                  </span>
                ) : (
                  "Sign in"
                )}
              </button>
              {status !== "idle" && message && (
                <p className={`form-status ${status === "error" ? "form-error" : "form-success"}`}>
                  {message}
                </p>
              )}
            </form>
          ) : (
            <form className="form" onSubmit={handleSubmit}>
              <label>
                Full name
                <input
                  type="text"
                  placeholder="Jordan Lee"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  autoComplete="name"
                />
              </label>
              <label>
                Work email
                <input
                  type="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  placeholder="Create a password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                />
              </label>
              <div
                className={`password-hints ${showPasswordHints ? "is-visible" : ""}`}
                aria-live="polite"
                aria-hidden={!showPasswordHints}
              >
                <p className="hint-label">Password must have:</p>
                <ul className="hint-list">
                  <li className={isPasswordLongEnough ? "hint-met" : "hint-unmet"}>
                    At least 8 characters
                  </li>
                </ul>
              </div>
              <label>
                Confirm password
                <input
                  type="password"
                  placeholder="Repeat password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  autoComplete="new-password"
                />
              </label>
              <button className="primary full" type="submit" disabled={isLoading}>
                {isLoading ? (
                  <span className="button-loading">
                    <span className="spinner" aria-hidden />
                    <span className="loading-text">Creating account</span>
                    <span className="loading-dots" aria-hidden>
                      <span />
                      <span />
                      <span />
                    </span>
                  </span>
                ) : (
                  "Create account"
                )}
              </button>
              {status !== "idle" && message && (
                <p className={`form-status ${status === "error" ? "form-error" : "form-success"}`}>
                  {message}
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
