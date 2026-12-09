import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const playfair = localFont({
  src: [
    { path: "../fonts/playfair_display_regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/playfair_display_italic.ttf", weight: "400", style: "italic" },
    { path: "../fonts/playfair_display_medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/playfair_display_semibold.ttf", weight: "600", style: "normal" },
  ],
  variable: "--font-editorial",
});

const jakarta = localFont({
  src: [
    { path: "../fonts/plus_jakarta_sans_regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/plus_jakarta_sans_medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/plus_jakarta_sans_semibold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/plus_jakarta_sans_bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Our Space — Two hearts. One little world.",
  description:
    "A private couple space for Polaroid memories, long-distance timezones, daily notes, shared savings, and an always-on days-together counter.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text-primary)] selection:bg-[#fcecee] selection:text-[#d96b7c]">
        {children}
      </body>
    </html>
  );
}
