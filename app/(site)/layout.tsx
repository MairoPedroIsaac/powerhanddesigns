import type { Metadata } from "next";
import "./site.css";

export const metadata: Metadata = {
  title: "Powerhand — Become the obvious choice",
  description:
    "Powerhand helps African businesses become the obvious choice, through brand strategy, print and fabrication, Smart Waiting Spaces™ and creative talent.",
  icons: { icon: "/icon-powerhand.svg" },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;600&family=Montserrat:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="loading" data-scene="1">
        {children}
      </body>
    </html>
  );
}
