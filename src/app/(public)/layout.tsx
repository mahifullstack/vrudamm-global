import type { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatbotWidget from '@/components/ChatbotWidget';
import ScrollProgress from '@/components/ScrollProgress';
import { LanguageProvider } from '@/components/LanguageProvider';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';

export default async function PublicLayout({ children }: { children: ReactNode }) {
  await ensureInitialized();
  const [products, settingsPage] = await Promise.all([
    Repositories.products.findAll({ isActive: true }, { createdAt: 1 }).catch(() => []),
    Repositories.pages.findOne({ pageKey: 'settings' }).catch(() => null),
  ]);

  const footerProducts = products.map((p) => ({
    name: String(p.name || '').replace(/^Dehydrated\s+/i, ''),
    slug: String(p.slug || ''),
  }));

  const settings = settingsPage?.sections || {};

  return (
    <LanguageProvider>
      <ScrollProgress />
      <Navbar />
      <main>{children}</main>
      <Footer products={footerProducts} settings={settings} />
      <ChatbotWidget />
    </LanguageProvider>
  );
}
