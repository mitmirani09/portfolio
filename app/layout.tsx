import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-cyan-theta-zmgbehoc41.vercel.app"),
  title: 'Mit Mirani | Full-Stack Developer & Creative Technologist',
  description: 'Full-stack developer specializing in scalable architectures, modern frameworks, and fluid user experiences. Building the future, one line of code at a time.',
  keywords: ['Full-Stack Developer', 'React', 'Next.js', 'TypeScript', 'Portfolio', 'Web Developer', 'Mumbai'],
  authors: [{ name: 'Mit Mirani' }],
  creator: 'Mit Mirani',
  publisher: 'Mit Mirani',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://mitmirani.me',
    siteName: 'Mit Mirani Portfolio',
    title: 'Mit Mirani | Full-Stack Developer & Creative Technologist',
    description: 'Full-stack developer specializing in scalable architectures, modern frameworks, and fluid user experiences.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mit Mirani | Full-Stack Developer',
    description: 'Full-stack developer specializing in scalable architectures and modern frameworks.',
    creator: '@mitmirani09',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} bg-slate-950 h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">{children}</body>
    </html>
  );
}
