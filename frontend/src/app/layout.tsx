import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vidya — UPSC Doubt Solver",
  description:
    "Vidya is a voice AI study buddy for UPSC aspirants. Enter your phone number and get called back in seconds — ask your doubts in Hindi, English, or Hinglish.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
