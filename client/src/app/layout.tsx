import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { GlobalCursorFX } from "@/components/global-cursor-fx";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export async function generateMetadata(): Promise<Metadata> {
  const fallback = {
    siteTitle: "DevStak — Digital Product & Software Engineering Agency",
    siteDescription: "DevStak designs and engineers reliable digital products, scalable backend systems and modern web applications.",
    keywords: ["Node.js", "Express.js", "Backend Development", "Software Development Agency"],
    ogImage: "",
    canonicalUrl: "",
    twitterHandle: "",
    robotsIndex: true,
  };
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const response = await fetch(`${apiUrl}/settings`, { next: { revalidate: 300 } });
    if (!response.ok) throw new Error("SEO settings unavailable");
    const payload = await response.json() as { data?: Partial<typeof fallback> };
    const raw = payload.data || {};
    const settings = {
      siteTitle: raw.siteTitle || fallback.siteTitle,
      siteDescription: raw.siteDescription || fallback.siteDescription,
      keywords: Array.isArray(raw.keywords) ? raw.keywords : fallback.keywords,
      ogImage: raw.ogImage || "",
      canonicalUrl: raw.canonicalUrl || "",
      twitterHandle: raw.twitterHandle || "",
      robotsIndex: typeof raw.robotsIndex === "boolean" ? raw.robotsIndex : true,
    };
    return {
      title: settings.siteTitle,
      description: settings.siteDescription,
      keywords: settings.keywords,
      alternates: settings.canonicalUrl ? { canonical: settings.canonicalUrl } : undefined,
      robots: { index: settings.robotsIndex, follow: settings.robotsIndex },
      openGraph: {
        title: settings.siteTitle,
        description: settings.siteDescription,
        type: "website",
        images: settings.ogImage ? [settings.ogImage] : undefined,
      },
      twitter: {
        card: settings.ogImage ? "summary_large_image" : "summary",
        title: settings.siteTitle,
        description: settings.siteDescription,
        images: settings.ogImage ? [settings.ogImage] : undefined,
        site: settings.twitterHandle || undefined,
      },
    };
  } catch {
    return {
      title: fallback.siteTitle,
      description: fallback.siteDescription,
      keywords: fallback.keywords,
      openGraph: { title: "DevStak — Digital Product & Software Engineering Agency", description: "Digital products, engineered to scale.", type: "website" },
    };
  }
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
        <ThemeProvider>{children}<GlobalCursorFX /></ThemeProvider>
      </body>
    </html>
  );
}
