import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Terms of Service — Our Space",
  description:
    "Terms of Service governing private couple use, user-uploaded media, informational savings tracking, and account termination for Our Space.",
};

export default function TermsPage() {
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
            <FileText className="h-4 w-4" /> Terms of Service · Our Space
          </div>

          <h1 className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Effective Date: December 9, 2026
          </p>

          <div className="mt-8 space-y-7 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                1. Private Personal Use
              </h2>
              <p>
                Our Space is provided as a private shared planner, memory
                journal, and days-together companion for two consenting adults.
                By creating an account or joining a couple space via an invite
                code, you agree to share space content respectfully and only with
                mutual consent.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                2. User-Uploaded Content
              </h2>
              <p>
                You retain ownership of every photo, avatar, caption, and note
                you upload to Our Space. You agree not to upload unlawful,
                abusive, non-consensual, or copyright-infringing material.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                3. Informational Savings Tracking Only
              </h2>
              <p>
                Shared Savings goals and deposit logs inside the Planner tab are
                strictly informational notes for couples to track shared targets
                together. Our Space is not a bank or financial institution and
                does not hold, transmit, or process real money transfers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                4. Unpairing &amp; Termination
              </h2>
              <p>
                Either member may unpair from the relationship space or delete
                their account at any time inside <em>Settings</em>. Unpairing
                permanently removes the shared space and all uploaded memories,
                notes, goals, and plans.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                5. Privacy Policy &amp; Updates
              </h2>
              <p>
                Your use of Our Space is also governed by our{" "}
                <Link href="/privacy" className="font-semibold text-[var(--primary)] underline">
                  Privacy Policy
                </Link>
                . We may update these terms occasionally to reflect new app
                features or security improvements.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
