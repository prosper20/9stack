import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: {
    default: '9stack - Software Development Agency',
    template: '%s - 9stack',
  },
  description:
    'We build elegant, high-performance websites for premium brands and discerning clients. At 9stack, we blend innovation, design, and precision to deliver a digital experience worthy of distinction.',
   
  metadataBase: new URL('https://www.9stack.co'),

  openGraph: {
    title: '9stack | Software Development Agency',
    description:
      'We build elegant, high-performance websites for premium brands and discerning clients. At 9stack, we blend innovation, design, and precision to deliver a digital experience worthy of distinction.',
    url: 'https://www.9stack.co',
    siteName: '9stack',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: '9stack | Software Development Agency',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: '9stack | Software Development Agency',
    description:
      'We craft elegant, high-performance websites for premium brands and discerning clients. At 9stack, we blend innovation, design, and precision to deliver a digital experience worthy of distinction.',
    images: ['/opengraph-image.png'],
  },

  keywords: [
    'Web Development Agency',
    'Next.js Development',
    'Frontend Development',
    'Backend Development',
    'UI/UX Design',
    'SaaS Product Development',
    'Custom Web Apps',
    'Startup MVPs',
    'Tailwind CSS',
    'TypeScript Experts',
    'Fullstack Development',
    'React Developers',
    'Scalable Web Apps',
    '9stack Agency',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-transparent`}
      >
        <Navbar />
        <main className="overflow-x-hidden">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
