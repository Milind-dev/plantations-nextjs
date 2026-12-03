import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Firebase Phone OTP Login",
  description: "Simple Next.js phone number login with Firebase Authentication"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}