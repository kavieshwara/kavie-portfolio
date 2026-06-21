import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const SEO_TITLE = `${site.name} (Kavie) — AI Automation Developer & Web Developer in Tamil Nadu | ${site.company}`;
const SEO_DESCRIPTION = `${site.name} (Kavie) is an AI automation developer and web developer based in ${site.location}. I build WhatsApp bots, CRM automation, AI voice agents, AI video ads, and modern websites that save businesses 20+ hours a week. View sample work and client testimonials.`;

const KEYWORDS = [
  "Kavieshwara",
  "Kavieshwara M",
  "Kavie",
  "Kavieshwara web developer",
  "Kavieshwara AI",
  "Optify AI",
  "Optify AI founder",
  "AI automation",
  "AI automation developer",
  "AI automation India",
  "AI automation Tamil Nadu",
  "AI voice agents",
  "AI voice agent developer",
  "AI cold calling agent",
  "voice AI India",
  "AI calling agent Tamil Nadu",
  "Retell AI developer",
  "AI video ads",
  "AI video generation",
  "AI video clipping",
  "viral short video automation",
  "AI ad creative automation",
  "WhatsApp bot developer",
  "WhatsApp automation India",
  "Meta WhatsApp Cloud API",
  "CRM automation",
  "CRM workflow automation",
  "cold outreach automation",
  "web developer Tamil Nadu",
  "web developer Coimbatore",
  "freelance web developer India",
  "Next.js developer India",
  "digital marketing automation",
  "AI developer Coimbatore",
  "automation developer Tamil Nadu",
  "freelance developer Coimbatore",
];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: SEO_TITLE,
    template: `%s | ${site.shortName} (${site.company})`,
  },
  description: SEO_DESCRIPTION,
  applicationName: `${site.shortName} Portfolio`,
  keywords: KEYWORDS,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.company,
  category: "technology",
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "profile",
    locale: "en_IN",
    url: site.url,
    siteName: `${site.shortName} · ${site.company}`,
    title: `${site.name} (Kavie) — AI Automation Developer | ${site.company}`,
    description: site.oneLiner,
    firstName: site.shortName,
    images: [
      {
        url: "/profile.jpg",
        width: 1086,
        height: 1448,
        alt: `${site.name} (Kavie), AI automation developer and web developer in ${site.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} (Kavie) — AI Automation Developer`,
    description: site.oneLiner,
    creator: site.twitter,
    images: ["/profile.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      givenName: site.shortName,
      familyName: "M",
      alternateName: "Kavie",
      url: site.url,
      image: `${site.url}/profile.jpg`,
      email: `mailto:${site.email}`,
      telephone: `+${site.phoneIntl}`,
      jobTitle: "AI Automation Developer & Web Developer",
      worksFor: {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: site.company,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Coimbatore",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      knowsAbout: [
        "AI automation",
        "AI voice agents",
        "WhatsApp bot development",
        "CRM automation",
        "cold outreach automation",
        "AI video generation",
        "AI video advertising",
        "web development",
        "Next.js",
        "digital marketing",
      ],
      sameAs: [site.sampleWorkUrl, site.testimonialsUrl],
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.company,
      url: site.url,
      logo: `${site.url}/favicon.svg`,
      founder: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#service`,
      name: `${site.company} — AI Automation & Web Development`,
      description: `AI automation and web development services by ${site.name} (Kavie) in Coimbatore, Tamil Nadu. WhatsApp bots, CRM automation, AI voice agents, AI video ads, and modern websites.`,
      url: site.url,
      image: `${site.url}/profile.jpg`,
      priceRange: "₹₹",
      telephone: `+${site.phoneIntl}`,
      email: site.email,
      areaServed: ["Tamil Nadu", "India", "Worldwide"],
      serviceType: [
        "AI Automation Development",
        "AI Voice Agent Development",
        "WhatsApp Bot Development",
        "CRM Workflow Automation",
        "Cold Outreach Automation",
        "AI Video & Ad Generation",
        "Web Development",
        "Digital Marketing",
      ],
      provider: { "@id": `${site.url}/#person` },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5",
        reviewCount: "10",
        bestRating: "5",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${site.name} (Kavie) — Portfolio`,
      publisher: { "@id": `${site.url}/#person` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#hero"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-ink-900 focus:font-semibold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
