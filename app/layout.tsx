import type { Metadata } from "next";
import type { ReactNode } from "react";
import PublicNavbar from "@/components/layout/public-navbar";
import SiteFooter from "@/components/layout/site-footer";
import PublicFooter from "@/components/layout/public-footer";
import AssistantLauncher from "@/components/assistant/assistant-launcher";
import "@fontsource-variable/fraunces/full.css";
import "@fontsource-variable/fraunces/full-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CaterPro",
  description: "Explore catering packages and plan your next event with CaterPro.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PublicNavbar />
        {children}
        <PublicFooter><SiteFooter /></PublicFooter>
        <AssistantLauncher />
      </body>
    </html>
  );
}
