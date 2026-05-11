import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-white/40 text-sm">
          <span className="font-semibold text-white/60">DevFolio</span> — Hecho por developers, para developers
        </div>
        <div className="flex items-center gap-6 text-white/40 text-sm">
          <Link href="https://github.com" className="hover:text-white/60 transition-colors">GitHub</Link>
          <Link href="https://twitter.com" className="hover:text-white/60 transition-colors">Twitter</Link>
          <Link href="mailto:hello@devfolio.app" className="hover:text-white/60 transition-colors">Contacto</Link>
        </div>
      </div>
    </footer>
  );
}
