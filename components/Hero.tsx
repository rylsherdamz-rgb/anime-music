import Image from "next/image";
import {
  Disc3,
  Globe2,
  MessageSquareText,
  RadioTower,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  const heroStats = [
    { label: "Cities in sync", value: "18", icon: Globe2 },
    { label: "Live fan rooms", value: "42", icon: RadioTower },
    { label: "Messages tonight", value: "7.2k", icon: MessageSquareText },
  ];

  return (
    <section id="top" className="section-shell relative pt-8 sm:pt-12">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="panel glow-ring relative overflow-hidden rounded-[2rem] px-5 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="absolute -left-16 top-16 h-40 w-40 rounded-full bg-[var(--accent-pink)]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[var(--accent-cyan)]/15 blur-3xl" />

          <div className="relative space-y-6">
            <p className="eyebrow">Tokyo afterglow meets worldwide fandom</p>

            <div className="space-y-4">
              <h1 className="display-font max-w-4xl text-5xl leading-[0.92] text-white sm:text-6xl lg:text-7xl">
                Discover the anime songs moving communities in real time.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-white/74 sm:text-lg">
                Ongaku Atlas is a community-driven listening map where fans
                share openings, endings, vocal legends, and city-by-city taste
                across a global anime music scene.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button className="min-h-12 rounded-full bg-[var(--accent-red)] px-6 text-sm font-semibold text-white transition hover:bg-[#ff6a6a]">
                Explore live map
              </button>
              <button className="min-h-12 rounded-full border border-white/16 bg-white/6 px-6 text-sm font-medium text-white/80 transition hover:border-white/34 hover:bg-white/10 hover:text-white">
                Open community wall
              </button>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {heroStats.map(({ label, value, icon: Icon }) => (
                <article
                  key={label}
                  className="rounded-[1.35rem] border border-white/10 bg-black/20 px-4 py-4"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-[var(--accent-gold)]">
                    <Icon size={18} />
                  </div>
                  <p className="display-font text-3xl text-white">{value}</p>
                  <p className="mt-1 text-sm text-white/55">{label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>

        <aside className="panel-strong relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
          <div className="absolute inset-0">
            <Image
              src="/LandingPageBackground.jpeg"
              alt="Neon night scenery"
              fill
              className="object-cover opacity-35"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/55 to-slate-950/95" />
          </div>

          <div className="relative flex h-full min-h-[26rem] flex-col justify-between">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/65">
              <span>Tonight&apos;s featured pulse</span>
              <Sparkles size={16} className="text-[var(--accent-gold)]" />
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-white/72">
                <Disc3 size={14} className="text-[var(--accent-cyan)]" />
                LiSA crowd surge
              </div>

              <div>
                <p className="display-font text-4xl leading-tight text-white">
                  Gurenge is trending from Manila to Sao Paulo.
                </p>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/74">
                  Fan rooms are stacking battle-shounen anthems, first-take live
                  versions, and artist deep cuts with real-time reactions.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-[1.25rem] border border-white/10 bg-black/45 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Top room
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    Opening Night Society
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    386 listeners trading favorite OP transitions.
                  </p>
                </div>
                <div className="rounded-[1.25rem] border border-white/10 bg-black/45 p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                    Spotlight artist
                  </p>
                  <p className="mt-3 text-lg font-semibold text-white">
                    Hiroyuki Sawano
                  </p>
                  <p className="mt-1 text-sm text-white/60">
                    Cinematic score discussions are peaking right now.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
