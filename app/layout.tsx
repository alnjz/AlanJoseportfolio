import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/EditorialMotion";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Alan Jose — Software Developer | AI, ML & Web Development",
    template: "%s | Alan Jose",
  },
  description:
    "Personal portfolio of Alan Jose, a Software Developer and BCA graduate from Malappuram, Kerala, India specialising in Artificial Intelligence, Machine Learning, Computer Vision, and Web Development.",
  keywords: [
    "Alan Jose",
    "Software Developer",
    "BCA Graduate",
    "Artificial Intelligence",
    "Machine Learning",
    "Computer Vision",
    "Web Development",
    "Python",
    "Next.js",
    "Malappuram",
    "Kerala",
  ],
  authors: [{ name: "Alan Jose", url: "https://github.com/alnjz" }],
  creator: "Alan Jose",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon/aj-monogram.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Alan Jose — Software Developer",
    description:
      "BCA graduate passionate about software development, Artificial Intelligence, Computer Vision, and modern web technologies.",
    type: "website",
    locale: "en_IN",
    siteName: "Alan Jose Portfolio",
    images: [
      {
        url: "/images/alan-home.jpg",
        width: 1024,
        height: 1024,
        alt: "Alan Jose — Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alan Jose — Software Developer",
    description:
      "Software Developer & BCA graduate specialising in AI, Machine Learning, Computer Vision, and Web Development.",
    images: ["/images/alan-home.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="bg-[#0B1220] text-[#F1F5F9] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#3478F6] focus:px-4 focus:py-2 focus:text-xs focus:font-mono focus:uppercase focus:tracking-widest focus:text-[#F1F5F9]"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
