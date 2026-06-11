import type { Metadata, Viewport } from "next";
import { clashDisplay, geistSans, jetbrainsMono } from "./fonts";
import { CustomCursor } from "@/components/custom-cursor";
import { AmbientBackground } from "@/components/ambient-background";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const SITE_TITLE = "Decrypt · We decode what others cannot";
const SITE_DESC =
  "Decrypt is a product studio in Tempe, Arizona. We build the apps, websites, interfaces, and payment systems that other teams call impossible.";

export const metadata: Metadata = {
  metadataBase: new URL("https://decrypt-studio.vercel.app"),
  title: SITE_TITLE,
  description: SITE_DESC,
  applicationName: "Decrypt",
  keywords: [
    "product studio",
    "payment systems",
    "app development",
    "UI/UX design",
    "Tempe Arizona",
    "payments integration",
  ],
  authors: [{ name: "Decrypt" }],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    type: "website",
    siteName: "Decrypt",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f2" },
    { media: "(prefers-color-scheme: dark)", color: "#070809" },
  ],
};

const THEME_INIT = `(function(){try{if(localStorage.getItem('decrypt-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${jetbrainsMono.variable} ${clashDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body>
        <SmoothScroll />
        <AmbientBackground />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
