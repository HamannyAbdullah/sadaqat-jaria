import type { Metadata, Viewport } from 'next';
import { Amiri, Cairo } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import InstallAppButton from '@/components/InstallAppButton';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['300', '400', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#0a1128',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: 'صدقات جارية — منصة الصدقات الجارية الرقمية المتكاملة',
  description: 'أنشئ صفحة صدقة جارية إلكترونية متكاملة باسم فقيدك في ثوانٍ معدودة، لتكون نوراً له في قبره وأجراً مستداماً إلى يوم القيامة، تضم المصحف الشريف بتلاوة الشيخ محمد الفقيه، المسبحة الرقمية، والمكتبة الإسلامية.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'صدقات جارية',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className={`${amiri.variable} ${cairo.variable}`}>
      <body className="font-cairo bg-[#060b17] text-pearl-100 min-h-screen selection:bg-holo-cyan selection:text-midnight-950 flex flex-col relative overflow-x-hidden midnight-pattern-bg">
        
        <ServiceWorkerRegister />
        <Navbar />
        
        <main className="flex-1 relative z-10 pt-14 sm:pt-16">
          {children}
        </main>

        <Footer />

        {/* Global Floating Cyan Holographic PWA Install Button (Bottom-Center) */}
        <InstallAppButton variant="floating" />

        {/* Global Floating WhatsApp Button */}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
