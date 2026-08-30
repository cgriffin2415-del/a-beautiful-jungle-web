import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Beautiful Jungle - Grow. Thrive. Flourish.",
  description: "Master backyard growing, soil regeneration, and seasonal preservation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Text:ital,wght@0,400;0,700;1,400&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body bg-cream-bg text-soil-grey antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
