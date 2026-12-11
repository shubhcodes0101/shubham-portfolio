import Script from "next/script";





import SmoothScroll from "@/components/animations/SmoothScroll";





import type { Metadata } from "next";
import {
  Bebas_Neue,
  DM_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const displayFont = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  metadataBase: new URL("https://www.shubhamreddy.in"),

  title: {
    default: "Shubham Reddy | Web Developer in Surat, India",
    template: "%s | Shubham Reddy",
  },

  description:
    "I'm Shubham Reddy, a web developer based in Surat, India. I build modern websites, business websites and creative digital experiences for brands and businesses.",

  applicationName: "Shubham Reddy Portfolio",

  keywords: [
    "Shubham Reddy",
    "Web Developer",
    "Web Developer in Surat",
    "Freelance Web Developer Surat",
    "Website Development",
    "Business Website Development",
    "React Developer",
    "Next.js Developer",
  ],

  authors: [{ name: "Shubham Reddy", url: "https://shubhamreddy.in" }],
  creator: "Shubham Reddy",
  publisher: "Shubham Reddy",

  alternates: {
    canonical: "/",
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

  openGraph: {
    title: "Shubham Reddy | Web Developer",
    description:
      "Explore the portfolio, projects and creative work of Shubham Reddy, a web developer based in Surat, India.",
    url: "https://www.shubhamreddy.in",
    siteName: "Shubham Reddy",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shubham Reddy | Web Developer",
    description:
      "Building modern websites and creative digital experiences.",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
<body
  className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
>

<SmoothScroll />

<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-CRH26HTM7X"
  strategy="afterInteractive"
/>

<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-CRH26HTM7X');
  `}
</Script>

{children}

</body>
    </html>
  );
}
