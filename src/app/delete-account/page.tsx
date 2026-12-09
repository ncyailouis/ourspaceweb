import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, Clock, ShieldAlert, Smartphone } from "lucide-react";
import { DeletionRequestForm } from "@/components/DeletionRequestForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Delete Account — Our Space",
  description:
    "How to request permanent deletion of your Our Space account, email/User ID verification, deleted photos/memories/personal info, and retention period.",
};

export default function DeleteAccountPage() {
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

        <div className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 shadow-xs sm:p-10 space-y-8">
          <div>
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
              <ShieldAlert className="h-4 w-4" /> Account Deletion · Our Space (com.ourspace.snext)
            </div>
            <h1 className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Delete Your Our Space Account
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              You can permanently delete your entire <strong>Our Space</strong>{" "}
              account directly inside the Android app or submit an account
              deletion request below using your registered Email / User ID.
            </p>
          </div>

          {/* Step 1: How to Request Deletion */}
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
              <Smartphone className="h-5 w-5 text-[var(--primary)]" />
              1. How to Request Account Deletion
            </h2>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/50 p-4 text-sm text-[var(--text-secondary)] space-y-2">
              <p className="font-semibold text-[var(--text-primary)]">
                Option A — Instant Self-Service Inside the App (Recommended):
              </p>
              <ol className="list-decimal space-y-1 pl-5">
                <li>
                  Open the <strong>Our Space</strong> Android app and go to{" "}
                  <strong>Settings</strong>.
                </li>
                <li>
                  Scroll down to Account Management and tap{" "}
                  <strong>Delete Account</strong>.
                </li>
                <li>
                  Type <code>DELETE</code> and confirm. Your account and linked
                  data are removed immediately via <code>delete_my_account()</code>.
                </li>
              </ol>
              <p className="pt-2 font-semibold text-[var(--text-primary)]">
                Option B — Web Request (If Uninstalled or Unable to Sign In):
              </p>
              <p>
                Fill out the form below with your registered{" "}
                <strong>Email address</strong> (and optional{" "}
                <strong>Supabase User ID</strong>) to generate and submit a verified
                deletion request.
              </p>
            </div>
          </section>

          {/* Step 2: Interactive Account Deletion Form (Email / User ID) */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              2. Account Verification &amp; Deletion Request Form
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Provide the email address (and User ID if available) associated with
              your account so we can verify ownership and delete your records.
            </p>
            <DeletionRequestForm mode="account" />
          </section>

          {/* Step 3: What Data is Deleted */}
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
              <AlertTriangle className="h-5 w-5 text-[#C85555]" />
              3. Data Permanently Deleted With Your Account
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <li>
                <strong>Personal Information &amp; Credentials:</strong> Your
                authentication record (email / Google link), User ID, profile row,
                nickname, time zone, and preferences.
              </li>
              <li>
                <strong>Photos &amp; Profile Avatars:</strong> Uploaded profile
                avatars and shared photo files stored in Supabase Storage.
              </li>
              <li>
                <strong>Memories &amp; Shared Activity:</strong> Polaroid
                memories, captions, dates, locations, partner reactions/replies,
                daily notes, &ldquo;Thinking of You&rdquo; pulses, shared savings
                goals/deposits, and bucket-list plans (when your couple space is
                unpaired/deleted).
              </li>
            </ul>
          </section>

          {/* Step 4: Retention Period */}
          <section className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
              <Clock className="h-5 w-5 text-[var(--primary)]" />
              4. Data Retention Period
            </h2>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]/50 p-4 text-sm leading-relaxed text-[var(--text-secondary)] space-y-2">
              <p>
                <strong>Live Database &amp; Storage:</strong> Deleted immediately
                upon in-app confirmation, or within{" "}
                <strong>7 business days</strong> for verified web/email requests.
              </p>
              <p>
                <strong>Encrypted Infrastructure Backups:</strong> Automated
                cloud database backups managed by our hosting provider rotate out
                automatically within up to <strong>30 days</strong>, after which
                zero personal data, photos, or memories remain anywhere.
              </p>
            </div>
          </section>

          <div className="border-t border-[var(--border)] pt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-[var(--text-secondary)]">
              Want to keep your account and delete only specific photos or memories?
            </span>
            <Link
              href="/delete-data"
              className="font-semibold text-[var(--primary)] underline"
            >
              Go to Delete Specific Data (/delete-data) →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
