import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FashionHero Smart — Nielimitowane darmowe dostawy i zwroty",
  description:
    "49 PLN rocznie. Nielimitowane darmowe dostawy i zwroty na wszystkich sprzedawcach FashionHero.",
};

const benefits = [
  {
    icon: "🚚",
    title: "Darmowa dostawa 48h",
    description:
      "Nielimitowane darmowe dostawy na wszystkich produktach oznaczonych Smart — bez progu minimalnej wartości.",
  },
  {
    icon: "↩️",
    title: "Darmowe zwroty",
    description:
      "Zwróć bez kosztów w ciągu 30 dni. Bez pytań, bez stresu.",
  },
  {
    icon: "⚡",
    title: "Priorytetowa obsługa",
    description:
      "Twoje zapytania trafiają na czoło kolejki. Odpowiedź w ciągu 2 godzin.",
  },
  {
    icon: "🏷️",
    title: "Ekskluzywne oferty",
    description:
      "Dodatkowe zniżki i wyprzedaże dostępne wyłącznie dla członków Smart.",
  },
  {
    icon: "🔔",
    title: "Wczesny dostęp",
    description:
      "Nowe kolekcje i promocje — wchodzisz 24h przed resztą kupujących.",
  },
  {
    icon: "🎁",
    title: "Niespodzianki co miesiąc",
    description:
      "Co miesiąc kupon na rabat lub darmowy produkt dla aktywnych członków.",
  },
];

const faq = [
  {
    q: "Czy mogę zrezygnować w dowolnym momencie?",
    a: "Tak. Anulowanie jest możliwe z poziomu konta w każdej chwili. Korzystasz z benefitów do końca opłaconego okresu.",
  },
  {
    q: "Na jakich sprzedawcach obowiązuje darmowa dostawa?",
    a: "Darmowa dostawa Smart obowiązuje na produktach oznaczonych logiem Smart — ponad 90% ofert w serwisie.",
  },
  {
    q: "Co jeśli produkt jest niedostępny lub uszkodzony?",
    a: "Masz pełne wsparcie priorytetowej obsługi. Zwroty i reklamacje są obsługiwane bez opłat i bez zbędnych pytań.",
  },
  {
    q: "Czy Smart działa od razu po zakupie?",
    a: "Tak — benefity aktywują się natychmiast po zakupie subskrypcji.",
  },
];

export default function SmartPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-charcoal text-white py-24 text-center px-4">
        <span className="inline-block text-[11px] font-medium uppercase tracking-[1px] bg-white/10 px-4 py-1 rounded-full mb-6">
          Program subskrypcyjny
        </span>
        <h1 className="text-5xl md:text-6xl font-light mb-4">
          Fashion<span className="font-semibold">Hero</span>{" "}
          <span className="italic">Smart</span>
        </h1>
        <p className="text-4xl md:text-5xl font-light text-white/90 mb-6">
          49 PLN / rok
        </p>
        <p className="text-lg text-white/60 max-w-lg mx-auto mb-10 leading-relaxed">
          Nielimitowane darmowe dostawy i zwroty.
          <br />
          Dla 2,4 mln kupujących na FashionHero.
        </p>
        <Link
          href="/account/register"
          className="inline-block px-10 py-4 bg-white text-charcoal text-sm font-medium uppercase tracking-wider rounded-full hover:bg-white/90 transition-colors"
        >
          Dołącz do Smart
        </Link>
        <p className="text-xs text-white/30 mt-4">
          Możesz anulować w dowolnym momencie.
        </p>
      </section>

      {/* Social proof */}
      <section className="border-b border-cream-dark py-10">
        <div className="max-w-4xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "4 200+", label: "sprzedawców Smart" },
            { value: "2,4 mln", label: "aktywnych kupujących" },
            { value: "48h", label: "dostawa gratis" },
            { value: "30 dni", label: "darmowy zwrot" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-light text-charcoal">{stat.value}</p>
              <p className="text-xs text-warm-gray mt-1 uppercase tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <p className="text-[11px] font-medium uppercase tracking-[1px] text-warm-gray mb-12 text-center">
          CO DOSTAJESZ
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {benefits.map((b) => (
            <div key={b.title} className="flex gap-4">
              <span className="text-2xl">{b.icon}</span>
              <div>
                <h3 className="font-medium text-charcoal mb-1">{b.title}</h3>
                <p className="text-sm text-warm-gray leading-relaxed">
                  {b.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Savings strip */}
      <section className="bg-cream-light py-16 text-center px-4">
        <p className="text-[11px] font-medium uppercase tracking-[1px] text-warm-gray mb-4">
          ZWRACA SIĘ SAMO
        </p>
        <p className="text-3xl md:text-4xl font-light text-charcoal max-w-2xl mx-auto leading-snug">
          Już przy <span className="font-semibold">4 zamówieniach</span> w roku Smart kosztuje mniej niż standardowe dostawy.
        </p>
        <p className="text-sm text-warm-gray mt-4">
          Średni koszt dostawy: 12,99 zł × 4 = 51,96 zł vs. Smart: 49 PLN / rok
        </p>
      </section>

      {/* CTA card */}
      <section className="max-w-2xl mx-auto px-4 py-20">
        <div className="rounded-2xl bg-charcoal text-white p-10 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[1px] text-white/50 mb-4">
            JEDEN PLAN, WSZYSTKIE KORZYŚCI
          </p>
          <p className="text-5xl font-light mb-2">49 PLN</p>
          <p className="text-white/60 mb-8">za cały rok · ~4 PLN miesięcznie</p>
          <ul className="text-sm text-white/80 space-y-2 mb-8">
            {benefits.map((b) => (
              <li key={b.title} className="flex items-center justify-center gap-2">
                <span>✓</span> {b.title}
              </li>
            ))}
          </ul>
          <Link
            href="/account/register"
            className="inline-block px-10 py-4 bg-white text-charcoal text-sm font-medium uppercase tracking-wider rounded-full hover:bg-white/90 transition-colors"
          >
            Dołącz do Smart
          </Link>
          <p className="text-xs text-white/30 mt-4">
            Możesz anulować w dowolnym momencie. Brak ukrytych opłat.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream-light py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <p className="text-[11px] font-medium uppercase tracking-[1px] text-warm-gray mb-10 text-center">
            CZĘSTO ZADAWANE PYTANIA
          </p>
          <div className="space-y-8">
            {faq.map((item) => (
              <div key={item.q} className="border-b border-cream-dark pb-8">
                <h3 className="font-medium text-charcoal mb-2">{item.q}</h3>
                <p className="text-sm text-warm-gray leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
