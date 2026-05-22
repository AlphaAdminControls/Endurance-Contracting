import './globals.css';
import Nav from './components/Nav';
import Footer from './components/Footer';

export const metadata = {
  title: 'Endurance Contracting | Elite Roofing — Metro Atlanta',
  description: 'BBB A+ Rated roofing contractor serving Metro Atlanta. Storm damage, residential, commercial, gutters. 12-angle forensic inspections, insurance-grade documentation. Call 404.408.3317.',
  metadataBase: new URL('https://www.endurancecontracting.com'),
  alternates: { canonical: '/' },
  verification: { google: 'bDYuLbM92khCWONj-2FTgUHUtNqattQJAJTuaoWe97U' },
  openGraph: {
    title: 'Endurance Contracting | Elite Roofing — Metro Atlanta',
    description: 'BBB A+ Rated roofing contractor serving Metro Atlanta.',
    url: 'https://www.endurancecontracting.com',
    siteName: 'Endurance Contracting',
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@200;300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RoofingContractor",
              "name": "Endurance Contracting",
              "url": "https://www.endurancecontracting.com",
              "telephone": "+14044083317",
              "email": "sales@endurancecontracting.com",
              "description": "BBB A+ Rated roofing contractor serving Metro Atlanta. Residential, commercial, storm damage, gutters, inspections.",
              "areaServed": "Metro Atlanta, GA",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "addressRegion": "GA",
                "addressCountry": "US"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5.0",
                "reviewCount": "47"
              },
              "sameAs": [
                "https://www.facebook.com/people/Endurance-Contracting/61580465472208/"
              ]
            })
          }}
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
