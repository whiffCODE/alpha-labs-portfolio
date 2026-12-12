
import type { Metadata, Viewport } from "next";
import {
  Space_Grotesk,
  Inter,
  JetBrains_Mono,
} from "next/font/google";

import "./globals.css";

// ========================================
// FONT CONFIGURATION
// ========================================

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

// ========================================
// WEBSITE METADATA
// ========================================

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),

  title: {
    default: "Subhadip Samanta | whiffCODE",
    template: "%s | whiffCODE",
  },

  description:
    "Subhadip Samanta - AI/ML Engineer, Software Developer and builder at Alpha Labs. Explore my projects, experiments and engineering journey.",

  applicationName: "Alpha Labs Portfolio",

  keywords: [
    "Subhadip Samanta",
    "whiffCODE",
    "Alpha Labs",
    "AI Engineer",
    "Machine Learning",
    "Generative AI",
    "Full Stack Developer",
    "Portfolio",
  ],

  authors: [
    {
      name: "Subhadip Samanta",
    },
  ],

  creator: "Subhadip Samanta",

  openGraph: {
    title: "Subhadip Samanta | whiffCODE",
    description:
      "Exploring AI, engineering and creative technology.",
    siteName: "Alpha Labs",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },

  // Browser and device icon metadata
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/icon.png", type: "image/png" },
    ],
  },
};

// ========================================
// VIEWPORT CONFIGURATION
// ========================================

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#f3ebdd",
};

// ========================================
// ROOT LAYOUT
// ========================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${spaceGrotesk.variable}
        ${inter.variable}
        ${jetBrainsMono.variable}
      `}
    >
      <body>{children}</body>
    </html>
  );
}
