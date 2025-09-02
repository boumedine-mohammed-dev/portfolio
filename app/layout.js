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
  openGraph: {
    title: "BM DEV | Full Stack Developer",
    description:
      "Full Stack Web Developer specialized in Next.js, React, Node.js, Firebase, Strapi, Cloudinary, PostgreSQL and MongoDB. I build websites, e-commerce stores and custom apps.",
    url: "https://bmdevportfolio.vercel.app",
    siteName: "BM DEV Portfolio",
    images: [
      {
        url: "/image/BM_DEV_Logo.png",
        width: 1200,
        height: 630,
        alt: "BM DEV Portfolio",
      },
    ],
    type: "website",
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
