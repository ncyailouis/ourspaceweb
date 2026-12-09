import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Camera,
  Clock,
  Heart,
  Lock,
  PiggyBank,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { InteractivePhoneDemo } from "@/components/InteractivePhoneDemo";
import { Navbar } from "@/components/Navbar";

const FEATURES = [
  {
    icon: Clock,
    tone: "bg-[var(--primary-soft)] text-[var(--primary)]",
    title: "Across the Miles & Live Countdowns",
    description:
      "Track dual partner time zones side by side alongside your days-together milestone, anniversary countdown, and next meetup date.",
  },
  {
    icon: BellRing,
    tone: "bg-[var(--secondary-soft)] text-[#B56C47]",
    title: "Always-On Status Bar Counter",
    description:
      "Keep a quiet, persistent notification showing both uploaded circular profile photos, nicknames, a heart icon, and your live day count even when the app is closed.",
  },
  {
    icon: Camera,
    tone: "bg-[var(--sage-soft)] text-[#5D8F7F]",
    title: "Polaroid Scrapbook Timeline",
    description:
      "Share favorite moments framed like real Polaroid prints with locations, mood tags, reactions, and private partner replies.",
  },
  {
    icon: Heart,
    tone: "bg-[var(--primary-soft)] text-[var(--primary)]",
    title: "Thinking of You & Daily Notes",
    description:
      "Send instant warm pulses across the distance and leave thoughtful daily notes synced in real time when nicknames or details change.",
  },
  {
    icon: PiggyBank,
    tone: "bg-[var(--sage-soft)] text-[#5D8F7F]",
    title: "Shared Savings & Bucket List",
    description:
      "Plan trips, date nights, and rainy-day funds together with milestone deposits in your chosen couple currency.",
  },
  {
    icon: ShieldCheck,
    tone: "bg-[var(--secondary-soft)] text-[#B56C47]",
    title: "Private by Design (2-Person RLS)",
    description:
      "Protected by Supabase Authentication and row-level couple security policies. Unpairing permanently erases your couple data from the database.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero + Interactive Demo */}
        <section
          id="demo"
          className="relative overflow-hidden border-b border-[var(--border)] bg-gradient-to-b from-[var(--hero-start)]/65 via-[var(--bg)] to-[var(--bg)]"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-12 lg:py-20">
            <div className="space-y-6 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--primary)] shadow-xs">
                <Sparkles className="h-3.5 w-3.5" />
                Android Couple App · Warm Cozy Scrapbook
              </div>

              <h1 className="font-editorial text-4xl leading-[1.12] font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                A quiet little home{" "}
                <span className="italic text-[var(--primary)]">
                  just for the two of you.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
                Save Polaroid memories, stay close across time zones with an
                always-on days counter notification, and plan your favorite
                tomorrows together in one private space.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="#features"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
                >
                  Explore App Features
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
                >
                  <Lock className="h-4 w-4 text-[var(--primary)]" />
                  Privacy &amp; Policy
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[var(--border)]">
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[var(--primary)]">
                    1-to-1
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Invite-code private pairing
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#B56C47]">
                    Real-time
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Profiles, notes &amp; pulses
                  </p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#5D8F7F]">
                    Zero Ads
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Full database wipe on unpair
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <InteractivePhoneDemo />
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
              Designed for closeness
            </p>
            <h2 className="font-editorial text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              Everything two partners need, without social noise.
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Built natively for Android with Jetpack Compose, Warm Cream &amp;
              Cozy Dark themes, and realtime Supabase sync.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, tone, title, description }) => (
              <div
                key={title}
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div
                  className={`mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy & Policy Summary Banner */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <div className="rounded-[32px] border border-[var(--border)] bg-gradient-to-br from-[var(--hero-start)] to-[var(--hero-end)] p-8 sm:p-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  <ShieldCheck className="h-4 w-4" /> Your space stays strictly yours
                </div>
                <h2 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                  Transparent Privacy Policy &amp; Terms
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  Our Space never sells data, displays ads, or shares memories
                  outside your paired two-person space. Review full details on
                  authentication, storage, Android permissions, and permanent
                  unpair/account deletion.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/privacy"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
                >
                  Read Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
