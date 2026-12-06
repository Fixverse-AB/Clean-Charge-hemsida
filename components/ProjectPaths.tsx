import Link from 'next/link';
import Image from 'next/image';
import { installationShort } from '@/lib/offering';

export default function ProjectPaths() {
  return <section id="laddprojekt" className="py-16 sm:py-24 scroll-mt-28 bg-white">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-5 md:gap-14 items-end mb-8 sm:mb-12">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.08] max-w-xl">Utrustningen är början.<br />Platsen avgör resten.</h2>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-lg">Vi hjälper er att knyta ihop utrustning, betalhantering och bidragsfrågor. Börja med förutsättningarna för er organisation.</p>
      </div>
      <figure className="mb-9 sm:mb-12"><div className="relative aspect-[4/3] sm:aspect-[2.2/1] overflow-hidden rounded-[28px]"><Image src="/images/hero/juice-YX-BmnafcJE-unsplash.jpg" alt="Laddmiljö med ansluten elbil, laddkabel och laddstolpe vid en byggnad" fill sizes="(max-width: 1279px) 95vw, 1232px" className="object-cover object-[50%_75%]" /></div></figure>
      <div className="grid md:grid-cols-2 gap-9 md:gap-20">
        {[['Laddning där ni arbetar.', 'Samordna utrustning och betalning för verksamhetsfordon, personal och besökare.', [['Företag','/foretag'],['Fastighetsbolag','/fastighetsbolag']]], ['Laddning där ni bor.', 'Ge styrelsen ett tydligt underlag för produktval, användning och betalhantering.', [['Bostadsrättsförening','/brf'],['Samfällighet','/samfallighet']]]].map(([title,description,links]) => <article key={title as string}><h3 className="text-2xl sm:text-3xl mb-4">{title as string}</h3><p className="text-slate-600 leading-relaxed max-w-lg mb-4">{description as string}</p><div className="flex flex-wrap gap-x-6 gap-y-1">{(links as string[][]).map(([label,href]) => <Link key={href} href={href} className="inline-flex min-h-11 items-center text-brand-green-interactive font-semibold underline underline-offset-4">{label}</Link>)}</div></article>)}
      </div>
      <p className="text-xs text-slate-500 mt-8">{installationShort}</p>
      <div className="mt-12 sm:mt-16 bg-[#f5f5f7] rounded-[28px] p-7 sm:p-10 grid md:grid-cols-[1fr_auto] gap-6 items-center"><div><h3 className="text-2xl sm:text-3xl mb-4">Ta bidragsfrågan från början.</h3><p className="text-slate-600 leading-relaxed max-w-2xl">Vi hjälper er med bedömning, underlag, ansökan och uppföljning. Kontrollera reglerna före bindande köp. Myndigheten beslutar om stöd.</p></div><Link href="/ladda-bilen-bidrag" className="inline-flex min-h-11 items-center text-brand-green-interactive font-semibold underline underline-offset-4">Läs om bidragshjälp</Link></div>
    </div>
  </section>;
}
