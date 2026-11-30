import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Brand } from "@/components/site-shell";
import { pageHead } from "@/lib/site";
export const Route = createFileRoute("/reset-password")({
  head: () =>
    pageHead(
      "Reset password",
      "Set a new password for your City Pin Builders administrator account.",
    ),
  component: Reset,
});
function Reset() {
  const [recovery, setRecovery] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const valid = new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery";
    setRecovery(valid);
    if (!valid) setError("Please open the password-reset link from your email.");
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!recovery) return;
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password !== f.get("confirm")) {
      setError("Your passwords do not match.");
      return;
    }
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError(error.message);
    else setDone(true);
  }
  return (
    <div className="auth-content min-h-screen">
      <div className="auth-form">
        <Brand />
        <h1>Set a new password.</h1>
        {done ? (
          <>
            <p role="status">Your password has been updated.</p>
            <Button asChild>
              <Link to="/admin">Go to dashboard</Link>
            </Button>
          </>
        ) : (
          <form onSubmit={submit} className="grid gap-5">
            <label className="form-label">
              New password
              <input
                className="field"
                type="password"
                name="password"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>
            <label className="form-label">
              Confirm new password
              <input
                className="field"
                type="password"
                name="confirm"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <Button type="submit" disabled={!recovery || busy}>
              {busy ? "Updating…" : "Update password"}
            </Button>
            <Link to="/auth" className="text-xs text-muted-foreground">
              Back to sign in
            </Link>
          </form>
        )}
      </div>
    </div>
  );
}
