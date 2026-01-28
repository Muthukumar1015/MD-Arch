import { playfair, montserrat, cormorant } from '@/fonts';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import '@/styles/globals.css';

export const metadata = {
  title: 'MD Styles | Modern Architecture & Design Studio',
  description: 'MD Styles is a premier architecture and design studio creating innovative, sustainable spaces that inspire. Over 25 years of excellence in architectural design, interior design, and urban planning.',
  keywords: 'architecture, design studio, interior design, urban planning, sustainable architecture, MD Styles',
  authors: [{ name: 'MD Styles Architecture' }],
  openGraph: {
    title: 'MD Styles | Modern Architecture & Design Studio',
    description: 'Creating innovative architectural solutions that inspire and endure.',
    type: 'website',
    locale: 'en_US',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${montserrat.variable} ${cormorant.variable}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
