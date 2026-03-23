// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google'; // Exemplo de importação de fonte
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Maia Atelier - Bolsas de Crochê Artesanais',
  description: 'Descubra bolsas de crochê exclusivas e modernas, feitas à mão com paixão e arte no Maia Atelier.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
