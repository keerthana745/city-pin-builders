import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Loader2, ArrowUpRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/site-shell";
import { pageHead } from "@/lib/site";
import land from "@/assets/tamil-nadu-landscape.webp.asset.json";
export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead(
      "Administrator sign in",
      "Secure administrator sign in for City Pin Builders content and enquiry management.",
    ),
  component: Auth,
});
function Auth() {
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/admin" });
    });
  }, [navigate]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setNotice("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
    try {
      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setNotice("If an account exists, a password-reset link has been sent.");
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/auth` },
        });
        if (error) throw error;
        if (data.session) await navigate({ to: "/admin" });
        else
          setNotice(
            "Check your email to confirm your account. Only authorized accounts receive administrator access.",
          );
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await navigate({ to: "/admin" });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function social(provider: "google" | "lovable") {
    setBusy(true);
    setError("");
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: `${window.location.origin}/auth`,
      });
      if (result.error) throw result.error;
      if (!result.redirected) await navigate({ to: "/admin" });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Sign-in could not be completed.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="auth-page">
      <div className="auth-photo">
        <img src={land.url} alt="Illustrative land landscape" />
        <div>
          <div className="eyebrow text-gold">City Pin Builders</div>
          <h2 className="font-display text-6xl mt-6">
            The future,
            <br />
            in good hands.
          </h2>
        </div>
      </div>
      <div className="auth-content">
        <div className="auth-form">
          <Brand />
          <div>
            <h1>
              {mode === "login"
                ? "Welcome back."
                : mode === "signup"
                  ? "Create your account."
                  : "Reset your password."}
            </h1>
            <p className="mt-3">
              {mode === "login"
                ? "Sign in to manage your projects and enquiries."
                : "Administrator access is limited to authorized accounts."}
            </p>
          </div>
          <form onSubmit={submit} className="grid gap-5">
            <label className="form-label">
              Email address
              <input
                className="field"
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
              />
            </label>
            {mode !== "forgot" && (
              <label className="form-label">
                Password
                <input
                  className="field"
                  type="password"
                  name="password"
                  required
                  minLength={8}
                  autoComplete={mode === "signup" ? "new-password" : "current-password"}
                  placeholder="Your password"
                />
              </label>
            )}
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            {notice && (
              <p className="text-xs text-primary" role="status">
                {notice}
              </p>
            )}
            <Button type="submit" size="lg" disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <ArrowUpRight />}
              {mode === "login"
                ? "Sign in"
                : mode === "signup"
                  ? "Create account"
                  : "Send reset link"}
            </Button>
          </form>
          {mode === "login" && (
            <>
              <Button
                variant="link"
                className="justify-start px-0 w-fit h-auto text-xs"
                onClick={() => {
                  setMode("forgot");
                  setError("");
                  setNotice("");
                }}
              >
                Forgot password?
              </Button>
              <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                <span className="h-px bg-border flex-1" />
                or continue with
                <span className="h-px bg-border flex-1" />
              </div>
              <Button
                variant="google"
                size="lg"
                disabled={busy}
                onClick={() => void social("google")}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                  />
                </svg>
                Continue with Google
              </Button>
              <Button
                variant="outline"
                size="lg"
                disabled={busy}
                onClick={() => void social("lovable")}
              >
                <LovableMark />
                Continue with Lovable
              </Button>
            </>
          )}
          <Button
            variant="link"
            className="text-xs"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
              setNotice("");
            }}
          >
            {mode === "login" ? "First time here? Create an account" : "Back to sign in"}
          </Button>
          <Link to="/" className="text-center text-[11px] text-muted-foreground">
            Back to City Pin Builders
          </Link>
        </div>
      </div>
    </div>
  );
}
