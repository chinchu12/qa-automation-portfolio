import type { Metadata, Viewport } from 'next';
import './globals.css';
import { profile } from '@/data/portfolio';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com';
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {default: 'Reshma CR — Senior QA Automation Engineer / SDET', template: '%s | Reshma CR'},
  description: 'Reshma CR is a Berlin-based Senior QA Automation Engineer / SDET designing reliable Playwright frameworks, CI/CD quality systems and guarded AI-assisted QA workflows.',
  keywords: ['Reshma CR','QA Automation Engineer','SDET','Senior Quality Engineer','Playwright','TypeScript','Berlin','AI Quality Engineering','CI/CD'],
  alternates: {canonical: '/'},
  openGraph: {type:'website', locale:'en_GB', title:'Reshma CR | Engineering Quality. Automating Confidence.', description:profile.summary, siteName:'Reshma CR · Quality Engineering', url:siteUrl, images:[{url:'/og-image.png',width:1200,height:630,alt:'Reshma CR – Engineering quality. Automating confidence.'}]},
  twitter: {card:'summary_large_image', title:'Reshma CR · Quality Engineering', description:profile.summary, images:['/og-image.png']},
  robots: {index:true,follow:true},
};
export const viewport: Viewport = { width:'device-width', initialScale:1, themeColor:'#080d19' };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
