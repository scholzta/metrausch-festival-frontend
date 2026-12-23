
export default function ImpressumPage() {
  return (
    <main className="min-h-screen bg-canopy-950 text-vellum-200">
      <div className="mx-auto max-w-4xl px-6 py-20 lg:px-8">
        <header className="mb-12 text-center">
          <p className="font-display text-xs tracking-[0.35em] text-gold-500 uppercase">
            Metrausch Festival
          </p>
          <h1 className="mt-4 font-display text-4xl tracking-wide text-gold-300 sm:text-5xl">
            Impressum
          </h1>
          <p className="mt-4 text-sm text-vellum-400">
            Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)
          </p>
        </header>

        <div className="space-y-10 leading-relaxed">
          <section>
            <h2 className="mb-3 font-display text-xl text-gold-300">
              Angaben zum Betreiber
            </h2>
            <p>
              <strong>Matthias Petrausch</strong>
              <br />
              Wilxener Straße 8
              <br />
              30982 Pattensen
              <br />
              Deutschland
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl text-gold-300">
              Kontakt
            </h2>
            <p>
              Telefon: 
              <br />
              E-Mail: 
              <a
                href="mailto:metrausch.festival@gmail.com"
                className="text-gold-400 underline decoration-gold-700 underline-offset-4 hover:text-gold-300"
              >
                metrausch.festival@gmail.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl text-gold-300">
              Verantwortlich für den Inhalt
            </h2>
            <p>
              Timo Scholz
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}

