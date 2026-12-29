import type { Metadata, Viewport } from "next";
import { Archivo, Reenie_Beanie } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Contact from "@/components/Contact";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

// Only for the scribble in the hero, so it loads when that is on the page.
const handwriting = Reenie_Beanie({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handwriting",
  display: "swap",
  preload: false,
});

const title = "Ho Duc Hoang Quan | Developer";
const description =
  "Developer in Ho Chi Minh City, building web apps from the interface to the code behind it.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Ho Duc Hoang Quan" },
  description,
  keywords: [
    "Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Ho Duc Hoang Quan" }],
  creator: "Ho Duc Hoang Quan",
  openGraph: { title, description, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs before paint so the saved theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`relative ${archivo.variable} ${handwriting.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SmoothScroll />
        <Header />
        <main className="contents">{children}</main>
        <Contact />
      </body>
    </html>
  );
}
