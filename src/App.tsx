import { HeroScene, PortfolioShowcase } from './components/HeroScene'

const steps = [
  {
    number: '01',
    title: 'We design for free',
    description:
      'Tell us about your business. We build a custom website demo tailored to you — no cost, no obligation.',
  },
  {
    number: '02',
    title: 'We show you the demo',
    description:
      'See your site before you pay a dime. We walk you through every page so you know exactly what you are getting.',
  },
  {
    number: '03',
    title: 'We meet & call you',
    description:
      'Schedule a free meeting or phone call. We answer your questions, take your feedback, and refine the design.',
  },
  {
    number: '04',
    title: 'Love it? Launch it.',
    description:
      'If you like the website we already made for you at Dobbie\'s Tech, pay $750 and we go live. If not, walk away free.',
  },
]

const included = [
  {
    title: 'Lifetime partnership',
    description: 'Dobbie\'s Tech stays with you for the long run — not a one-and-done build.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
  },
  {
    title: 'Always managing your site',
    description: 'Updates, content changes, and day-to-day upkeep — handled by us.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    title: 'Traffic & promotion',
    description: 'We help drive visitors to your site with ongoing promoting and marketing support.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    title: 'Servers always up to date',
    description: 'Modern hosting, security patches, and performance — so your site stays fast and reliable.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008V18m0-3h.008v.008h-.008V15m0 3h.008v.008h-.008V18" />
      </svg>
    ),
  },
  {
    title: 'Modern & presentable',
    description: 'Your site stays current with modern design trends so you always look professional online.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
  },
  {
    title: 'You run your business',
    description: 'Focus on what you do best. We take care of everything online.',
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
      </svg>
    ),
  },
]

const team = [
  {
    name: 'Frankie Pomilia',
    title: 'Co-CEO & Head of Web Design',
    email: 'frankie@dobbiestech.com',
    phone: '707-513-0555',
    phoneHref: 'tel:+17075130555',
    focus: 'Design, development, and bringing your website vision to life.',
  },
  {
    name: 'Treyton Scott',
    title: 'Co-CEO & Head of Sales',
    email: 'treyton@dobbiestech.com',
    phone: '707-972-4525',
    phoneHref: 'tel:+17079724525',
    focus: 'Consultations, demos, and helping you get started for free.',
  },
]

type LogoProps = {
  variant?: 'header' | 'hero' | 'footer'
}

function Logo({ variant = 'header' }: LogoProps) {
  const src =
    variant === 'header'
      ? '/dobbies-tech-logo-header.png'
      : '/dobbies-tech-logo-light.png'

  const sizeClass =
    variant === 'hero'
      ? 'h-44 w-auto sm:h-56'
      : variant === 'footer'
        ? 'h-16 w-auto sm:h-[4.5rem]'
        : 'h-10 w-auto sm:h-11'

  return (
    <a href="#" className="inline-flex shrink-0 transition-opacity hover:opacity-90">
      <img
        src={src}
        alt="Dobbie's Tech LLC — Design. Develop. Deliver."
        className={`${sizeClass} object-contain drop-shadow-[0_0_28px_rgba(56,189,248,0.22)]`}
        draggable={false}
      />
    </a>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-8 sm:flex">
            <a href="#how-it-works" className="text-sm text-slate-400 transition-colors hover:text-white">
              How it works
            </a>
            <a href="#pricing" className="text-sm text-slate-400 transition-colors hover:text-white">
              Pricing
            </a>
            <a href="#about" className="text-sm text-slate-400 transition-colors hover:text-white">
              About us
            </a>
            <a href="#contact" className="text-sm text-slate-400 transition-colors hover:text-white">
              Contact
            </a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
          >
            Get your free demo
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
        <HeroScene />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-end px-4 pb-12 pt-32 sm:px-6 sm:pb-16">
          <div className="mx-auto w-full max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Real sites. Real clients. Live right now.
            </p>
            <PortfolioShowcase />
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-ink-950/60 px-4 py-1.5 text-sm font-medium text-sky-400 shadow-lg shadow-sky-500/10 backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sky-400" />
              100% free to start — no risk
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-6xl">
              We design your website{' '}
              <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
                for free
              </span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 drop-shadow sm:text-xl">
              We show you the demo. We meet with you and give you a call — entirely for free.
              If you like the website we already made for you at Dobbie&apos;s Tech, you pay us $750.
              That&apos;s it.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#contact"
                className="w-full rounded-full bg-sky-500 px-8 py-3.5 text-base font-semibold text-white shadow-xl shadow-sky-500/40 transition hover:bg-sky-400 sm:w-auto"
              >
                Start your free demo
              </a>
              <a
                href="#how-it-works"
                className="w-full rounded-full border border-white/15 bg-ink-950/50 px-8 py-3.5 text-base font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-white/10 sm:w-auto"
              >
                See how it works
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-12 grid w-full max-w-3xl gap-6 sm:grid-cols-3">
            {[
              { value: '$0', label: 'Upfront design cost' },
              { value: '$750', label: 'One-time launch fee' },
              { value: '$75/mo', label: 'Ongoing management' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-ink-950/50 px-6 py-5 text-center shadow-lg backdrop-blur-md"
              >
                <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-white/5 bg-ink-900/50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">How it works</h2>
            <p className="mt-4 text-lg text-slate-400">
              No contracts until you love your site. We do the work first — you decide after.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="group relative rounded-2xl border border-white/5 bg-ink-800/50 p-6 transition hover:border-sky-500/20 hover:bg-ink-800"
              >
                <span className="text-3xl font-bold text-sky-500/30">{step.number}</span>
                <h3 className="mt-4 text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Simple, honest pricing</h2>
            <p className="mt-4 text-lg text-slate-400">
              Pay nothing until you approve your site. Then one flat fee and a low monthly rate.
            </p>
          </div>

          <div className="mx-auto mt-16 grid max-w-4xl gap-8 lg:grid-cols-2">
            {/* Launch */}
            <div className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-b from-sky-500/10 to-transparent p-8">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sky-500/10 blur-2xl" />
              <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">Launch package</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-bold text-white">$750</span>
                <span className="text-slate-400">one time</span>
              </div>
              <p className="mt-4 text-slate-300">
                If you like the website we already made for you, this gets you live with a lifetime partnership.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  'Custom website design & build',
                  'Lifetime partnership with Dobbie\'s Tech',
                  'Site goes live on professional servers',
                  'First month of management included',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Monthly */}
            <div className="rounded-3xl border border-white/5 bg-ink-800/50 p-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-violet-400">Ongoing management</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-bold text-white">$75</span>
                <span className="text-slate-400">/ month</span>
              </div>
              <p className="mt-4 text-slate-300">
                After the first month and upfront cost, $75/month keeps your site managed, modern, and presentable.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  'Website updates & content changes',
                  'Traffic monitoring & promotion',
                  'Marketing support',
                  'Server maintenance & security',
                  'Always modern, always online',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-slate-300">
                    <svg className="mt-0.5 h-5 w-5 shrink-0 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-500">
            All you have to do is run your business. We take care of keeping your website up to date, modern, and presentable.
          </p>
        </div>
      </section>

      {/* What's included */}
      <section className="border-t border-white/5 bg-ink-900/50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">What you get with Dobbie&apos;s Tech</h2>
            <p className="mt-4 text-lg text-slate-400">
              A lifetime partnership — not just a website. We manage everything so you don&apos;t have to.
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {included.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/5 bg-ink-800/30 p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-3xl border border-white/5 bg-gradient-to-br from-ink-800 to-ink-900">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16">
                <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">About us</p>
                <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                  Built by designers who care about your business
                </h2>
                <p className="mt-6 leading-relaxed text-slate-400">
                  Dobbie&apos;s Tech LLC is its own LLC, created by{' '}
                  <span className="font-semibold text-white">Frankie Pomilia</span> and{' '}
                  <span className="font-semibold text-white">Treyton Scott</span> — with several years of web design
                  experience. We believe every business deserves a great website without the usual risk and
                  upfront cost.
                </p>
                <p className="mt-4 leading-relaxed text-slate-400">
                  That&apos;s why we design first, show you the demo, and meet with you entirely for free.
                  You only pay when you love what we built.
                </p>
              </div>
              <div className="flex flex-col justify-center gap-6 border-t border-white/5 bg-ink-950/50 p-8 sm:p-12 lg:border-l lg:border-t-0">
                {team.map((person) => (
                  <div key={person.name} className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-lg font-bold text-white">
                      {person.name.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{person.name}</p>
                      <p className="text-sm text-sky-400">{person.title}</p>
                      <div className="mt-2 space-y-1">
                        <a
                          href={`mailto:${person.email}`}
                          className="block text-sm text-slate-400 transition-colors hover:text-white"
                        >
                          {person.email}
                        </a>
                        <a
                          href={person.phoneHref}
                          className="block text-sm text-slate-400 transition-colors hover:text-white"
                        >
                          {person.phone}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
                <p className="text-sm text-slate-500">
                  Several years of web design experience — modern sites for real businesses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-white/5 bg-ink-900/50 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">Contact</p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Ready for your free website demo?
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Reach out to either of us — we&apos;ll design your site, show you the demo, and meet with you
              entirely for free. No obligation. No upfront cost.
            </p>
          </div>

          <div className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-2">
            {team.map((person) => (
              <div
                key={person.name}
                className="rounded-3xl border border-white/5 bg-ink-800/50 p-8 transition hover:border-sky-500/20"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 text-xl font-bold text-white">
                    {person.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">{person.name}</p>
                    <p className="text-sm font-medium text-sky-400">{person.title}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-slate-400">{person.focus}</p>
                <div className="mt-6 space-y-3 border-t border-white/5 pt-6">
                  <a
                    href={`mailto:${person.email}`}
                    className="flex items-center gap-3 text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    <svg className="h-5 w-5 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                    {person.email}
                  </a>
                  <a
                    href={person.phoneHref}
                    className="flex items-center gap-3 text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    <svg className="h-5 w-5 shrink-0 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    {person.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="mailto:frankie@dobbiestech.com?subject=Free%20Website%20Demo%20Request"
              className="w-full rounded-full bg-sky-500 px-8 py-3.5 text-center text-base font-semibold text-white shadow-xl shadow-sky-500/30 transition hover:bg-sky-400 sm:w-auto"
            >
              Email for a free demo
            </a>
            <a
              href="tel:+17079724525"
              className="w-full rounded-full border border-white/10 bg-white/5 px-8 py-3.5 text-center text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
            >
              Call Treyton — 707-972-4525
            </a>
          </div>

          <p className="mx-auto mt-8 text-center text-sm text-slate-500">
            <a href="https://dobbiestech.com" className="text-sky-400 transition-colors hover:text-sky-300">
              dobbiestech.com
            </a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <Logo variant="footer" />
          <div className="flex flex-col items-center gap-2 sm:items-end">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Dobbie&apos;s Tech LLC. All rights reserved.
            </p>
            <a
              href="https://dobbiestech.com"
              className="text-sm text-slate-500 transition-colors hover:text-sky-400"
            >
              dobbiestech.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
