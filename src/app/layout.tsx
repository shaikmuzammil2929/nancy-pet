import type { Metadata } from "next";
import "./globals.css";
import { SiteDataProvider } from "@/context/SiteDataContext";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Nancy Pet Grooming | Professional Pet Spa & Doorstep Grooming",
  description:
    "Nancy Pet Grooming offers professional dog & cat grooming, spa baths, haircut & styling, doorstep pet grooming, and ₹2,999/month complete care packages. Call or WhatsApp 9177661059.",
  keywords: [
    "Nancy Pet Grooming",
    "Pet Grooming",
    "Dog Grooming",
    "Cat Grooming",
    "Doorstep Pet Grooming",
    "Pet Spa",
    "Monthly Pet Grooming Package",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F2EDE2] text-[#1A2E1A]">
        <SiteDataProvider>
          <SiteShell>{children}</SiteShell>
        </SiteDataProvider>
      </body>
    </html>
  );
}
