import Script from "next/script";
import type { Metadata } from "next";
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

export const metadata: Metadata = {
    metadataBase: new URL("https://www.abbyfilms.ca"),
    title: "Abby Films | Photography & Videography | Abbotsford BC",
  description:
      "Abby Films offers professional photography and videography in Abbotsford, British Columbia.",
  keywords: [
  "Abbotsford photographer",
  "British Columbia photographer",
  "Landscape photographer",
  "Portrait photographer",
  "Architecture photographer",
  "Fine art photography",
  "Fraser Valley photographer",
  "Canadian photographer",
      "Abby Films",
    "Abbotsford videographer",
    "Fraser Valley videography",
    "Photography and videography",
],
  authors: [{ name: "Abby Films" }],
  creator: "Abby Films",
  openGraph: {
  title: "Abby Films",
  description:
    "Professional photography and videography by Abby Films in Abbotsford, British Columbia.",
  url: "https://www.abbyfilms.ca",
  siteName: "Abby Films",
  locale: "en_CA",
  type: "website",
  images: [
  {
   url: "https://www.abbyfilms.ca/social-preview-marina.jpg",
    width: 1200,
    height: 630,
   alt: "Marina landscape photography by Abby Films",
  },
],
},
twitter: {
  card: "summary_large_image",
  title: "Abby Films",
  description:
   "Professional photography and videography by Abby Films in Abbotsford, British Columbia.",
  images: [
 "https://www.abbyfilms.ca/social-preview-marina.jpg",
],
},
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
  {children}

  {/* Google Analytics */}
  <Script
    src="https://www.googletagmanager.com/gtag/js?id=G-01DHV05GH1"
    strategy="afterInteractive"
  />

  <Script id="google-analytics" strategy="afterInteractive">
    {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-01DHV05GH1');
    `}
  </Script>
  <Script
  id="local-business-schema"
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": ["ProfessionalService", "LocalBusiness"],
     name: "Abby Films",
      image: "https://www.abbyfilms.ca/images/hero/hero.jpg",
      url: "https://www.abbyfilms.ca",
      email: "mailto:abbyfilms78@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Abbotsford",
        addressRegion: "British Columbia",
        addressCountry: "CA",
      },
      sameAs: [
        "https://www.instagram.com/sbawa78",
      ],
      areaServed: [
        "Abbotsford",
        "Fraser Valley",
        "British Columbia",
      ],
      description:
       "Professional photography and videography by Abby Films in Abbotsford, British Columbia.",
    }),
  }}
/>
</body>
    </html>
  );
}
