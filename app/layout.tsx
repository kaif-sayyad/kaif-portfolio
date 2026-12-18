import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AskKaifAI from "@/components/AskKaifAI";
import { profileConfig } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileConfig.name} — ${profileConfig.primaryTitle}`,
    template: `%s | ${profileConfig.name}`,
  },
  description:
    "Portfolio of Kaif Sayyad, a B.Tech Artificial Intelligence and Data Science student at K.K. Wagh Institute of Engineering Education and Research, showcasing Machine Learning, Deep Learning, Reinforcement Learning, and Agentic AI projects.",
  keywords: [
    "Kaif Sayyad",
    "AI and Data Science Student",
    "Machine Learning Portfolio",
    "Deep Learning",
    "Agentic AI",
    "PyTorch",
    "Agno",
    "Groq",
    "Nashik",
  ],
  authors: [{ name: profileConfig.name, url: profileConfig.social.github }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: `${profileConfig.name} — AI & Data Science Portfolio`,
    title: `${profileConfig.name} — ${profileConfig.primaryTitle}`,
    description: profileConfig.heroIntro,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileConfig.name} — ${profileConfig.primaryTitle}`,
    description: profileConfig.heroIntro,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const aiConfigured = Boolean(process.env.GROQ_API_KEY);

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-bg-main text-text-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-bg-main"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        {aiConfigured ? <AskKaifAI /> : null}
      </body>
    </html>
  );
}
