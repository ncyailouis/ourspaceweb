"use client";

import React, { useState } from "react";
import {
  Bell,
  Calendar,
  Camera,
  Check,
  Copy,
  Edit3,
  Heart,
  Home,
  Image as ImageIcon,
  MapPin,
  Moon,
  PiggyBank,
  Plane,
  Settings,
  Sparkles,
  Sun,
} from "lucide-react";

type TabId = "home" | "memories" | "planner" | "settings";

interface DemoMemory {
  id: string;
  caption: string;
  date: string;
  location: string;
  mood: string;
  gradient: string;
  favorite: boolean;
  reply?: string;
}

const INITIAL_MEMORIES: DemoMemory[] = [
  {
    id: "1",
    caption: "Late-night ramen after the rain finally stopped.",
    date: "Nov 18, 2026",
    location: "Shinjuku · Tokyo",
    mood: "Cozy",
    gradient: "from-[#f5d0c5] via-[#e9b3a7] to-[#d96b7c]",
    favorite: true,
    reply: "Still thinking about how warm that broth felt!",
  },
  {
    id: "2",
    caption: "Window seats & iced matcha before your morning shift.",
    date: "Nov 02, 2026",
    location: "Yangon",
    mood: "Golden",
    gradient: "from-[#f7e1b5] via-[#ebc293] to-[#e09f7d]",
    favorite: false,
  },
];

export function InteractivePhoneDemo() {
  const [activeTab, setActiveTab] = useState<TabId>("home");
  const [darkPhone, setDarkPhone] = useState(false);
  const [showNotiShade, setShowNotiShade] = useState(true);
  const [pulseCount, setPulseCount] = useState(0);
  const [noteText, setNoteText] = useState(
    "Picked up iced matcha on the way to work. Counting down to our flight!"
  );
  const [editingNote, setEditingNote] = useState(false);
  const [draftNote, setDraftNote] = useState(noteText);
  const [memories, setMemories] = useState<DemoMemory[]>(INITIAL_MEMORIES);
  const [plannerTab, setPlannerTab] = useState<"savings" | "bucket">("savings");
  const [savedAmount, setSavedAmount] = useState(1240);
  const [copiedCode, setCopiedCode] = useState(false);
  const [bucketItems, setBucketItems] = useState([
    { id: "b1", title: "Sunset ferry on Tokyo Bay", tag: "Travel", done: true },
    { id: "b2", title: "Cook hotpot together on video call", tag: "Date Night", done: false },
    { id: "b3", title: "Polaroid wall in our apartment", tag: "Home", done: false },
  ]);

  const bg = darkPhone ? "bg-[#1A1716] text-[#F7F0EA]" : "bg-[#FFFBF7] text-[#2D2926]";
  const card = darkPhone
    ? "bg-[#25211F] border-[#36302D]"
    : "bg-white border-[#F2E8DF]";
  const muted = darkPhone ? "text-[#B9ACA3]" : "text-[#7A726D]";
  const heroBg = darkPhone
    ? "bg-gradient-to-br from-[#2F2321] to-[#2A1F23] border-[#36302D]"
    : "bg-gradient-to-br from-[#FFF1EB] to-[#FCE8EC] border-[#F2E8DF]";

  const toggleFavorite = (id: string) => {
    setMemories((prev) =>
      prev.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m))
    );
  };

  const toggleBucket = (id: string) => {
    setBucketItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const handleCopyCode = () => {
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Quick Theme & Notification Shade Controls above Phone */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setDarkPhone((d) => !d)}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] shadow-sm transition hover:border-[var(--primary)]"
        >
          {darkPhone ? <Sun className="h-3.5 w-3.5 text-[#E09F7D]" /> : <Moon className="h-3.5 w-3.5 text-[#D96B7C]" />}
          {darkPhone ? "Switch to Warm Cream" : "Switch to Cozy Dark"}
        </button>

        <button
          type="button"
          onClick={() => setShowNotiShade((s) => !s)}
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold shadow-sm transition ${
            showNotiShade
              ? "border-[#D96B7C] bg-[#FCECEE] text-[#D96B7C]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]"
          }`}
        >
          <Bell className="h-3.5 w-3.5" />
          {showNotiShade ? "Hide Status Bar Preview" : "Show Status Bar Preview"}
        </button>
      </div>

      {/* Android Device Bezel */}
      <div className="relative w-full max-w-[350px] rounded-[42px] border-[8px] border-[#25211F] bg-[#141211] p-1.5 shadow-[0_24px_60px_-15px_rgba(45,41,38,0.32)]">
        <div className={`relative flex h-[660px] flex-col overflow-hidden rounded-[34px] ${bg} transition-colors duration-300`}>
          {/* Android Status Bar */}
          <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold opacity-80">
            <div className="flex items-center gap-1.5">
              <span>9:41</span>
              <Heart className="h-3 w-3 fill-[#D96B7C] text-[#D96B7C]" />
            </div>
            <div className="h-3.5 w-16 rounded-full bg-black/25" />
            <div className="flex items-center gap-1 text-[10px]">
              <span>5G</span>
              <span>89%</span>
            </div>
          </div>

          {/* Always-on Persistent Status Notification Preview */}
          {showNotiShade && (
            <div
              className={`mx-3 mb-2 rounded-2xl border p-2.5 shadow-sm transition-all ${
                darkPhone
                  ? "border-[#3D3532] bg-[#25211F]"
                  : "border-[#F0E4DC] bg-white/95"
              }`}
            >
              <div className="mb-1 flex items-center justify-between text-[10px]">
                <span className="flex items-center gap-1 font-medium text-[#D96B7C]">
                  <Heart className="h-2.5 w-2.5 fill-[#D96B7C]" /> Our Space · Ongoing
                </span>
                <span className={muted}>Always visible</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FCECEE] text-xs font-bold text-[#D96B7C] ring-1 ring-[#D96B7C]/30">
                    M
                  </div>
                  <div className="leading-tight">
                    <div className={`text-[9px] ${muted}`}>Me</div>
                    <div className="text-xs font-bold">May</div>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <Heart className="h-3.5 w-3.5 fill-[#D96B7C] text-[#D96B7C]" />
                  <span className="text-[11px] font-bold text-[#D96B7C]">355 days</span>
                </div>

                <div className="flex items-center gap-2 text-right">
                  <div className="leading-tight">
                    <div className={`text-[9px] ${muted}`}>Partner</div>
                    <div className="text-xs font-bold">Min</div>
                  </div>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FBF0E9] text-xs font-bold text-[#B56C47] ring-1 ring-[#E09F7D]/40">
                    M
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Main Scrollable Screen Content */}
          <div className="flex-1 overflow-y-auto px-3.5 pb-20 space-y-3">
            {activeTab === "home" && (
              <>
                {/* Hero Card */}
                <div className={`rounded-3xl border p-4 ${heroBg}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center -space-x-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#FCECEE] text-sm font-bold text-[#D96B7C] shadow-xs">
                        M
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#FBF0E9] text-sm font-bold text-[#B56C47] shadow-xs">
                        M
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FCECEE] px-2.5 py-1 text-[11px] font-semibold text-[#D96B7C]">
                      💗 Our Space
                    </span>
                  </div>

                  <h3 className="font-editorial mt-3 text-2xl font-semibold leading-tight">
                    355 days together
                  </h3>
                  <p className={`text-xs ${muted}`}>
                    May &amp; Min · Two hearts. One little world.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FCECEE] px-2.5 py-1 text-[11px] font-semibold text-[#D96B7C]">
                      <Sparkles className="h-3 w-3" /> Anniversary · 10 days
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FBF0E9] px-2.5 py-1 text-[11px] font-semibold text-[#B56C47]">
                      <Plane className="h-3 w-3" /> Meetup · 12 days
                    </span>
                  </div>
                </div>

                {/* LDR Clocks */}
                <div>
                  <p className="mb-1.5 text-xs font-semibold">Across the miles</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className={`rounded-2xl border p-2.5 ${card}`}>
                      <p className={`text-[10px] ${muted}`}>May · Yangon</p>
                      <p className="text-sm font-bold">9:41 PM</p>
                    </div>
                    <div className={`rounded-2xl border p-2.5 ${card}`}>
                      <p className={`text-[10px] ${muted}`}>Min · Tokyo</p>
                      <p className="text-sm font-bold">12:11 AM</p>
                    </div>
                  </div>
                </div>

                {/* Thinking of You Pulse */}
                <div className={`rounded-3xl border p-3.5 ${card}`}>
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold">Thinking of You</p>
                      <p className={`text-[11px] ${muted}`}>
                        {pulseCount > 0
                          ? `You sent warmth · Just now (${pulseCount}×)`
                          : "Min · 15m ago"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPulseCount((c) => c + 1)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#D96B7C] px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition active:scale-95 hover:bg-[#c85c6d]"
                    >
                      <Heart className="h-3.5 w-3.5 fill-white" />
                      Send Pulse
                    </button>
                  </div>
                </div>

                {/* Daily Notes */}
                <div className={`rounded-3xl border p-3.5 ${card}`}>
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-xs font-bold">May&apos;s Daily Note</span>
                    <button
                      type="button"
                      onClick={() => {
                        setDraftNote(noteText);
                        setEditingNote((e) => !e);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#D96B7C]"
                    >
                      <Edit3 className="h-3 w-3" /> {editingNote ? "Cancel" : "Edit"}
                    </button>
                  </div>
                  {editingNote ? (
                    <div className="space-y-2">
                      <textarea
                        rows={2}
                        value={draftNote}
                        onChange={(e) => setDraftNote(e.target.value)}
                        className={`w-full rounded-xl border p-2 text-xs outline-none focus:border-[#D96B7C] ${card}`}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (draftNote.trim()) setNoteText(draftNote.trim());
                          setEditingNote(false);
                        }}
                        className="rounded-full bg-[#D96B7C] px-3 py-1 text-[11px] font-semibold text-white"
                      >
                        Save Note
                      </button>
                    </div>
                  ) : (
                    <p className={`text-xs leading-relaxed ${muted}`}>{noteText}</p>
                  )}
                </div>
              </>
            )}

            {activeTab === "memories" && (
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold">Polaroid Timeline</h3>
                    <p className={`text-[11px] ${muted}`}>Tap heart to favorite a memory</p>
                  </div>
                  <span className="rounded-full bg-[#D96B7C] px-2.5 py-1 text-[11px] font-semibold text-white">
                    + Add
                  </span>
                </div>

                {memories.map((m, idx) => (
                  <div
                    key={m.id}
                    className={`rounded-2xl border p-2.5 shadow-sm transition ${
                      idx === 0 ? "-rotate-1" : "rotate-1"
                    } ${card}`}
                  >
                    <div
                      className={`relative flex h-32 items-end rounded-xl bg-gradient-to-br ${m.gradient} p-3 text-white`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFavorite(m.id)}
                        className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#D96B7C] shadow-xs"
                        aria-label="Favorite memory"
                      >
                        <Heart
                          className={`h-4 w-4 ${m.favorite ? "fill-[#D96B7C]" : ""}`}
                        />
                      </button>
                      <div className="flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5 text-[10px] backdrop-blur-xs">
                        <MapPin className="h-3 w-3" /> {m.location}
                      </div>
                    </div>
                    <div className="pt-2.5 pb-1">
                      <p className="text-xs font-semibold leading-snug">{m.caption}</p>
                      <div className="mt-1 flex items-center justify-between text-[10px]">
                        <span className={muted}>{m.date}</span>
                        <span className="rounded-full bg-[#FCECEE] px-2 py-0.5 font-medium text-[#D96B7C]">
                          {m.mood}
                        </span>
                      </div>
                      {m.reply && (
                        <p className={`mt-1.5 rounded-xl px-2.5 py-1.5 text-[10px] italic ${darkPhone ? "bg-[#2E2825]" : "bg-[#FAF3EC]"}`}>
                          Min: &ldquo;{m.reply}&rdquo;
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "planner" && (
              <div className="space-y-3 pt-1">
                <h3 className="font-editorial text-lg font-semibold">Our Future</h3>
                <div className={`grid grid-cols-2 gap-1 rounded-full border p-1 ${card}`}>
                  <button
                    type="button"
                    onClick={() => setPlannerTab("savings")}
                    className={`rounded-full py-1.5 text-xs font-semibold transition ${
                      plannerTab === "savings"
                        ? "bg-[#D96B7C] text-white"
                        : muted
                    }`}
                  >
                    Shared Savings
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlannerTab("bucket")}
                    className={`rounded-full py-1.5 text-xs font-semibold transition ${
                      plannerTab === "bucket"
                        ? "bg-[#D96B7C] text-white"
                        : muted
                    }`}
                  >
                    Bucket List
                  </button>
                </div>

                {plannerTab === "savings" ? (
                  <div className={`rounded-3xl border p-4 space-y-3 ${card}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">✈️</span>
                        <div>
                          <p className="text-xs font-bold">Kyoto Spring Trip</p>
                          <p className={`text-[11px] ${muted}`}>Goal: $2,000</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#7FA99B]">
                        {Math.min(100, Math.round((savedAmount / 2000) * 100))}%
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ECF4F1]">
                      <div
                        className="h-full rounded-full bg-[#7FA99B] transition-all duration-300"
                        style={{ width: `${Math.min(100, (savedAmount / 2000) * 100)}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold">${savedAmount.toLocaleString()} saved</span>
                      <button
                        type="button"
                        onClick={() => setSavedAmount((a) => Math.min(2000, a + 100))}
                        className="rounded-full bg-[#ECF4F1] px-2.5 py-1 text-[11px] font-semibold text-[#5D8F7F] hover:opacity-90"
                      >
                        + $100 Deposit
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {bucketItems.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => toggleBucket(item.id)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${card}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                              item.done
                                ? "border-[#7FA99B] bg-[#7FA99B] text-white"
                                : "border-[#D96B7C]/50"
                            }`}
                          >
                            {item.done && <Check className="h-3 w-3" />}
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              item.done ? "line-through opacity-60" : ""
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <span className={`text-[10px] ${muted}`}>{item.tag}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "settings" && (
              <div className="space-y-3 pt-1">
                <h3 className="font-editorial text-lg font-semibold">Profile &amp; Settings</h3>
                <div className={`rounded-3xl border p-3.5 ${heroBg}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#FCECEE] text-xs font-bold text-[#D96B7C]">
                        M
                      </div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#FBF0E9] text-xs font-bold text-[#B56C47]">
                        M
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-bold">May &amp; Min</p>
                      <p className={`text-[10px] ${muted}`}>Synced profile photos &amp; names</p>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#D96B7C]">
                    <Camera className="h-3.5 w-3.5" /> Profile photo stored in Supabase
                  </div>
                </div>

                {/* Invite Code Card */}
                <div className={`rounded-3xl border p-3.5 ${card}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Invite Code</span>
                    <span className="rounded-full bg-[#ECF4F1] px-2 py-0.5 text-[10px] font-semibold text-[#5D8F7F]">
                      ✨ Partner connected
                    </span>
                  </div>
                  <div
                    className={`my-2 rounded-xl border py-2 text-center font-editorial text-xl font-bold tracking-widest text-[#D96B7C] ${
                      darkPhone ? "border-[#36302D] bg-[#1A1716]" : "border-[#F2E8DF] bg-[#FFFBF7]"
                    }`}
                  >
                    LUV842
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-full border py-1.5 text-xs font-semibold ${card}`}
                  >
                    {copiedCode ? <Check className="h-3.5 w-3.5 text-[#7FA99B]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copiedCode ? "Invite code copied!" : "Copy Code"}
                  </button>
                </div>

                {/* Always-on notification toggle */}
                <div className={`flex items-center justify-between rounded-2xl border p-3 ${card}`}>
                  <span className="text-xs font-medium">Always-on days counter</span>
                  <button
                    type="button"
                    onClick={() => setShowNotiShade((s) => !s)}
                    className={`h-5 w-9 rounded-full p-0.5 transition ${
                      showNotiShade ? "bg-[#D96B7C]" : "bg-neutral-400/40"
                    }`}
                    aria-label="Toggle notification preview"
                  >
                    <div
                      className={`h-4 w-4 rounded-full bg-white transition-transform ${
                        showNotiShade ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Floating Bottom Navigation Bar */}
          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex justify-center">
            <div
              className={`pointer-events-auto grid w-full grid-cols-4 rounded-full border p-1 shadow-lg backdrop-blur-md ${
                darkPhone
                  ? "border-[#36302D] bg-[#25211F]/95"
                  : "border-[#F2E8DF] bg-white/95"
              }`}
            >
              {(
                [
                  { id: "home", label: "Home", Icon: Home },
                  { id: "memories", label: "Memories", Icon: ImageIcon },
                  { id: "planner", label: "Planner", Icon: Calendar },
                  { id: "settings", label: "Settings", Icon: Settings },
                ] as const
              ).map(({ id, label, Icon }) => {
                const selected = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 text-[10px] font-semibold transition ${
                      selected
                        ? "bg-[#FCECEE] text-[#D96B7C]"
                        : `${muted} hover:opacity-80`
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
