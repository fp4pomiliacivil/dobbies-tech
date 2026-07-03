export function HeroScene() {
  return (
    <div className="hero-scene pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {/* Electronic grid */}
      <div className="hero-grid absolute inset-0" />

      {/* Ambient light pools */}
      <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-sky-500/20 blur-[100px]" />
      <div className="absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-violet-500/15 blur-[90px]" />
      <div className="absolute bottom-0 left-1/2 h-64 w-[600px] -translate-x-1/2 rounded-full bg-sky-600/10 blur-[80px]" />

      {/* Depth layer — soft ghost logo */}
      <div className="hero-float-slow absolute left-1/2 top-[28%] -translate-x-1/2 -translate-y-1/2 opacity-[0.14]">
        <img
          src="/dobbies-tech-logo-light.png"
          alt=""
          className="hero-logo-ghost h-[min(90vw,720px)] w-auto max-w-none select-none"
          draggable={false}
        />
      </div>

      {/* Main floating logo — electronic centerpiece */}
      <div className="hero-float-main absolute left-1/2 top-[26%] -translate-x-1/2 -translate-y-1/2">
        <div className="hero-logo-ring" />
        <div className="hero-logo-ring hero-logo-ring-delay" />
        <div className="hero-glitch-wrap relative inline-block">
          <img
            src="/dobbies-tech-logo-light.png"
            alt=""
            className="hero-logo-main relative z-[2] block h-[min(58vw,480px)] w-auto max-w-none select-none"
            draggable={false}
          />
          <img
            src="/dobbies-tech-logo-light.png"
            alt=""
            className="hero-logo-glitch hero-logo-glitch-cyan absolute left-0 top-0 z-[1] h-full w-full object-contain select-none"
            draggable={false}
          />
          <img
            src="/dobbies-tech-logo-light.png"
            alt=""
            className="hero-logo-glitch hero-logo-glitch-violet absolute left-0 top-0 z-[1] h-full w-full object-contain select-none"
            draggable={false}
          />
        </div>
      </div>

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
