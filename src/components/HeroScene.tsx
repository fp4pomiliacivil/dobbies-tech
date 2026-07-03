export function HeroScene() {
  return (
    <div className="hero-scene pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Electronic grid */}
      <div className="hero-grid absolute inset-0" />

      {/* Ambient light pools */}
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-sky-500/20 blur-[100px]" />
      <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-violet-500/15 blur-[90px]" />
      <div className="absolute bottom-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-sky-600/10 blur-[80px]" />

      {/* Pixel burst — electronic scatter */}
      <div className="hero-pixels absolute inset-0">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="hero-pixel"
            style={{
              left: `${8 + (i * 3.7) % 84}%`,
              top: `${12 + (i * 5.3) % 76}%`,
              animationDelay: `${(i * 0.35) % 4}s`,
              animationDuration: `${2.5 + (i % 5) * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Scanlines */}
      <div className="hero-scanlines absolute inset-0" />
      <div className="hero-scan-beam absolute inset-x-0 top-0 h-32" />

      {/* Vignette + bottom fade into page */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,transparent_0%,rgba(7,11,20,0.4)_55%,rgba(7,11,20,0.92)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink-950 to-transparent" />
    </div>
  )
}

type ShowcaseCard = {
  name: string
  img: string
  left: string
  top: string
  width: string
  rotate: number
  z: number
  glow: 'sky' | 'violet'
  delay: string
  duration: string
}

const cards: ShowcaseCard[] = [
  {
    name: 'Firemule',
    img: '/portfolio/firemule.jpg',
    left: '2%',
    top: '2%',
    width: '30%',
    rotate: -7,
    z: 10,
    glow: 'violet',
    delay: '0s',
    duration: '6.5s',
  },
  {
    name: 'Primo Management',
    img: '/portfolio/primo-management.jpg',
    left: '66%',
    top: '0%',
    width: '30%',
    rotate: 6,
    z: 10,
    glow: 'sky',
    delay: '0.8s',
    duration: '7.2s',
  },
  {
    name: "Pomilia Civil",
    img: '/portfolio/pomilia-civil.jpg',
    left: '33%',
    top: '30%',
    width: '35%',
    rotate: -1,
    z: 20,
    glow: 'sky',
    delay: '0.4s',
    duration: '6s',
  },
  {
    name: 'Sicorso',
    img: '/portfolio/sicorso.jpg',
    left: '0%',
    top: '48%',
    width: '29%',
    rotate: 5,
    z: 10,
    glow: 'violet',
    delay: '1.2s',
    duration: '7s',
  },
  {
    name: 'Premier Electrical',
    img: '/portfolio/premier-electrical.jpg',
    left: '68%',
    top: '48%',
    width: '30%',
    rotate: -5,
    z: 10,
    glow: 'sky',
    delay: '0.6s',
    duration: '6.8s',
  },
]

export function PortfolioShowcase() {
  return (
    <div className="relative mx-auto mb-8 aspect-[9/5] w-full max-w-[880px] sm:mb-10">
      {cards.map((card) => (
        <div
          key={card.name}
          className="absolute"
          style={{
            left: card.left,
            top: card.top,
            width: card.width,
            zIndex: card.z,
            transform: `rotate(${card.rotate}deg)`,
          }}
        >
          <div
            className="hero-card-float"
            style={{ animationDelay: card.delay, animationDuration: card.duration }}
          >
            <div
              className={`hero-card group overflow-hidden rounded-lg border border-white/10 bg-ink-900 sm:rounded-xl ${
                card.glow === 'sky' ? 'hero-card-glow-sky' : 'hero-card-glow-violet'
              }`}
            >
              <div className="flex items-center gap-1 bg-ink-800 px-2 py-1 sm:gap-1.5 sm:px-3 sm:py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400/70 sm:h-2 sm:w-2" />
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300/70 sm:h-2 sm:w-2" />
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/70 sm:h-2 sm:w-2" />
                <span className="ml-1 hidden truncate text-[10px] font-medium text-slate-500 sm:inline">
                  {card.name}
                </span>
                <span className="ml-auto flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wide text-emerald-400/80 sm:text-[10px]">
                  <span className="hero-live-dot h-1 w-1 rounded-full bg-emerald-400 sm:h-1.5 sm:w-1.5" />
                  live
                </span>
              </div>
              <div className="aspect-[14/9] w-full overflow-hidden">
                <img
                  src={card.img}
                  alt={`${card.name} website, built by Dobbie's Tech`}
                  className="h-full w-full object-cover object-top"
                  draggable={false}
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
