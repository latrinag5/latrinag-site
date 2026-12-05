import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LaTrina Gerstberger | 4 Questions. Your Real Numbers. A Plan Designed to Last.",
  description: "LaTrina Gerstberger helps business owners put their capital to work in more than one place, lay the foundation for retirement income that lasts and protect what they've built, with a team of advanced planning specialists.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-noise">{children}</body>
    </html>
  );
}
