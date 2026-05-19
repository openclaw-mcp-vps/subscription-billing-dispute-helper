import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DisputeShield – Handle Subscription Billing Disputes Automatically",
  description: "Automates responses to subscription billing disputes with evidence collection and chargeback prevention for SaaS and recurring billing businesses."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="27771307-fdf8-47b6-aebf-9a5e017008d7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
