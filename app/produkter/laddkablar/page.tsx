import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import ClientLayout from '@/app/ClientLayout';
import Breadcrumbs from '@/components/Breadcrumbs';
import { PRODUCTS } from '@/lib/catalog';
import { breadcrumbJsonLd } from '@/lib/jsonld';

export const metadata: Metadata = {
  title: 'Typ 2-laddkablar – jämför 11 och 22 kW samt längder',
  description: 'Jämför raka Typ 2-laddkablar för 16 A och upp till 11 kW eller 32 A och upp till 22 kW vid trefas. Hitta rätt längd från 3 till 20 meter.',
  alternates: { canonical: 'https://www.cleancharge.se/produkter/laddkablar' },
};

const cables = PRODUCTS.filter(product => product.category === 'laddkablar');
const specification = (product: (typeof cables)[number], label: string) =>
  product.specifications?.find(spec => spec.label === label)?.value ?? '';
const currents = [...new Set(cables.map(product => specification(product, 'Maximal ström')))]
  .sort((a, b) => parseFloat(a) - parseFloat(b));
const image = cables.find(product => product.modelImage)?.modelImage;
const breadcrumb = breadcrumbJsonLd([
  { name: 'Produkter', path: '/produkter' },
  { name: 'Typ 2-laddkablar', path: '/produkter/laddkablar' },
]);

export default function ChargingCablesPage() {
  return (
    <ClientLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <section className="bg-white pt-32 pb-14 sm:pt-36 sm:pb-20">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6">
          <Breadcrumbs items={[
            { name: 'Produkter', href: '/produkter' },
            { name: 'Typ 2-laddkablar', href: '/produkter/laddkablar' },
          ]} />
          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">Typ 2-laddkablar – välj effekt och längd</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">Jämför raka Typ 2-laddkablar för 16 A och upp till 11 kW eller 32 A och upp till 22 kW vid trefas. Här hittar ni alla längder i vårt kabelsortiment.</p>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">Den faktiska laddeffekten begränsas av bilen, laddpunkten och anslutningen. En kabel för 22 kW gör inte att en bil eller laddpunkt med lägre maxeffekt laddar snabbare.</p>
              <Link href="/produkter" className="mt-5 inline-flex min-h-11 items-center font-semibold text-brand-green-interactive underline underline-offset-4">Till hela sortimentet</Link>
            </div>
            {image && <figure>
              <Image src={image.src} alt={image.alt} width={640} height={480} sizes="(max-width: 1023px) 100vw, 40vw" className="h-auto w-full max-h-80 object-contain" />
            </figure>}
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
            {currents.map(current => {
              const variants = cables.filter(product => specification(product, 'Maximal ström') === current)
                .sort((a, b) => parseFloat(specification(a, 'Längd')) - parseFloat(specification(b, 'Längd')));
              const power = specification(variants[0], 'Maximal laddeffekt');
              return <section key={current} className="min-w-0 border-t border-slate-200 pt-6" aria-label={`Typ 2-laddkablar ${current}`}>
                <h2 className="text-2xl font-bold text-slate-900">{current} – upp till {power}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">Välj längd och öppna produkten för specifikationer och offert.</p>
                <ul className="mt-4 divide-y divide-slate-200">
                  {variants.map(product => <li key={product.id}>
                    <Link href={`/produkter/${product.id}`} className="flex min-h-12 items-center py-3 font-semibold text-brand-green-interactive underline underline-offset-4">{product.name}</Link>
                  </li>)}
                </ul>
              </section>;
            })}
          </div>
          <section className="mt-12 max-w-3xl border-t border-slate-200 pt-6">
            <h2 className="text-2xl font-bold text-slate-900">Hur lång laddkabel behöver ni?</h2>
            <p className="mt-4 leading-relaxed text-slate-600">Mät avståndet från ladduttaget till bilens laddport där bilen brukar stå. Räkna med kabelns väg runt bilen och välj tillräcklig marginal för att ansluta utan att sträcka kabeln. Undvik onödig överlängd som ligger i gångstråk och blir svår att hantera.</p>
            <p className="mt-4 leading-relaxed text-slate-600">Kontrollera Typ 2-anslutning och strömklassning för bilen och laddpunkten. Kabelhållare är ett separat tillbehör. Begär offert på produktsidan för att få pris och besked om tillgänglighet.</p>
          </section>
        </div>
      </section>
    </ClientLayout>
  );
}
