import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { adminConfigured, isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="ad-login">
      <h1>Amit Dave · Admin</h1>
      {adminConfigured() ? (
        <LoginForm />
      ) : (
        <p className="ad-warn">
          The admin panel is not set up yet. Add an <code>ADMIN_PASSWORD</code> of at least 10 characters to the
          site&rsquo;s environment variables and redeploy.
        </p>
      )}
    </main>
  );
}
