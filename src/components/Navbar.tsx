import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-9 w-9 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
            <Image
              src="/icon.png"
              alt="Our Space app icon"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <span className="font-editorial text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              Our Space
            </span>
            <p className="hidden text-[11px] text-[var(--text-secondary)] sm:block">
              Two hearts. One little world.
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-2 sm:gap-6 text-sm font-medium text-[var(--text-secondary)]">
          <Link
            href="/#features"
            className="hidden rounded-full px-3 py-1.5 transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)] sm:inline-block"
          >
            Features
          </Link>
          <Link
            href="/#demo"
            className="rounded-full px-3 py-1.5 transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            Interactive Demo
          </Link>
          <Link
            href="/privacy"
            className="rounded-full px-3 py-1.5 transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            Privacy Policy
          </Link>
          <Link
            href="/delete-account"
            className="hidden rounded-full px-3 py-1.5 transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)] md:inline-block"
          >
            Delete Account
          </Link>
          <Link
            href="/terms"
            className="rounded-full px-3 py-1.5 transition hover:bg-[var(--surface-muted)] hover:text-[var(--text-primary)]"
          >
            Terms
          </Link>
        </nav>
      </div>
    </header>
  );
}
