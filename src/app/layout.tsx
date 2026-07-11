import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Navbar from "@/components/Navbar";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

const sans = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = "https://www.supimione.com";
const OG_IMAGE = `${SITE_URL}/supratim-das.jpg`;

export const viewport: Viewport = {
  themeColor: "#06060f",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Supratim Das — Full-Stack Software Engineer & Founder of Dreamlytix Technologies",
    template: "%s | Supratim Das",
  },
  description:
    "Supratim Das is a Full-Stack Software Engineer and Founder of Dreamlytix Technologies. 7+ years of experience building scalable React, Next.js, Node.js, NestJS and React Native products. Based in India. Open to consulting, collaborations and product development.",
  applicationName: "Supratim Das Portfolio",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  keywords: [
    // Primary personal-name keywords
    "Supratim Das",
    "Supratim Das developer",
    "Supratim Das engineer",
    "Supratim Das software engineer",
    "Supratim Das full stack developer",
    "Supratim Das React developer",
    "Supratim Das Next.js",
    "Supratim Das React Native",
    "Supratim Das Dreamlytix",
    "Supratim Das founder",
    "Supratim Das India",
    "Supratim Das portfolio",
    "Supratim Das LinkedIn",
    "Supratim Das GitHub",
    "Supratim Das YouTube",
    "Supratim Das hustle",
    "Supratim Das blog",
    "Supratim Das CV",
    "Supratim Das resume",
    "Supratim Das contact",
    "Supratim Das freelance",
    "Supratim Das consulting",
    "Supratim Das EdTech",
    // Username / handle keywords
    "supimione",
    "supimione developer",
    "hustle with supratim",
    "hustle_with_supratim",
    // Company keywords
    "Dreamlytix",
    "Dreamlytix Technologies",
    "Dreamlytix founder",
    "Dreamlytix India",
    "Dreamlytix EdTech",
    "Dreamlytix SaaS",
    "Dreamlytix school software",
    // Skill / role keywords
    "Full-Stack Developer India",
    "React Developer India",
    "Next.js Developer India",
    "Node.js Developer India",
    "React Native Developer India",
    "TypeScript Developer",
    "MongoDB Developer",
    "NestJS Developer",
    "Tailwind CSS Developer",
    "Software Engineer Bangalore",
    "Freelance React Developer",
    "EdTech Founder India",
    "SaaS Founder India",
    "AI-powered development",
  ],
  authors: [{ name: "Supratim Das", url: SITE_URL }],
  creator: "Supratim Das",
  publisher: "Supratim Das",
  category: "technology",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Supratim Das",
    title:
      "Supratim Das — Full-Stack Software Engineer & Founder of Dreamlytix",
    description:
      "Personal site of Supratim Das. Full-Stack Engineer with 7+ years building React, Next.js, Node.js & React Native products. Founder of Dreamlytix Technologies.",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 1200,
        alt: "Supratim Das — Full-Stack Software Engineer & Founder of Dreamlytix",
        type: "image/jpeg",
      },
    ],
    firstName: "Supratim",
    lastName: "Das",
    username: "supimione",
    gender: "male",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/supratim-das.jpg",
  },
  manifest: "/site.webmanifest",
  verification: {
    // Verify ownership at https://search.google.com/search-console, copy the
    // "HTML tag" token, and set NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION in your
    // build env (or paste the string directly below). This unlocks submitting
    // the sitemap and "Request indexing" — the fastest path to ranking #1 for
    // your own name.
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    // other: { "msvalidate.01": "your-bing-token" },
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#supratim-das`,
  name: "Supratim Das",
  alternateName: ["supimione", "Hustle with Supratim", "Supratim"],
  givenName: "Supratim",
  familyName: "Das",
  gender: "Male",
  nationality: "Indian",
  url: SITE_URL,
  mainEntityOfPage: `${SITE_URL}/#profile-page`,
  image: OG_IMAGE,
  jobTitle: "Full-Stack Software Engineer",
  hasOccupation: {
    "@type": "Occupation",
    name: "Full-Stack Software Engineer",
    occupationLocation: {
      "@type": "Country",
      name: "India",
    },
    skills:
      "React, Next.js, Node.js, NestJS, React Native, TypeScript, MongoDB",
  },
  description:
    "Supratim Das is a Full-Stack Software Engineer and Founder of Dreamlytix Technologies, with 7+ years of experience building scalable React, Next.js, Node.js, NestJS and React Native products.",
  email: "mailto:supimione@gmail.com",
  telephone: "+91-9933606242",
  worksFor: {
    "@type": "Organization",
    "@id": "https://dreamlytix.com/#organization",
    name: "Dreamlytix Technologies",
    url: "https://dreamlytix.com",
    sameAs: [
      "https://www.linkedin.com/company/dreamlytix-technologies",
      "https://github.com/dreamlytix-technologies",
    ],
  },
  founderOf: {
    "@type": "Organization",
    name: "Dreamlytix Technologies",
    url: "https://dreamlytix.com",
  },
  knowsAbout: [
    "Software Engineering",
    "Full-Stack Development",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "JavaScript",
    "React Native",
    "MongoDB",
    "NestJS",
    "Tailwind CSS",
    "Redux",
    "REST APIs",
    "GraphQL",
    "AI-assisted development",
    "Claude Code",
    "Codex",
    "Product Development",
    "EdTech",
    "SaaS",
  ],
  knowsLanguage: ["English", "Hindi", "Bengali"],
  sameAs: [
    "https://www.linkedin.com/in/supimione/",
    "https://github.com/supimione",
    "https://www.instagram.com/hustle_with_supratim/",
    "https://www.youtube.com/@hustle_with_supratim",
    "https://dreamlytix.com",
    "https://www.linkedin.com/company/dreamlytix-technologies",
    "https://github.com/dreamlytix-technologies",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://dreamlytix.com/#organization",
  name: "Dreamlytix Technologies",
  alternateName: "Dreamlytix",
  url: "https://dreamlytix.com",
  logo: `${SITE_URL}/supratim-das.jpg`,
  description:
    "Dreamlytix Technologies builds modern, scalable software and SaaS products — transforming traditional schools into digitally empowered ecosystems and helping businesses modernize with cutting-edge technology.",
  founder: {
    "@type": "Person",
    "@id": `${SITE_URL}/#supratim-das`,
    name: "Supratim Das",
  },
  sameAs: [
    "https://www.linkedin.com/company/dreamlytix-technologies",
    "https://github.com/dreamlytix-technologies",
    "https://www.youtube.com/@hustle_with_supratim",
    "https://www.instagram.com/hustle_with_supratim/",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "supimione@gmail.com",
    areaServed: "Worldwide",
    availableLanguage: ["English", "Hindi"],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Supratim Das",
  description:
    "Official portfolio of Supratim Das — Full-Stack Software Engineer and Founder of Dreamlytix Technologies.",
  publisher: {
    "@id": `${SITE_URL}/#supratim-das`,
  },
  inLanguage: "en-US",
};

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profile-page`,
  url: SITE_URL,
  name: "Supratim Das — Portfolio",
  about: {
    "@id": `${SITE_URL}/#supratim-das`,
  },
  mainEntity: {
    "@id": `${SITE_URL}/#supratim-das`,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: OG_IMAGE,
    contentUrl: OG_IMAGE,
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    {
      "@type": "ListItem",
      position: 2,
      name: "About",
      item: `${SITE_URL}/#about`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Experience",
      item: `${SITE_URL}/#experience`,
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Tech Stack",
      item: `${SITE_URL}/#tech`,
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Projects",
      item: `${SITE_URL}/#projects`,
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Dreamlytix",
      item: `${SITE_URL}/#dreamlytix`,
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Contact",
      item: `${SITE_URL}/#contact`,
    },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Who is Supratim Das?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Supratim Das is a Full-Stack Software Engineer based in India with 7+ years of experience building scalable web and mobile applications. He is the Founder of Dreamlytix Technologies, where he leads the development of modern SaaS products and digital solutions for schools and businesses.",
      },
    },
    {
      "@type": "Question",
      name: "What does Supratim Das do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Supratim Das designs and builds full-stack web and mobile products using React, Next.js, Node.js, NestJS, React Native and TypeScript. He also founded Dreamlytix Technologies, an EdTech and SaaS studio focused on digitally transforming schools and growing businesses.",
      },
    },
    {
      "@type": "Question",
      name: "What is Dreamlytix Technologies?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dreamlytix Technologies is a software studio founded by Supratim Das. It builds secure, modern websites, scalable admin panels, mobile applications and SaaS products — with a focus on transforming traditional schools into digitally empowered ecosystems.",
      },
    },
    {
      "@type": "Question",
      name: "How can I contact Supratim Das?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can reach Supratim Das via the contact section on supimione.com, by email at supimione@gmail.com, or on LinkedIn at linkedin.com/in/supimione.",
      },
    },
  ],
};

const graphSchema = {
  "@context": "https://schema.org",
  "@graph": [
    personSchema,
    organizationSchema,
    websiteSchema,
    profilePageSchema,
    breadcrumbSchema,
    faqSchema,
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`dark ${sans.variable}`}>
      <head>
        <link rel="me" href="https://www.linkedin.com/in/supimione/" />
        <link rel="me" href="https://github.com/supimione" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="bg-darkBg text-white overflow-x-hidden"
      >
        <Navbar />
        {children}

        {/* Vercel Analytics */}
        <Analytics />

        {/* Google Analytics (gtag.js) */}
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_MEASUREMENT_ID}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
