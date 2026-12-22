import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://joyogaflow.com";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Joyanna Yoga (Joyoga) — Hot Vinyasa, Power & Yin Classes in Knoxville, TN",
    template: "%s | Joyoga",
  },
  description:
    "Joyanna is a yoga instructor in Knoxville, TN, teaching hot vinyasa, hot power, vinyasa flow, yin, and yoga for climbers at Crunch Bearden, Crunch Fountain City, and Climbing Roots. See her weekly class schedule.",
  keywords: [
    "Joyanna",
    "Joyanna yoga",
    "Joyoga",
    "Knoxville yoga",
    "yoga instructor Knoxville",
    "hot vinyasa Knoxville",
    "hot power yoga Knoxville",
    "yin yoga Knoxville",
    "yoga for climbers",
    "Crunch Bearden yoga",
    "Crunch Fountain City yoga",
    "Climbing Roots yoga",
  ],
  authors: [{ name: "Joyanna" }],
  creator: "Joyanna",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Joyoga",
    title: "Joyanna Yoga (Joyoga) — Yoga Classes in Knoxville, TN",
    description:
      "Hot vinyasa, power, vinyasa, yin, and yoga for climbers with Joyanna in Knoxville, TN. See her weekly class schedule.",
    locale: "en_US",
    images: [
      {
        url: "/joyanna-profile-yoga.jpg",
        width: 1200,
        height: 1200,
        alt: "Joyanna, yoga instructor in Knoxville, TN",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Joyanna Yoga (Joyoga) — Yoga Classes in Knoxville, TN",
    description:
      "Hot vinyasa, power, vinyasa, yin, and yoga for climbers with Joyanna in Knoxville, TN.",
    images: ["/joyanna-profile-yoga.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// Entity data so search engines and AI answer engines know exactly who Joyanna is.
// The `sameAs` links to her verified social profiles are the key disambiguation signal.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Joyanna",
  alternateName: ["Joyanna Yoga", "Joyoga"],
  jobTitle: "Yoga Instructor",
  description:
    "Yoga instructor in Knoxville, TN teaching hot vinyasa, hot power, vinyasa flow, yin, and yoga for climbers.",
  url: SITE_URL,
  image: `${SITE_URL}/joyanna-profile-yoga.jpg`,
  sameAs: [
    "https://www.instagram.com/joyannayoga",
    "https://open.spotify.com/user/31wikm4sn5jyzmi7w74zaf4aara4",
  ],
  knowsAbout: [
    "Hot Vinyasa Yoga",
    "Hot Power Yoga",
    "Vinyasa Flow",
    "Yin Yoga",
    "Yoga for Climbers",
    "Meditation",
  ],
  areaServed: {
    "@type": "City",
    name: "Knoxville",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Knoxville",
      addressRegion: "TN",
      addressCountry: "US",
    },
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Joyoga",
  url: SITE_URL,
  about: "Yoga classes with Joyanna in Knoxville, TN",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
