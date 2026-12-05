import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface FloatingWhatsAppProps {
  hidden?: boolean;
}

export function FloatingWhatsApp({ hidden }: FloatingWhatsAppProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 380);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (hidden || !visible) return null;

  const url = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(
    'Merhaba Rıdvan Halı, dijital kataloğunuz hakkında bilgi almak istiyorum.'
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp ile İletişime Geç"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 pl-4 pr-5 py-3 rounded-full bg-obsidian text-alabaster border border-white/15 shadow-[0_14px_34px_rgba(21,20,18,0.28)] hover:bg-bronze transition-all duration-300 group"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <MessageCircle className="w-4 h-4 text-champagne group-hover:text-white transition-colors" />
      <span className="text-xs font-semibold tracking-wide hidden sm:inline">WhatsApp Bilgi</span>
    </a>
  );
}

