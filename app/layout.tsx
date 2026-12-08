import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SHARED } from "@/lib/config";

export const metadata: Metadata = {
  title: "one click — تسويق عقاري متكامل",
  description: "إعلانات جوجل وميتا وصفحات هبوط وتتبّع للمطورين وشركات التسويق العقاري في مصر والسعودية.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

// يطبّق الثيم المحفوظ قبل أول رسم عشان مايحصلش وميض
const themeInit = `try{var t=localStorage.getItem('oc-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
        {SHARED.gtagId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SHARED.gtagId}`} strategy="afterInteractive" />
            <Script id="gtag" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${SHARED.gtagId}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
