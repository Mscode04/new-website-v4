import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AliveBackground from "@/components/layout/AliveBackground";
import InteractiveGlow from "@/components/layout/InteractiveGlow";
import WaitlistModal from "@/components/layout/WaitlistModal";
import FloatingWaitlistButton from "@/components/layout/FloatingWaitlistButton";
import Script from "next/script";
import { siteConfig } from "@/config/site";

// We'll use traditional link tags for fonts to bypass the Node ENOTFOUND error


export const metadata: Metadata = {
  title: "ZLAQA AI | Best AI Speech Therapy & Zero-Barrier Speech Intelligence Platform",
  description: "ZLAQA AI is the best AI speech therapy platform, offering zero-barrier speech intelligence, real-time voice analysis, personalized insights, and continuous speech therapy care.",
  keywords: ["AI speech therapy", "best speech therapy platform", "speech intelligence", "voice analysis", "speech therapist app", "articulation exercises", "ZLAQA"],
  openGraph: {
    title: "ZLAQA AI | Best AI Speech Therapy Platform",
    description: "Zero-barrier AI speech therapy and real-time voice intelligence platform.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth transition-colors duration-300">
      {/* 
        Theme script to prevent flash of unstyled content
      */}
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                  const savedTheme = localStorage.getItem('theme');
                  let isDark = false;
                  if (savedTheme) {
                      isDark = savedTheme === 'dark';
                  }
                  document.documentElement.classList.toggle('dark', isDark);
              })();
            `,
          }}
        />
        <link rel="canonical" href="https://www.zlaqa.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&family=Outfit:wght@400;500;600;700;900&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{__html: `
          :root {
            --font-inter: 'Inter', sans-serif;
            --font-outfit: 'Outfit', sans-serif;
          }
        `}} />
        
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "ZLAQA",
              "legalName": "SLAQ AI Labs Private Limited",
              "founder": "Shaheen KP",
              "url": "https://www.zlaqa.com",
              "logo": "https://www.zlaqa.com/zlaqa-logo.png",
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "support@zlaqa.com",
                "contactType": "customer support"
              },
              "sameAs": [
                "https://www.linkedin.com/company/zlaqa/",
                "https://www.instagram.com/zlaqa.ai"
              ]
            })
          }}
        />

        {/* Medical Business Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              "name": "ZLAQA AI Labs",
              "description": "Zero-Barrier Speech Intelligence and AI Speech Therapy platform.",
              "url": "https://www.zlaqa.com",
              "telephone": "918089124307",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Kozhikode",
                "addressRegion": "Kerala",
                "addressCountry": "IN"
              },
              "areaServed": {
                "@type": "AdministrativeArea",
                "name": "Kerala, India"
              }
            })
          }}
        />

        {/* Software Application Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": "ZLAQA Speech Intelligence",
              "applicationCategory": "HealthApplication",
              "operatingSystem": "Web, iOS, Android",
              "offers": {
                "@type": "Offer",
                "price": "449.00",
                "priceCurrency": "INR"
              }
            })
          }}
        />
      </head>
      <body className={`font-sans selection-green min-h-screen tracking-tight antialiased bg-[#FAFAFC] dark:bg-[#0a0a0a] relative z-0`}>
        <AliveBackground />
        <InteractiveGlow />
        
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XK37D6DG23"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-XK37D6DG23');
          `}
        </Script>
        
        {/* Microsoft Clarity (100% Free Heatmaps & Session Recording) */}
        {siteConfig.clarity?.projectId && (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];
                  y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${siteConfig.clarity.projectId}");
            `}
          </Script>
        )}
        
        {/* Micro-Noise Texturing Layer */}
        <div 
          className="fixed inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.06] mix-blend-overlay z-[9999]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />
        <Navbar />
        <WaitlistModal />
        <main className="relative z-10 w-full">
          {children}
        </main>
        <Footer />

        <FloatingWaitlistButton />
      </body>
    </html>
  );
}
