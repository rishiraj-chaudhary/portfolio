import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { profile } from "@/content/data";
import { SpotlightLayer } from "@/components/SpotlightLayer";
import { Analytics } from "@/components/Analytics";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const punch = Bricolage_Grotesque({ variable: "--font-punch", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const serif = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

const title = `${profile.fullName}: Software engineer, agentic AI & backend`;
const description =
  "Software engineer at NSUT building agent pipelines and the evaluation systems that keep them honest. Incoming GoDaddy intern, former Sprinklr intern; creator of VEIL, ZENOVA and TRIX.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-five-theta-96.vercel.app"),
  title, description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#0b0b0a", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: profile.fullName,
  jobTitle: "Software engineer", url: profile.github,
  alumniOf: "Netaji Subhas University of Technology",
  sameAs: [profile.github, profile.linkedin, profile.leetcode],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${serif.variable} ${punch.variable} antialiased`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}` }} /></head>
      <body className="grain min-h-screen overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <div className="loader" aria-hidden="true">
          <div className="text-center"><div className="display mb-5 text-3xl italic">Rishiraj</div><div className="bar"><i /></div></div>
        </div>
        <SpotlightLayer />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
