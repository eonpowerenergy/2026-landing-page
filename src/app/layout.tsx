import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Analytics from "@/components/Analytics";


export const metadata: Metadata = {
  metadataBase: new URL("https://eon-power.vercel.app"),
  title: "Portable Solar Power Stations for Off-Grid Africa | Eonpower",
  description:
    "Eonpower provides portable solar power stations built for off-grid Africa. Our solar power stations deliver dependable off-grid power wherever electricity is unavailable.",
  keywords:
    "portable solar power station, solar power station, off grid solar power system, portable solar generator, solar energy solutions Africa, renewable energy for remote areas",

  openGraph: {
    type: "website",
    url: "https://eon-power.vercel.app",
    title: "Portable Solar Power Stations for Off-Grid Africa | Eonpower",
    description:
      "Eonpower provides portable solar power stations built for off-grid Africa.",
    images: [
      {
        url: "/images/eon_logo_two.webp",
        width: 1200,
        height: 630,
        alt: "Eonpower - Portable Solar Power Stations for Off-Grid Africa",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Portable Solar Power Stations for Off-Grid Africa | Eonpower",
    description:
      "Eonpower provides portable solar power stations built for off-grid Africa.",
    images: ["/images/eon_logo_two.webp"],
    creator: "@eonpowerenergy",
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
        className={`antialiased`}
        suppressHydrationWarning={true}
      >
        {/* Google Analytics */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>

        <Analytics />
        {children}
      </body>
    </html>
  );
}