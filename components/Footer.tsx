'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Youtube, Instagram, Mail, Phone, MapPin, Zap, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#f5f5f7] text-slate-600 pt-12 sm:pt-16 pb-24 border-t border-slate-100 font-monta">
      <div className="container mx-auto px-4 sm:px-6 2xl:max-w-[1440px] 3xl:max-w-[1600px]">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 md:gap-16 mb-10 sm:mb-14">
          <div className="space-y-6 sm:space-y-10 col-span-2 sm:col-span-2 md:col-span-2 lg:col-span-1">
            <div className="space-y-4">
              <div className="flex items-center">
                <Image
                  src="/images/brand/cc-logo.png"
                  alt="Clean Charge AB"
                  width={200}
                  height={50}
                  className="h-10 w-auto object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const fallback = document.getElementById('footer-text-logo-fallback');
                    if (fallback) fallback.classList.remove('hidden');
                  }}
                />
                <span id="footer-text-logo-fallback" className="hidden text-2xl font-black text-slate-900 tracking-tighter uppercase font-sans">
                  Clean Charge<span className="text-brand-green-interactive">.</span>
                </span>
              </div>
              <div className="space-y-3">
                <span className="text-[13px] font-medium text-slate-600">Fabrikat och betalplattform</span>
                <div className="flex flex-wrap items-center gap-6">
                  {['MONTA', 'ZAPTEC', 'EASEE', 'PERIFIC'].map((brand) => (
                    <span key={brand} className="text-sm font-black text-slate-600 hover:text-brand-green-interactive transition-opacity">{brand}</span>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-slate-600 font-medium leading-relaxed max-w-xs">
              Laddutrustning, betalhantering via Monta och bidragshjälp för organisationer i hela Sverige. Zaptec-partner och Monta-operatör. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.
            </p>
            <div className="flex space-x-4">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/cleancharge', label: 'Facebook' },
                { Icon: Linkedin, href: 'https://www.linkedin.com/company/clean-charge-ab', label: 'LinkedIn' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center hover:bg-cc-green transition-all group"
                >
                  <Icon className="w-5 h-5 text-slate-700 group-hover:text-white group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-sans text-sm leading-normal tracking-normal font-semibold mb-4 text-brand-green-interactive">Lösningar</h2>
            <ul className="space-y-1">
              {[
                { label: 'Kundansökan', href: '/kontakt?arende=kundansokan' },
                { label: 'För Företag', href: '/foretag' },
                { label: 'För BRF', href: '/laddbox-brf' },
                { label: 'För Samfällighet', href: '/samfallighet' },
                { label: 'Publik Laddning', href: '/publik' },
                { label: 'Snabbladdning (DC)', href: '/dc-laddstation' },
                { label: 'Betallösningar via Monta', href: '/monta' },
                { label: 'Laddning i hela Sverige', href: '/hela-sverige' },
                { label: 'Laddbox Örebro', href: '/laddbox-orebro' },
                { label: 'Produkter', href: '/produkter' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors inline-flex items-center min-h-[44px]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm leading-normal tracking-normal font-semibold mb-4 text-brand-green-interactive">Support</h2>
            <ul className="space-y-1">
              {[
                { label: 'Kunskapsbank', href: '/kunskap' },
                { label: 'Rätt till laddpunkt i BRF', href: '/ratt-till-laddpunkt-brf' },
                { label: 'Support & Manualer', href: '/support' },
                { label: 'Installation och ansvar', href: '/support#installation' },
                { label: 'Monta Hjälpcenter', href: 'https://monta.com/help' },
                { label: 'Ladda bilen-bidraget 2026', href: '/ladda-bilen-bidrag' },
                { label: 'Vad kostar laddbox?', href: '/vad-kostar-laddbox' },
                { label: 'Bästa laddboxen 2026', href: '/basta-laddboxen' },
                { label: 'Lastbalansering för laddbox', href: '/lastbalansering-laddbox' },
                { label: 'Individuell debitering', href: '/individuell-debitering-laddbox' },
                { label: 'Projektexempel: BRF med 20 platser', href: '/projektexempel-brf-laddning' },
                { label: 'Felanmälan', href: '/kontakt' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors inline-flex items-center min-h-[44px]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1 min-w-0">
            <h2 className="font-sans text-sm leading-normal tracking-normal font-semibold mb-4 text-brand-green-interactive">Kontakt</h2>
            <ul className="space-y-1">
              <li><Link href="/om-oss" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors inline-flex items-center min-h-[44px]">Om oss</Link></li>
              <li><span className="text-sm font-bold text-slate-600">Mogatan 11A, 702 13 Örebro</span></li>
              <li><a href="mailto:info@cleancharge.se" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors block w-full min-w-0 py-3 min-h-[44px] [overflow-wrap:anywhere]">info@cleancharge.se</a></li>
              <li><a href="tel:0197604290" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors inline-flex items-center min-h-[44px]">019-760 42 90</a></li>
              <li className="pt-4 space-y-1">
                <p className="text-sm font-bold text-slate-800 leading-tight">Rávon Eric Albin Strawder</p>
                <p className="text-[13px] font-black text-brand-green-interactive uppercase tracking-widest">Teknik & Drift</p>
                <a href="tel:0722110026" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors flex items-center min-h-[44px]">072-211 00 26</a>
                <a href="mailto:ravon.strawder@cleancharge.se" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors block w-full min-w-0 py-3 min-h-[44px] [overflow-wrap:anywhere]">ravon.strawder@cleancharge.se</a>
              </li>
              <li className="pt-4 space-y-1">
                <p className="text-sm font-bold text-slate-800 leading-tight">Elisabeth Lindh</p>
                <p className="text-[13px] font-black text-brand-green-interactive uppercase tracking-widest">Inköp</p>
                <a href="tel:019333099" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors flex items-center min-h-[44px]">019-33 30 99</a>
                <a href="mailto:elisabeth.lindh@cleancharge.se" className="text-sm font-bold text-slate-600 hover:text-brand-green-interactive transition-colors block w-full min-w-0 py-3 min-h-[44px] [overflow-wrap:anywhere]">elisabeth.lindh@cleancharge.se</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 sm:pt-8 border-t border-slate-100 flex flex-col gap-6 sm:gap-8 md:flex-row md:justify-between md:items-center">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-center space-x-6">
              <p className="text-[13px] font-medium text-slate-600">© 2026 Clean Charge AB</p>
              <div className="h-4 w-px bg-slate-100"></div>
              <Image
                src="/images/brand/monta-soc2.png"
                width={80}
                height={32}
                className="h-8 w-auto opacity-30 grayscale"
                alt="Monta SOC 2 Type II-certifierad plattform"
                unoptimized
              />
            </div>
            <div className="hidden md:block h-4 w-px bg-slate-100"></div>
            <p className="text-[13px] md:text-[13px] font-medium text-slate-600">Design by Rávon Eric Albin Strawder & AI</p>
          </div>
          <div className="flex flex-wrap gap-4 sm:gap-6 md:gap-12 justify-center md:justify-end">
            <Link href="/integritetspolicy" className="inline-flex items-center min-h-11 text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Integritetspolicy</Link>
            <Link href="/villkor" className="inline-flex items-center min-h-11 text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Köpvillkor</Link>
            <Link href="/cookies" className="inline-flex items-center min-h-11 text-[13px] font-medium text-slate-600 hover:text-slate-900 transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
