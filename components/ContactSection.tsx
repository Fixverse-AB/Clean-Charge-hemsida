'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { getAvailableProducts, getProduct } from '@/lib/catalog';
import { contactSubjects, organizationTypes, validateContact } from '@/lib/contact';

const fieldClass = 'w-full min-h-12 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-green-interactive';

export default function ContactSection() {
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [subject, setSubject] = useState<string>(contactSubjects[0]);
  const [message, setMessage] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<{ field?: string; message: string } | null>(null);
  const isApplication = subject === 'Kundansökan';
  const selectedProduct = getProduct(productId);

  useEffect(() => {
    const application = searchParams.get('arende') === 'kundansokan';
    const support = searchParams.get('arende') === 'support';
    const product = searchParams.get('product')?.slice(0, 160);
    const id = searchParams.get('productId')?.slice(0, 120) || '';
    const selected = getProduct(id);
    const monta = searchParams.get('arende') === 'monta';
    const grant = searchParams.get('arende') === 'bidrag';
    const project = searchParams.get('arende') === 'projekt';
    setProductId(id);
    setQuantity(id ? (searchParams.get('quantity') ?? '1').slice(0, 20) : '');
    setSubject(application ? 'Kundansökan' : support ? 'Service & Support' : monta ? 'Betalhantering via Monta' : grant ? 'Bidragshjälp' : project ? 'Laddprojekt' : contactSubjects[0]);
    setMessage(selected ? 'Hej! Vi önskar en offert för vald produkt.\n\nVår anläggning och våra frågor: ' : product ? `Hej! Vi vill ha produktinformation och offert för ${product}.\n\nVårt behov och antal: ` : application ? 'Vi vill ansöka om att bli organisationskund hos Clean Charge.\n\nVårt behov av laddutrustning: ' : project ? 'Vi planerar laddning för vår organisation.\n\nAntal platser, användare och ort: ' : '');
    setSubmitted(false);
    setError(id && !selected ? { field: 'productId', message: 'Produkten i länken finns inte i sortimentet. Välj en produkt eller ta bort produktvalet.' } : null);
  }, [searchParams]);

  function showError(message: string, field?: string) {
    setError({ message, field });
    requestAnimationFrame(() => {
      const control = field ? formRef.current?.elements.namedItem(field) : document.getElementById('contact-error');
      if (control instanceof HTMLElement) control.focus();
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get('name') ?? ''), email: String(form.get('email') ?? ''),
      phone: String(form.get('phone') ?? ''), subject,
      organization: String(form.get('organization') ?? ''),
      organizationNumber: String(form.get('organizationNumber') ?? ''),
      organizationType: String(form.get('organizationType') ?? ''),
      ...(!isApplication && productId ? { productId, quantity } : {}),
      message, privacyAccepted: form.get('privacyAccepted') === 'on',
      website: String(form.get('website') ?? ''),
    };
    const validation = validateContact(payload);
    if (!validation.ok) { showError(validation.error, validation.field); return; }
    setError(null);
    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        showError(data.error || 'Kunde inte skicka. Försök igen eller ring 019-760 42 90.', data.field);
        return;
      }
      setSubmitted(true);
    } catch {
      showError('Kunde inte nå servern. Dina uppgifter finns kvar. Försök igen eller ring 019-760 42 90.');
    } finally { setSubmitting(false); }
  }

  const errorProps = (name: string) => ({ 'aria-invalid': error?.field === name || undefined, 'aria-describedby': error?.field === name ? 'contact-error' : undefined });

  return <section className="py-8 sm:py-12 lg:py-14 bg-slate-50">
    <div className="container mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-16 items-start">
      <div className="min-w-0 rounded-[28px] border border-slate-200 bg-white p-5 sm:p-8 lg:p-10">
        {submitted ? <div role="status" className="py-12 space-y-5">
          <h2 className="text-3xl font-bold">{isApplication ? 'Tack för er kundansökan!' : productId && !isApplication ? 'Tack för er offertförfrågan!' : 'Tack för ditt meddelande!'}</h2>
          <p className="text-slate-600 leading-relaxed">{isApplication ? 'Vi har tagit emot ansökan och återkommer efter manuell granskning av organisationen. Detta är inte ett godkänt kundkonto eller ett beslut om fakturakredit.' : productId && !isApplication ? 'Vi har tagit emot er förfrågan och återkommer med ett förslag. Detta är ingen bekräftad beställning.' : 'Vi har tagit emot ditt meddelande och återkommer under kontorstid.'}</p>
          <a href="tel:0197604290" className="inline-flex min-h-11 items-center font-bold text-brand-green-interactive underline">Ring 019-760 42 90</a>
        </div> : <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6" aria-busy={submitting}>
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">{isApplication ? 'Ansök om kundkonto' : 'Kontakta oss'}</h2>
            <p className="text-slate-600 leading-relaxed">{isApplication ? 'Ansökan gäller organisationskunder och handläggs manuellt. Vi återkommer personligen efter granskning. Fakturakredit prövas separat.' : 'Skicka en offertförfrågan, fråga om betalhantering eller välj kundansökan. Vi hanterar ärendet personligen.'}</p>
            <p className="text-sm text-slate-500 mt-3">Fält markerade med * behöver fyllas i.</p>
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label htmlFor="website">Webbplats (lämna tomt)</label>
            <input id="website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="space-y-2">
            <label htmlFor="subject" className="block font-semibold">Ärende *</label>
            <select id="subject" name="subject" value={subject} onChange={(event) => { setSubject(event.target.value); setError(null); }} className={fieldClass} {...errorProps('subject')}>
              {contactSubjects.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          {!isApplication && <fieldset className="space-y-4 border border-slate-200 rounded-2xl p-4 sm:p-5">
            <legend className="px-2 font-bold">Produktförfrågan (valfritt)</legend>
            <div><label htmlFor="productId" className="block font-semibold mb-2">Produkt eller paket</label><select id="productId" name="productId" value={productId} onChange={event => { setProductId(event.target.value); setQuantity(event.target.value ? quantity || '1' : ''); setError(null); }} className={fieldClass} {...errorProps('productId')}><option value="">Ingen särskild produkt</option>{productId && !getProduct(productId) && <option value={productId}>Okänd produkt – välj ur listan</option>}{getAvailableProducts().map(product => <option key={product.id} value={product.id}>{product.name} – {product.variant}</option>)}</select>{selectedProduct?.category === 'laddkablar' && <p className="mt-2 text-sm leading-relaxed text-slate-600" aria-live="polite">Vald kabel: {selectedProduct.name} – {selectedProduct.variant}</p>}</div>
            {productId && <div><label htmlFor="quantity" className="block font-semibold mb-2">Antal *</label><input id="quantity" name="quantity" type="text" inputMode="numeric" autoComplete="off" value={quantity} onChange={event => setQuantity(event.target.value)} required maxLength={4} className={`${fieldClass} max-w-40`} {...errorProps('quantity')} /><p className="text-sm text-slate-600 mt-2">Ange 1–9 999 {getProduct(productId)?.kind === 'paket' ? 'paket' : 'produkter'}. Modell, omfattning och leverans bekräftas i offert. Förfrågan är ingen beställning.</p></div>}
          </fieldset>}
          {isApplication && <fieldset className="space-y-5 border border-slate-200 bg-[#f5f5f7] rounded-2xl p-4 sm:p-5">
            <legend className="px-2 font-bold">Organisationen</legend>
            <div className="space-y-2"><label htmlFor="organization" className="block font-semibold">Organisationens namn *</label><input id="organization" name="organization" autoComplete="organization" required minLength={2} maxLength={160} className={fieldClass} {...errorProps('organization')} /></div>
            <div className="space-y-2"><label htmlFor="organizationNumber" className="block font-semibold">Organisationsnummer *</label><input id="organizationNumber" name="organizationNumber" inputMode="numeric" autoComplete="off" required maxLength={11} placeholder="Exempel: 556016-0680" className={fieldClass} {...errorProps('organizationNumber')} /><p className="text-sm text-slate-500">Svenskt organisationsnummer. För enskild firma eller utländsk organisation, välj Övrigt och kontakta oss utan personnummer.</p></div>
            <div className="space-y-2"><label htmlFor="organizationType" className="block font-semibold">Organisationstyp *</label><select id="organizationType" name="organizationType" defaultValue="" required className={fieldClass} {...errorProps('organizationType')}><option value="">Välj organisationstyp</option>{organizationTypes.map((type) => <option key={type}>{type}</option>)}</select></div>
          </fieldset>}
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="space-y-2"><label htmlFor="name" className="block font-semibold">{isApplication ? 'Kontaktperson' : 'Namn'} *</label><input id="name" name="name" autoComplete="name" required minLength={2} maxLength={120} className={fieldClass} {...errorProps('name')} /></div>
            <div className="space-y-2"><label htmlFor="phone" className="block font-semibold">Telefon</label><input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={fieldClass} {...errorProps('phone')} /></div>
          </div>
          <div className="space-y-2"><label htmlFor="email" className="block font-semibold">E-post *</label><input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required maxLength={254} className={fieldClass} {...errorProps('email')} /></div>
          <div className="space-y-2"><label htmlFor="message" className="block font-semibold">Meddelande *</label><textarea id="message" name="message" value={message} onChange={(event) => setMessage(event.target.value)} rows={6} required minLength={5} maxLength={5000} className={fieldClass} placeholder="Beskriv behov, antal och ort…" {...errorProps('message')} /></div>
          <div className="space-y-2">
            <label className="flex gap-3 items-start cursor-pointer min-h-11 py-2"><input id="privacyAccepted" name="privacyAccepted" type="checkbox" required className="mt-1 w-5 h-5 shrink-0 accent-brand-green-interactive" {...errorProps('privacyAccepted')} /><span className="text-sm leading-relaxed text-slate-600">Jag har läst informationen om hur Clean Charge behandlar personuppgifter för att hantera ärendet. *</span></label>
            <a href="/integritetspolicy" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-brand-green-interactive font-semibold underline">Läs integritetspolicyn (öppnas i ny flik)</a>
          </div>
          {error && <p id="contact-error" role="alert" tabIndex={-1} className="rounded-xl bg-red-50 border border-red-200 text-red-800 p-4">{error.message}</p>}
          <button disabled={submitting} type="submit" className="w-full min-h-[52px] rounded-full px-6 py-4 bg-brand-green-interactive text-white font-bold hover:bg-brand-green-interactive/90 disabled:opacity-60 disabled:cursor-wait">{submitting ? 'Skickar…' : isApplication ? 'Skicka kundansökan' : productId ? 'Skicka offertförfrågan' : 'Skicka meddelande'}</button>
          <p aria-live="polite" className="sr-only">{submitting ? 'Ditt ärende skickas.' : ''}</p>
        </form>}
      </div>
      <aside className="min-w-0 lg:pt-6">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">Vad händer sedan?</h2>
        <ol className="space-y-0">{[
          ['Vi går igenom ert behov', 'En person hos Clean Charge läser ert ärende och stämmer av vad ni behöver hjälp med.'],
          ['Vi återkommer till er', 'Produktval, betalupplägg och leveransvillkor bekräftas i dialog. En förfrågan är ingen beställning.'],
          ['Ni tar ställning till nästa steg', 'Kundansökningar granskas manuellt. Fakturakredit är ett separat beslut. Installationen görs av en behörig elektriker, er egen eller en som vi förmedlar.'],
        ].map(([title,text],index) => <li key={title} className="border-t border-slate-300 py-5 flex gap-4"><span aria-hidden="true" className="text-sm font-semibold text-brand-green-interactive mt-1">{index+1}</span><div><h3 className="font-bold mb-2">{title}</h3><p className="text-sm text-slate-600 leading-relaxed">{text}</p></div></li>)}</ol>
        <div className="mt-7 bg-slate-950 text-white rounded-[28px] p-6 sm:p-8">
          <h2 className="text-2xl font-bold tracking-tight mb-4">En kontakt.<br />Flera delar av laddningen.</h2><p className="text-sm text-slate-300 leading-relaxed mb-4">Utrustning, betalhantering via Monta och bidragshjälp för er organisation.</p>
          <a href="mailto:info@cleancharge.se" className="focus-on-dark inline-flex min-h-11 items-center font-semibold break-all hover:underline">info@cleancharge.se</a><p className="text-sm text-slate-300 leading-relaxed mt-3">Clean Charge AB<br />Mogatan 11A, 702 13 Örebro</p>
        </div>
        <div className="mt-8 space-y-4 text-sm text-slate-600"><p>Teknik &amp; drift: Rávon Eric Albin Strawder<br /><a href="tel:0722110026" className="inline-flex min-h-11 items-center text-brand-green-interactive font-semibold">072-211 00 26</a></p><p>Inköp: Elisabeth Lindh<br /><a href="tel:019333099" className="inline-flex min-h-11 items-center text-brand-green-interactive font-semibold">019-33 30 99</a></p></div>
      </aside>
    </div>
  </section>;
}
