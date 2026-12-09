import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Privacy Policy — Our Space",
  description:
    "How Our Space handles authentication, couple data isolation, uploaded photos, Android permissions, and permanent account or unpair deletion.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-12 sm:px-8 sm:py-16">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Home &amp; Demo
        </Link>

        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-xs sm:p-10">
          <div className="mb-6 flex items-center gap-2.5 text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
            <ShieldCheck className="h-4 w-4" /> Privacy Policy · com.ourspace.snext
          </div>

          <h1 className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Privacy Policy for Our Space
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Effective Date: December 9, 2026
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                1. Overview
              </h2>
              <p>
                <strong>Our Space</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;,
                or &ldquo;the app&rdquo;) is a private couple companion app built
                solely for two consenting partners. We do not sell your personal
                information, run third-party advertising SDKs, or share your
                photos or relationship entries with third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                2. Information You Provide
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Account &amp; Profile Details:</strong> Email address
                  or Google Sign-In identity (via Supabase Authentication and
                  Android Credential Manager), your display nickname, partner
                  nickname, time zones, preferred currency, anniversary date,
                  optional meetup date, and uploaded profile photo.
                </li>
                <li>
                  <strong>Shared Couple Content:</strong> Polaroid memory
                  photos, captions, mood tags, optional locations, partner
                  replies, daily notes, &ldquo;Thinking of You&rdquo; pulses,
                  savings goal entries (informational tracking only—no real
                  payment cards or bank accounts are collected), and bucket-list
                  plans.
                </li>
                <li>
                  <strong>Local App Preferences:</strong> Theme mode (System,
                  Warm Cream, Cozy Dark) and notification toggle settings saved
                  locally on your device via Android DataStore.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                3. Storage, Security &amp; Access Control
              </h2>
              <p>
                All cloud records and photos are hosted on{" "}
                <strong>Supabase</strong> using encrypted HTTPS/TLS transport.
                Access to couple tables (<code>couples</code>,{" "}
                <code>daily_notes</code>, <code>pulses</code>,{" "}
                <code>memories</code>, <code>savings_goals</code>,{" "}
                <code>savings_contributions</code>, <code>bucket_plans</code>)
                and storage objects is restricted by PostgreSQL Row-Level
                Security (RLS) so only the two authenticated users linked to a
                couple space can read or modify its contents.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                4. Android Device Permissions
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Internet &amp; Network State:</strong> Used to sync
                  your couple space with Supabase and indicate offline status.
                </li>
                <li>
                  <strong>Notifications &amp; Special-Use Foreground Service:</strong>{" "}
                  Used (when enabled by you) to keep the always-on couple days
                  counter notification visible in your status bar. You can turn
                  this off anytime in <em>Settings → Gentle Notifications</em>.
                </li>
                <li>
                  <strong>Android Photo Picker:</strong> When uploading a
                  profile avatar or Polaroid memory photo, the app uses the
                  system Photo Picker so only the specific image you select is
                  accessed—no broad photo library scan permission is requested.
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                5. Data Retention, Unpairing &amp; Permanent Deletion
              </h2>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>
                  <strong>Unpairing a Couple Space:</strong> Choosing{" "}
                  <em>Settings → Unpair Couple Space</em> disconnects both
                  partners and permanently removes the couple record, invite
                  code, uploaded memories/avatar storage objects, notes, savings
                  goals, and bucket plans from the database.
                </li>
                <li>
                  <strong>Deleting Your Account:</strong> Choosing{" "}
                  <em>Settings → Delete Account</em> permanently removes your
                  authentication account and profile from Supabase. You may also
                  submit a web deletion request anytime at{" "}
                  <Link href="/delete-account" className="font-semibold text-[var(--primary)] underline">
                    /delete-account
                  </Link>{" "}
                  or request partial data removal without closing your account at{" "}
                  <Link href="/delete-data" className="font-semibold text-[var(--primary)] underline">
                    /delete-data
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                6. Children&apos;s Privacy &amp; Contact
              </h2>
              <p>
                Our Space is intended for users aged 16 and older and does not
                knowingly collect data from children under 13. For questions or
                deletion assistance, review our{" "}
                <Link href="/terms" className="font-semibold text-[var(--primary)] underline">
                  Terms of Service
                </Link>{" "}
                or reach out through the support channel listed on our app page.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
