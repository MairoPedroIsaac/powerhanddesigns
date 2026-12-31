import type { Metadata } from "next";
import "./collective.css";

export const metadata: Metadata = {
  title: "Powerhand Collective: creative confidence, built together",
  description:
    "Powerhand Collective is where young African creatives learn by building real brands, with mentors beside them. Join a cohort, or bring a brief.",
  icons: { icon: "/icon-collective.svg" },
};

export default function CollectiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Instrument+Serif:ital@0;1&family=Montserrat:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
