import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Database, Trash2 } from "lucide-react";
import { DeletionRequestForm } from "@/components/DeletionRequestForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Delete Specific Data — Our Space",
  description:
    "Request deletion of specific photos, memories, notes, or personal data in Our Space without deleting your account.",
};

export default function DeleteDataPage() {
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
              <Database className="h-4 w-4" /> Selective Data Deletion · Our Space
            </div>
            <h1 className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Delete Specific Data Without Deleting Your Account
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              You can remove uploaded photos, Polaroid memories, or other personal
              couple data while keeping your <strong>Our Space</strong> login
              account active.
            </p>
          </div>

          {/* In-app quick actions */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              1. What You Can Delete Directly Inside the App
            </h2>
            <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
              <li>
                <strong>Delete Memories &amp; Photos:</strong> Open any Polaroid in
                the <em>Memories</em> tab and delete it to remove both the memory
                record and its stored photo file.
              </li>
              <li>
                <strong>Replace Profile Photo / Edit Personal Details:</strong> Open{" "}
                <em>Settings</em> to upload a new profile avatar or update your
                nicknames, time zones, and anniversary dates.
              </li>
              <li>
                <strong>Delete All Shared Relationship Data (Keep Account):</strong>{" "}
                Tap <em>Settings → Unpair Couple Space</em> to permanently delete
                your couple record, invite code, memories, storage photos, notes,
                savings goals, and bucket plans from the database while keeping your
                sign-in account active.
              </li>
            </ul>
          </section>

          {/* Selective Web Request Form */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              2. Request Selective Data Deletion Online
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Choose which items you want removed (Photos, Memories, or Other
              Personal Data) while keeping your account intact. Requests are
              processed within <strong>7 business days</strong>.
            </p>
            <DeletionRequestForm mode="data" />
          </section>

          {/* Deleted vs Retained comparison */}
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--text-primary)]">
              3. What Data Is Deleted vs. What Data Is Retained
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#C85555]/30 bg-[#FDECEC]/60 p-5 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#C85555]">
                  <Trash2 className="h-4 w-4" /> Data Deleted
                </div>
                <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <li>Selected Polaroid memory photos &amp; avatar files in Storage</li>
                  <li>Selected memory captions, dates, mood tags, and replies</li>
                  <li>Selected daily notes, pulses, savings goals, or bucket plans</li>
                  <li>Relationship link &amp; invite code (if unpairing requested)</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#7FA99B]/40 bg-[var(--sage-soft)] p-5 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#5D8F7F]">
                  <CheckCircle2 className="h-4 w-4" /> Data Kept (Account Active)
                </div>
                <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                  <li>Your authentication Email &amp; User ID so you can keep signing in</li>
                  <li>Any unselected categories you choose to keep</li>
                  <li>Local on-device app preferences (theme &amp; notification toggles)</li>
                  <li>Encrypted infrastructure backups automatically purge within 30 days</li>
                </ul>
              </div>
            </div>
          </section>

          <div className="border-t border-[var(--border)] pt-5 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-[var(--text-secondary)]">
              Want to delete your entire account instead?
            </span>
            <Link
              href="/delete-account"
              className="font-semibold text-[var(--primary)] underline"
            >
              Go to Delete Account (/delete-account) →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
