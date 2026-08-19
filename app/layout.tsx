import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rea Mae | Creative Designer & Video Editor",
  description: "The creative portfolio of Rea Mae — video editing, graphic design, flyer design and social media carousels.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
