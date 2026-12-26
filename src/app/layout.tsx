import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import { ActivityTracker } from "@/components/activity-tracker";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "Forme — A private wellness club in Labone, Accra",
    template: "%s — Forme",
  },
  description:
    "Forme is a private, by-invitation wellness club in Labone, Accra. Reformer Pilates, yoga, mobility, breathwork and the Wellness Suite.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The Home entrance sets data-entrance on <html> before hydration.
      suppressHydrationWarning
      className={`${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <ActivityTracker />
      </body>
    </html>
  );
}
