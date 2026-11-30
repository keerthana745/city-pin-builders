import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { AdminDashboard, adminQuery } from "@/components/admin-dashboard";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { pageHead } from "@/lib/site";
export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    ...pageHead(
      "Administrator dashboard",
      "Manage City Pin Builders projects, locations, videos and customer enquiries.",
    ),
    meta: [
      ...pageHead(
        "Administrator dashboard",
        "Manage City Pin Builders projects, locations, videos and customer enquiries.",
      ).meta,
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(adminQuery),
  component: AdminDashboard,
  errorComponent: AdminError,
});
function AdminError({ error, reset }: ErrorComponentProps) {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="max-w-md text-center">
        <h1 className="font-display text-4xl">Administrator access required.</h1>
        <p className="section-intro">
          {error instanceof Error
            ? error.message
            : "Please sign in with an authorized administrator account."}
        </p>
        <div className="flex justify-center gap-3 mt-7">
          <Button onClick={reset}>Try again</Button>
          <Button asChild variant="outline">
            <Link to="/auth" onClick={() => void supabase.auth.signOut()}>
              Switch account
            </Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/">Go home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
