import { Open_Sans } from "next/font/google";

import "./globals.css";
import DarkVeil from "./_componants/DarkVeil ";



const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});
export const metadata = {
  // -------- Arabic --------
  title: "BM DEV Portfolio",
  icons: {
    icon: "/image/BM_DEV_Logo.png",
    shortcut: "/image/BM_DEV_Logo.png",
    apple: "/image/BM_DEV_Logo.png",
  },
  description:
    "أنا محمد، مطوّر ويب محترف أقدّم خدمات تصميم وتطوير مواقع احترافية باستخدام Next.js و React و Node.js و Firebase. خبرة في بناء المتاجر الإلكترونية وتطبيقات الويب عالية الأداء.",
  keywords:
    "BM DEV, محمد بومدين, تطوير مواقع, مصمم مواقع, مطور ويب, Next.js, React, Node.js, TailwindCSS, Firebase, Cloudinary, PostgreSQL, MongoDB, تصميم مواقع, متاجر إلكترونية, برمجة مواقع",
  authors: [{ name: "Mohammed Boumedine" }],
  creator: "BM DEV",
  publisher: "BM DEV",
  alternates: {
    canonical: "https://bmdev.com",
    languages: {
      "en-US": "https://bmdev.com/en",
      "fr-FR": "https://bmdev.com/fr",
      "ar-DZ": "https://bmdev.com",
    },
  },

  // -------- Open Graph --------
  openGraph: {
    title: "BM DEV | Full Stack Developer",
    description:
      "Full Stack Web Developer specialized in Next.js, React, Node.js, Firebase, Strapi, Cloudinary, PostgreSQL and MongoDB. I build websites, e-commerce stores and custom apps.",
    url: "https://bmdev.com",
    siteName: "BM DEV Portfolio",
    images: [
      {
        url: "/image/BM_DEV_Logo.png",
        width: 1200,
        height: 630,
        alt: "BM DEV Portfolio",
      },
    ],
    locale: "ar_DZ",
    type: "website",
  },

  // -------- Twitter Cards --------
  twitter: {
    card: "summary_large_image",
    title: "BM DEV | Full Stack Developer",
    description:
      "I’m Mohammed Boumedine, a Full Stack Web Developer specialized in React, Next.js, Node.js, Firebase, Strapi, Cloudinary, and more.",
    images: ["/image/BM_DEV_Logo.png"],
    creator: "@BM_DEV",
  },

  // -------- English Version --------
  en: {
    title: "BM DEV | Full Stack Web Developer",
    description:
      "I'm Mohammed Boumedine, a Full Stack Developer building high-performance websites, e-commerce platforms, and custom apps using React, Next.js, Node.js, Strapi, Firebase, and PostgreSQL.",
    keywords:
      "BM DEV, Mohammed Boumedine, Web Developer, Full Stack Developer, React, Next.js, Node.js, TypeScript, TailwindCSS, Firebase, Cloudinary, PostgreSQL, MongoDB, E-commerce, Web Design",
  },

  // -------- French Version --------
  fr: {
    title: "BM DEV | Développeur Web Full Stack",
    description:
      "Je suis Mohammed Boumedine, Développeur Web Full Stack spécialisé dans la création de sites web, boutiques e-commerce et applications personnalisées avec React, Next.js, Node.js, Strapi, Firebase et PostgreSQL.",
    keywords:
      "BM DEV, Mohammed Boumedine, Développeur Web, Full Stack, Création de sites, Développement Web, React, Next.js, Node.js, Strapi, Firebase, Cloudinary, PostgreSQL, MongoDB, E-commerce, Boutique en ligne",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable}  antialiased`}
      >
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            zIndex: -1,
          }}
        >
          <DarkVeil
            hueShift={23}
            noiseIntensity={0.02}
            scanlineIntensity={0.05}
            speed={0.6}
            scanlineFrequency={10}
            warpAmount={1}
            resolutionScale={1}
          />
        </div>
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html >
  );
}
