import Link from "next/link";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--surface-muted)]/60">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-2">
          <Heart className="h-4 w-4 fill-[var(--primary)] text-[var(--primary)]" />
          <span className="font-editorial font-semibold text-[var(--text-primary)]">
            Our Space
          </span>
          <span>· Private Couple Scrapbook &amp; Planner</span>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <Link href="/" className="transition hover:text-[var(--text-primary)]">
            Home &amp; Demo
          </Link>
          <Link href="/privacy" className="transition hover:text-[var(--text-primary)]">
            Privacy Policy
          </Link>
          <Link href="/delete-account" className="transition hover:text-[var(--text-primary)]">
            Delete Account
          </Link>
          <Link href="/delete-data" className="transition hover:text-[var(--text-primary)]">
            Delete Data
          </Link>
          <Link href="/terms" className="transition hover:text-[var(--text-primary)]">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
