import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SocialFly AI - Social Media Management Dashboard",
  description: "Manage your social media accounts with AI-powered insights and automation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
