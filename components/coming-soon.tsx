"use client"

import { Coffee, Instagram, MapPin } from "lucide-react"

export function ComingSoon() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=80"
        className="absolute inset-0 h-full w-full object-cover sepia-[0.48] saturate-[0.75] contrast-110 brightness-75"
      >
        <source
          src="/mainvideo.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(18,10,3,0.45),rgba(19,11,4,0.86))]" />
      <div className="vintage-film" />
      <div className="vintage-grain" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-10 text-center vintage-fade">
        <div className="mb-5 rounded-full border border-accent/70 bg-black/20 px-4 py-1 text-xs uppercase tracking-[0.28em] text-accent">
          Since 2026
        </div>

        <div className="mb-8 flex items-center gap-3">
          <Coffee className="h-10 w-10 text-accent drop-shadow-[0_0_10px_rgba(247,188,97,0.35)]" />
          <h1 className="font-serif text-5xl font-bold tracking-[0.2em] text-primary md:text-6xl">
            Lou
          </h1>
        </div>

        <h2 className="text-balance mb-4 max-w-3xl font-serif text-3xl font-medium tracking-[0.07em] text-primary md:text-5xl lg:text-6xl">
          Yakında Hizmetinizdeyiz
        </h2>

        <p className="mb-12 max-w-md text-lg italic text-muted-foreground md:text-xl">
          Özenle hazırlanmış kahve deneyimi için sabırsızlanıyoruz
        </p>

        <div className="mb-12 flex w-full max-w-sm items-center gap-4">
          <div className="h-px flex-1 bg-accent/60" />
          <div className="h-2 w-2 rotate-45 bg-accent/90" />
          <div className="h-px flex-1 bg-accent/60" />
        </div>

        <div className="mb-8 flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-5 w-5 text-accent" />
          <span className="text-sm uppercase tracking-[0.24em]">Bursa</span>
        </div>

        <a
          href="#"
          className="group flex items-center gap-2 rounded-full border border-transparent px-4 py-2 text-muted-foreground transition-all duration-300 hover:border-accent/50 hover:bg-black/25 hover:text-primary"
        >
          <Instagram className="h-5 w-5 transition-colors group-hover:text-accent" />
          <span className="text-sm uppercase tracking-[0.24em]">@loucafe</span>
        </a>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10 text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
          2026 Lou Cafe
        </p>
      </div>
    </div>
  )
}
