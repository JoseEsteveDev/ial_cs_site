import type { Metadata } from "next";
import "./globals.css";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    default: "IAL CS Edexcel — New 2026 Syllabus Resources",
    template: "%s | IAL CS Edexcel",
  },
  description:
    "Clear, spec-aligned resources for Edexcel IAL Computer Science students and teachers. Free downloads, revision courses, schemes of work — built for the new 2026 syllabus.",
  keywords: ["IAL Computer Science", "Edexcel", "A Level CS", "revision", "scheme of work", "2026 syllabus"],
  openGraph: {
    title: "IAL CS Edexcel — New 2026 Syllabus Resources",
    description: "Everything you need for Edexcel IAL Computer Science. Free resources, courses, and teacher materials.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
