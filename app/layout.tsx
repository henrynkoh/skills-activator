import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "skills.md Activation Guide",
  description: "How to command an AI agent so skills.md activates and executes the full 7-step skill selection protocol",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
