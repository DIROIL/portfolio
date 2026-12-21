import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './globals.css';
import '../i18n';

export const metadata: Metadata = {
  title: 'Keumouo Tadaha Diroil James — Data Engineer',
  description: 'Data Engineer | Pipelines, Lakehouse & Data Quality | Python · SQL · Spark · Airflow · Kubernetes · CI/CD',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <Header />
          <main className="container mx-auto px-4 md:px-6 max-w-5xl">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
