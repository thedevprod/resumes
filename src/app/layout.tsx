import type { Metadata, Viewport } from 'next';
import './globals.css';
import { CookieConsentBanner } from '@/components/legal/CookieConsentBanner';

const baseUrl = 'https://cvlyom.online';

export const viewport: Viewport = {
  themeColor: '#1e40af',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'cvlyom - Multilingual Resume Studio | Arabic, English & French CV Maker',
    template: '%s | cvlyom',
  },
  description:
    'Craft ATS-compliant, recruiter-ready resumes in Arabic (with native RTL), English, and French. 10 curated professional templates, section-aware pagination, and instant high-resolution vector PDF export on cvlyom.online.',
  keywords: [
    // English keywords
    'resume builder',
    'cv maker',
    'multilingual resume builder',
    'arabic resume builder',
    'arabic cv maker',
    'rtl resume maker',
    'ats friendly resume',
    'free resume builder',
    'vector pdf resume',
    'professional cv builder',
    'online resume generator',
    'cvlyom',
    // Arabic keywords
    'سيرة ذاتية',
    'صانع السيرة الذاتية',
    'نموذج سيرة ذاتية',
    'انشاء سيرة ذاتية احترافية',
    'سيرة ذاتية باللغة العربية',
    'تصميم cv',
    'قوالب سيرة ذاتية',
    'عمل سيرة ذاتية مجانا',
    'تحميل سيرة ذاتية pdf',
    // French keywords
    'créateur de cv',
    'faire un cv',
    'cv en ligne',
    'cv multilingue',
    'modèle de cv gratuit',
    'générateur de cv',
    'cv professionnel pdf',
  ],
  authors: [{ name: 'cvlyom Team', url: baseUrl }],
  creator: 'cvlyom',
  publisher: 'cvlyom',
  applicationName: 'cvlyom',
  category: 'productivity',
  alternates: {
    canonical: baseUrl,
    languages: {
      'x-default': baseUrl,
      'en': `${baseUrl}?lang=en`,
      'ar': `${baseUrl}?lang=ar`,
      'fr': `${baseUrl}?lang=fr`,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_DZ', 'fr_FR'],
    url: baseUrl,
    siteName: 'cvlyom',
    title: 'cvlyom - Professional Multilingual Resume Studio',
    description:
      'Universal multilingual resume builder with native Arabic RTL, English, and French typography. 10 curated models, section-aware page breaks, and recruiter-ready vector PDF exports.',
    images: [
      {
        url: '/icon.png',
        width: 1254,
        height: 1254,
        alt: 'cvlyom - Professional Multilingual Resume Studio',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'cvlyom - Professional Multilingual Resume Studio',
    description:
      'Build ATS-ready resumes in Arabic (with native RTL), English, and French. Clean pagination, vector PDF export, and zero monthly subscriptions on cvlyom.online.',
    images: ['/icon.png'],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.png', sizes: 'any', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/icon.png',
    apple: [
      { url: '/icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
};

const jsonLdStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${baseUrl}/#website`,
      url: baseUrl,
      name: 'cvlyom',
      description:
        'Professional Multilingual Resume Builder with native Arabic RTL, English, and French typography.',
      inLanguage: ['en', 'ar', 'fr'],
      publisher: {
        '@id': `${baseUrl}/#organization`,
      },
    },
    {
      '@type': 'Organization',
      '@id': `${baseUrl}/#organization`,
      name: 'cvlyom',
      url: baseUrl,
      logo: `${baseUrl}/icon.png`,
      email: 'thedevmoses@gmail.com',
      telephone: '+213770722942',
      contactPoint: [
        {
          '@type': 'ContactPoint',
          email: 'thedevmoses@gmail.com',
          telephone: '+213770722942',
          contactType: 'customer support',
          availableLanguage: ['English', 'Arabic', 'French'],
        },
      ],
    },
    {
      '@type': 'WebApplication',
      '@id': `${baseUrl}/#webapp`,
      name: 'cvlyom Resume Studio',
      url: baseUrl,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript. Requires HTML5.',
      offers: [
        {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          name: 'Free Tier',
          description: 'Create and export 1 professional resume for free.',
        },
        {
          '@type': 'Offer',
          price: '9',
          priceCurrency: 'USD',
          name: 'Plus Tier',
          description: 'One-time purchase for 3 resumes with unlimited vector PDF exports.',
        },
        {
          '@type': 'Offer',
          price: '19',
          priceCurrency: 'USD',
          name: 'Full Tier',
          description:
            'One-time purchase for unlimited resumes, all 10 templates, and full interactive design controls.',
        },
      ],
      featureList: [
        'Native Arabic RTL support with curated Arabic typography (Cairo, Almarai, Tajawal, Amiri, Changa)',
        'English and French resume templates',
        '10 ATS-friendly professional layouts',
        'Section-aware clean page breaking without content clipping',
        'Sub-second high-resolution vector PDF export engine',
        'Strict one-time lifetime purchase with zero recurring subscriptions',
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${baseUrl}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Can I build an Arabic resume with native Right-to-Left (RTL) formatting?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. cvlyom offers first-class native Arabic RTL support with curated Arabic typography (Cairo, Almarai, Tajawal, Amiri, Changa), perfect text flow, and section-aware pagination.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are cvlyom resume templates ATS-friendly?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. All 10 cvlyom templates use clean semantic hierarchy, standard section headings, and selectable text that Applicant Tracking Systems (ATS) can parse effortlessly.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does cvlyom handle page breaks across multiple pages?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'cvlyom features a dynamic per-card available space calculation engine that automatically avoids cutting text or cards across page boundaries, moving them cleanly to the top of the next page with natural margins.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does cvlyom require a recurring monthly subscription?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. cvlyom enforces strict one-time lifetime purchases ($0 free, $9 plus, $19 full) with zero recurring monthly or yearly subscription billing.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I download or export my resume?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can export your resume instantly as a high-resolution, vector-crisp PDF with zero watermarks directly from the cvlyom editor header.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Curated Arabic Font Library */}
        <link
          href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700;800&family=Almarai:wght@300;400;700;800&family=Amiri:ital,wght@0,400;0,700;1,400&family=Aref+Ruqaa:wght@400;700&family=Cairo:wght@300;400;500;600;700;800;900&family=Changa:wght@300;400;500;600;700;800&family=El+Messiri:wght@400;500;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&family=Mada:wght@300;400;500;600;700&family=Marhey:wght@300;400;600;700&family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&family=Noto+Sans+Arabic:wght@300;400;500;600;700;800&family=Readex+Pro:wght@300;400;500;600;700&family=Reem+Kufi:wght@400;600;700&family=Rubik:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Scheherazade+New:wght@400;700&family=Tajawal:wght@300;400;500;700;800&display=swap"
          rel="stylesheet"
        />
        {/* Curated Latin Sans & Tech Monospace Library */}
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Cabin:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Fira+Code:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Lato:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Manrope:wght@300;400;500;600;700;800&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Nunito:ital,wght@0,300;0,400;0,600;0,700;1,400&family=Open+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Roboto:wght@300;400;500;700&family=Source+Code+Pro:wght@400;600;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Work+Sans:ital,wght@0,300;0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        {/* Curated Latin Serif & Executive Classical Library */}
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,600;0,6..96,700;1,6..96,400&family=Cinzel:wght@400;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Merriweather:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Prata&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdStructuredData) }}
        />
      </head>
      <body className="app-body min-h-full flex flex-col bg-slate-50 text-slate-900">
        {children}
        <CookieConsentBanner />
      </body>
    </html>
  );
}
