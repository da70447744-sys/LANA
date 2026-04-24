import { useState } from 'react'

const products = [
  {
    name: 'Dewdrop Cleansing Oil',
    tag: 'Daily ritual',
    description:
      'Melts away SPF and impurities with camellia and jojoba—never strips.',
    accent: 'from-petal/90 to-lavender-soft/80',
  },
  {
    name: 'Lavender Silk Serum',
    tag: 'Night repair',
    description:
      'Peptide-rich botanicals and lavender hydrosol for calm, luminous skin.',
    accent: 'from-lavender-soft/90 to-lavender/70',
  },
  {
    name: 'Rose Quartz Mist',
    tag: 'On-the-go',
    description:
      'A fine veil of rosewater and aloe to refresh and set your glow.',
    accent: 'from-blush to-petal/85',
  },
]

function LeafIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3c-4 4-6 8-6 12a6 6 0 0 0 12 0c0-4-2-8-6-12Z" />
      <path d="M12 9v12" />
    </svg>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="min-h-dvh bg-cream text-ink antialiased">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-lavender-mist/60 bg-cream/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-6 lg:px-8">
          <a
            href="#"
            className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.65rem]"
          >
            LANA
          </a>
          <nav
            className="hidden items-center gap-10 text-sm font-medium text-ink-muted md:flex"
            aria-label="Primary"
          >
            <a href="#products" className="transition hover:text-lavender-deep">
              Products
            </a>
            <a href="#story" className="transition hover:text-lavender-deep">
              Our story
            </a>
            <a href="#contact" className="transition hover:text-lavender-deep">
              Contact
            </a>
            <a
              href="#contact"
              className="rounded-full bg-lavender-deep px-5 py-2.5 text-white shadow-sm transition hover:bg-[#6d52ad]"
            >
              Shop the edit
            </a>
          </nav>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-lavender-mist bg-white/80 text-ink md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
        {menuOpen ? (
          <div
            id="mobile-nav"
            className="border-t border-lavender-mist bg-cream px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3 text-sm font-medium text-ink-muted">
              <a href="#products" onClick={() => setMenuOpen(false)} className="py-1">
                Products
              </a>
              <a href="#story" onClick={() => setMenuOpen(false)} className="py-1">
                Our story
              </a>
              <a href="#contact" onClick={() => setMenuOpen(false)} className="py-1">
                Contact
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-1 rounded-full bg-lavender-deep py-3 text-center text-white"
              >
                Shop the edit
              </a>
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section
          className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
          aria-labelledby="hero-heading"
        >
          <div
            className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-gradient-to-br from-petal/50 to-transparent blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -right-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-gradient-to-bl from-lavender-soft/45 via-lavender-mist/30 to-transparent blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-lavender-mist bg-white/70 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-lavender-deep">
              <LeafIcon className="h-3.5 w-3.5" />
              Natural beauty
            </p>
            <h1
              id="hero-heading"
              className="font-display max-w-3xl text-[2.65rem] font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]"
            >
              Radiance rooted in{' '}
              <span className="italic text-lavender-deep">nature</span>, never
              compromise.
            </h1>
            <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-ink-muted sm:text-xl">
              LANA crafts gentle, high-performance skincare from botanicals you
              can trust—soft on skin, kind to the planet.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center rounded-full bg-lavender-deep px-8 py-3.5 text-sm font-semibold text-white shadow-md shadow-lavender-deep/20 transition hover:bg-[#6d52ad]"
              >
                Explore the collection
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-lavender-soft bg-white/90 px-8 py-3.5 text-sm font-semibold text-ink transition hover:border-lavender hover:bg-blush/40"
              >
                Book a consultation
              </a>
            </div>
            <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-lavender-mist/80 pt-10 sm:max-w-xl">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Formulas
                </dt>
                <dd className="mt-1 font-display text-2xl text-ink">100%</dd>
                <dd className="text-sm text-ink-muted">vegan</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Sourcing
                </dt>
                <dd className="mt-1 font-display text-2xl text-ink">EU</dd>
                <dd className="text-sm text-ink-muted">botanical labs</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                  Packaging
                </dt>
                <dd className="mt-1 font-display text-2xl text-ink">Glass</dd>
                <dd className="text-sm text-ink-muted">&amp; refillables</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="story"
          className="border-y border-lavender-mist/70 bg-gradient-to-b from-white via-blush/25 to-lavender-mist/30 py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
            <div>
              <h2 className="font-display text-3xl font-medium text-ink sm:text-4xl">
                Quiet luxury for everyday skin.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
                We blend cold-pressed oils, floral hydrosols, and barrier-loving
                actives in small batches. No harsh sulfates, no synthetic
                fragrance—just textures you will reach for morning and night.
              </p>
            </div>
            <div className="rounded-3xl border border-white/80 bg-white/60 p-8 shadow-sm shadow-lavender/10 backdrop-blur-sm sm:p-10">
              <blockquote className="font-display text-xl font-medium italic leading-snug text-ink sm:text-2xl">
                “LANA feels like a spa ritual at home—my skin drinks it in.”
              </blockquote>
              <footer className="mt-6 text-sm text-ink-muted">
                — Early access community, 2025
              </footer>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="py-20 sm:py-24"
          aria-labelledby="products-heading"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2
                id="products-heading"
                className="font-display text-3xl font-medium text-ink sm:text-4xl"
              >
                Signature essentials
              </h2>
              <p className="mt-4 text-lg text-ink-muted">
                Three hero formulas to anchor your routine—clean, sensorial, and
                designed to layer.
              </p>
            </div>
            <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
              {products.map((p) => (
                <li key={p.name}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-lavender-mist bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-lavender/15">
                    <div
                      className={`relative h-44 bg-gradient-to-br ${p.accent} sm:h-48`}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.55),transparent_55%)]" />
                      <span className="absolute left-5 top-5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-lavender-deep backdrop-blur-sm">
                        {p.tag}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h3 className="font-display text-xl font-semibold text-ink">
                        {p.name}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                        {p.description}
                      </p>
                      <button
                        type="button"
                        className="mt-6 inline-flex w-fit items-center gap-1 text-sm font-semibold text-lavender-deep transition group-hover:gap-2"
                      >
                        View details
                        <span aria-hidden>→</span>
                      </button>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="contact"
          className="border-t border-lavender-mist bg-gradient-to-b from-lavender-mist/40 via-cream to-blush/30 py-20 sm:py-24"
          aria-labelledby="contact-heading"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2
                  id="contact-heading"
                  className="font-display text-3xl font-medium text-ink sm:text-4xl"
                >
                  Let&apos;s talk
                </h2>
                <p className="mt-4 max-w-md text-lg text-ink-muted">
                  Wholesale, press, or a question about your skin—we read every
                  message and reply within two business days.
                </p>
                <address className="mt-10 not-italic text-sm text-ink-muted">
                  <p className="font-medium text-ink">Studio &amp; post</p>
                  <p className="mt-2">LANA Beauty Atelier</p>
                  <p>14 Bloom Street, London</p>
                  <p className="mt-4">
                    <a
                      href="mailto:hello@lana.beauty"
                      className="text-lavender-deep underline-offset-4 hover:underline"
                    >
                      hello@lana.beauty
                    </a>
                  </p>
                </address>
              </div>
              <div className="rounded-3xl border border-white/90 bg-white/90 p-6 shadow-lg shadow-lavender/10 backdrop-blur sm:p-8">
                {sent ? (
                  <div className="flex flex-col items-center py-4 text-center sm:py-8" role="status">
                    <p className="max-w-sm text-lg text-ink">
                      Thank you—your note is in our inbox. We&apos;ll be in touch
                      shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="mt-8 text-sm font-semibold text-lavender-deep underline-offset-4 hover:underline"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                      <label htmlFor="name" className="mb-2 block text-sm font-medium text-ink">
                        Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full rounded-xl border border-lavender-mist bg-cream/50 px-4 py-3 text-ink outline-none ring-lavender-deep/30 transition placeholder:text-ink-muted/50 focus:border-lavender focus:bg-white focus:ring-2"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="mb-2 block text-sm font-medium text-ink">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full rounded-xl border border-lavender-mist bg-cream/50 px-4 py-3 text-ink outline-none ring-lavender-deep/30 transition placeholder:text-ink-muted/50 focus:border-lavender focus:bg-white focus:ring-2"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, message: e.target.value }))
                        }
                        className="w-full resize-y rounded-xl border border-lavender-mist bg-cream/50 px-4 py-3 text-ink outline-none ring-lavender-deep/30 transition placeholder:text-ink-muted/50 focus:border-lavender focus:bg-white focus:ring-2"
                        placeholder="How can we help?"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-1 w-full rounded-xl bg-lavender-deep py-3.5 text-sm font-semibold text-white shadow-md shadow-lavender-deep/20 transition hover:bg-[#6d52ad] sm:w-auto sm:self-end sm:px-10"
                    >
                      Send message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-lavender-mist bg-ink py-10 text-cream">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 text-center sm:flex-row sm:text-left sm:px-6 lg:px-8">
          <p className="font-display text-xl font-semibold tracking-tight">LANA</p>
          <p className="text-sm text-white/65">
            © {new Date().getFullYear()} LANA. Natural beauty, thoughtfully made.
          </p>
          <div className="flex gap-6 text-sm text-white/80">
            <a href="#" className="transition hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
