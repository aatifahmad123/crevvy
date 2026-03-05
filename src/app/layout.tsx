import type { Metadata } from "next";
import "./globals.css";
import ToastProvider from "@/components/ToastProvider";

export const metadata: Metadata = {
  title: "Crevvy - Monetize Your Audience",
  description: "Managed digital product monetization platform for creators.",
  icons: {
    icon: "/crevvy_favicon.png",
    shortcut: "/crevvy_favicon.png",
    apple: "/crevvy_favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased text-foreground bg-background">
        <ToastProvider />
        {children}
      </body>
    </html>
  );
}
