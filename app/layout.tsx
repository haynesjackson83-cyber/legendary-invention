import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Life Insurance Recruiting Opportunity",
  description:
    "Explore a life insurance career path with a clear recruiting funnel, licensing guidance, and training support.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
