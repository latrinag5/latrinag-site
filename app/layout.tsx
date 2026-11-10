import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LJG Financial | Keep More of What Your Business Earns",
  description: "LaTrina Gerstberger helps business owners fund their growth, keep more of what they earn, and protect what they've built, in partnership with a network of advanced planning specialists.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-noise">{children}</body>
    </html>
  );
}
