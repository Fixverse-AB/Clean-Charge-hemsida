export default function MontaFlow({ id, headingAs = 'h3' }: { id: string; headingAs?: 'h2' | 'h3' }) {
  const Heading = headingAs;
  return <div role="group" aria-label="Så planeras betalningen" className="border-t border-white/30 pt-7 sm:pt-9 mt-9 sm:mt-12">
    <Heading id={id} className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">Tre frågor för ert betalupplägg.</Heading>
    <p className="text-sm text-blue-50 leading-relaxed max-w-2xl mb-6">Vi stämmer av användning, utrustning och avtalsvillkor tillsammans.</p>
    <ol className="grid md:grid-cols-3 gap-6 md:gap-10">{[
      ['Användare', 'Vilka ska få ladda?', 'Boende, personal eller besökare – vi börjar med vilka som ska använda laddningen.'],
      ['Tariff', 'Hur ska laddningen prissättas?', 'Vi går igenom önskad prissättning och betalningsansvar för er anläggning.'],
      ['Debitering', 'Hur ska laddningen debiteras?', 'Betalningssätt, uppföljning och tjänstens omfattning bekräftas i offert och avtal.'],
    ].map(([label, question, description], index) => <li key={label} className="relative min-w-0 border-t border-white/30 pt-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <p className="inline-flex items-center gap-3 font-bold text-xl">
          <span className="inline-flex items-center text-sm leading-none font-semibold text-blue-100">{index + 1}</span><span>{label}</span></p>{index < 2 && <span aria-hidden="true" className="text-2xl leading-none text-blue-100 rotate-90 md:rotate-0">→</span>}</div>
      <p className="font-semibold mb-2">{question}</p>
      <p className="text-sm text-blue-50 leading-relaxed max-w-sm">{description}</p>
    </li>)}</ol>
  </div>;
}
