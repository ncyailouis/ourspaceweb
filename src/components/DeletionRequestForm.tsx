"use client";

import React, { useState } from "react";
import { Check, CheckCircle2, Copy, Mail, Trash2 } from "lucide-react";

type DeletionMode = "account" | "data";

const DATA_CATEGORIES = [
  {
    id: "photos",
    label: "Uploaded Photos & Profile Avatars",
    detail: "Images stored in Supabase Storage (memories & couple profile photos).",
  },
  {
    id: "memories",
    label: "Polaroid Memories",
    detail: "Captions, memory dates, mood tags, locations, and partner notes/reactions.",
  },
  {
    id: "notes_pulses",
    label: "Daily Notes & Thinking of You Pulses",
    detail: "Personal daily note entries and pulse timestamps.",
  },
  {
    id: "planner",
    label: "Shared Savings Goals & Bucket List Plans",
    detail: "Goal titles, deposit logs, and planned date/travel items.",
  },
  {
    id: "personal_profile",
    label: "Other Personal Data & Couple Link",
    detail: "Nicknames, time zones, anniversary/meetup dates, and relationship pairing.",
  },
] as const;

export function DeletionRequestForm({ mode }: { mode: DeletionMode }) {
  const [email, setEmail] = useState("");
  const [userId, setUserId] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    "photos",
    "memories",
  ]);
  const [details, setDetails] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildSummaryText = (refCode: string) => {
    const scopeLines =
      mode === "account"
        ? "- Full Account & All Associated Data (Profile, Photos, Memories, Personal Information)"
        : selectedCategories
            .map((id) => {
              const found = DATA_CATEGORIES.find((c) => c.id === id);
              return `- ${found?.label ?? id}`;
            })
            .join("\n");

    return [
      `Our Space (${mode === "account" ? "Delete Account" : "Delete Specific Data"}) Request`,
      `Reference ID: ${refCode}`,
      `Account Email: ${email.trim()}`,
      `User ID (UUID): ${userId.trim() || "Not provided"}`,
      `Requested Deletion Scope:`,
      scopeLines,
      details.trim() ? `Additional Notes: ${details.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter the valid email address linked to your Our Space account.");
      return;
    }
    if (mode === "data" && selectedCategories.length === 0) {
      setError("Please select at least one data category to delete.");
      return;
    }
    if (mode === "account" && !confirmed) {
      setError("Please confirm that you understand account deletion is permanent.");
      return;
    }

    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setSubmittedRef(`OS-${mode === "account" ? "ACC" : "DAT"}-${randomNum}`);
  };

  if (submittedRef) {
    const summaryText = buildSummaryText(submittedRef);
    const mailSubject = encodeURIComponent(
      mode === "account"
        ? `Our Space Account Deletion Request (${submittedRef})`
        : `Our Space Data Deletion Request (${submittedRef})`
    );
    const mailBody = encodeURIComponent(summaryText);

    return (
      <div className="rounded-3xl border border-[#7FA99B]/50 bg-[var(--sage-soft)] p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5D8F7F]" />
          <div>
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Deletion Request Prepared ({submittedRef})
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              For instant removal while signed in, open{" "}
              <strong>
                Our Space → Settings →{" "}
                {mode === "account" ? "Delete Account" : "Unpair Couple Space / Memories"}
              </strong>
              . If you no longer have access to the app, send the request summary
              below to our support email for processing within 7 days.
            </p>
          </div>
        </div>

        <pre className="overflow-x-auto whitespace-pre-wrap rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs text-[var(--text-primary)]">
          {summaryText}
        </pre>

        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:support@ourspace.app?subject=${mailSubject}&body=${mailBody}`}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
          >
            <Mail className="h-4 w-4" />
            Send Request via Email
          </a>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(summaryText);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--surface-muted)]"
          >
            {copied ? <Check className="h-4 w-4 text-[#5D8F7F]" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied!" : "Copy Request Details"}
          </button>
          <button
            type="button"
            onClick={() => setSubmittedRef(null)}
            className="rounded-full px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Edit Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[var(--border)] bg-[var(--surface-muted)]/60 p-6 space-y-5"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[var(--text-primary)]">
            Account Email Address <span className="text-[var(--primary)]">*</span>
          </span>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-semibold text-[var(--text-primary)]">
            User ID / UUID (optional)
          </span>
          <input
            type="text"
            placeholder="e.g. 9c0f73d8-fa8f-4335-bb49-..."
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
          />
        </label>
      </div>

      {mode === "data" && (
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold text-[var(--text-primary)]">
            Select Data Categories to Delete (Account Remains Active){" "}
            <span className="text-[var(--primary)]">*</span>
          </span>
          <div className="space-y-2">
            {DATA_CATEGORIES.map((category) => {
              const checked = selectedCategories.includes(category.id);
              return (
                <label
                  key={category.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-3.5 transition ${
                    checked
                      ? "border-[var(--primary)] bg-[var(--surface)]"
                      : "border-[var(--border)] bg-[var(--surface)]/70"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleCategory(category.id)}
                    className="mt-1 h-4 w-4 accent-[#D96B7C]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {category.label}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {category.detail}
                    </p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      )}

      <label className="block space-y-1.5">
        <span className="text-xs font-semibold text-[var(--text-primary)]">
          Additional Details (optional)
        </span>
        <textarea
          rows={3}
          placeholder={
            mode === "account"
              ? "Optional notes for your account deletion request..."
              : "Specify specific photo dates, memory captions, or items you want deleted..."
          }
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--primary)]"
        />
      </label>

      {mode === "account" && (
        <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[var(--text-secondary)]">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => setConfirmed(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-[#D96B7C]"
          />
          <span>
            I understand that deleting my <strong>Our Space</strong> account
            permanently deletes my profile, authentication credentials, uploaded
            photos, Polaroid memories, and personal couple data.
          </span>
        </label>
      )}

      {error && (
        <p className="rounded-xl bg-[#FDECEC] px-3.5 py-2 text-xs font-medium text-[#C85555]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:opacity-95"
      >
        <Trash2 className="h-4 w-4" />
        {mode === "account"
          ? "Request Permanent Account Deletion"
          : "Request Partial Data Deletion"}
      </button>
    </form>
  );
}
