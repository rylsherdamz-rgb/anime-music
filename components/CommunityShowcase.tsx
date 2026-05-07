"use client";

import { useDeferredValue, useMemo, useState, startTransition } from "react";
import {
  Flame,
  Globe,
  MapPinned,
  MessageCircleMore,
  Music4,
  Radio,
  Search,
  Send,
  Sparkles,
  Users,
} from "lucide-react";

type ListenerPin = {
  id: string;
  city: string;
  country: string;
  x: string;
  y: string;
  track: string;
  artist: string;
  listeners: number;
  vibe: string;
  note: string;
  room: string;
  tags: string[];
};

type ChatChannel = {
  id: string;
  name: string;
  status: string;
  description: string;
  messages: {
    user: string;
    location: string;
    text: string;
    time: string;
  }[];
};

type ArtistSpotlight = {
  name: string;
  lane: string;
  listeners: string;
  monthlyPulse: string;
  track: string;
  note: string;
};

type WallPost = {
  title: string;
  host: string;
  category: string;
  description: string;
  stats: string;
};

const listenerPins: ListenerPin[] = [
  {
    id: "tokyo",
    city: "Tokyo",
    country: "Japan",
    x: "83%",
    y: "37%",
    track: "Avid",
    artist: "Hiroyuki Sawano / mizuki",
    listeners: 246,
    vibe: "Cinematic score",
    note: "Late-night listeners are comparing 86 and Attack on Titan war themes.",
    room: "Sawano Signal",
    tags: ["scores", "orchestral", "night-drive"],
  },
  {
    id: "manila",
    city: "Manila",
    country: "Philippines",
    x: "74%",
    y: "53%",
    track: "Gurenge",
    artist: "LiSA",
    listeners: 312,
    vibe: "Shounen anthem",
    note: "The room is trading best live versions and favorite sword-fight openings.",
    room: "OP Arena",
    tags: ["openings", "karaoke", "high-energy"],
  },
  {
    id: "seoul",
    city: "Seoul",
    country: "South Korea",
    x: "79%",
    y: "36%",
    track: "Idol",
    artist: "YOASOBI",
    listeners: 188,
    vibe: "Pop crossover",
    note: "Fans are debating anime chart dominance and best stage arrangements.",
    room: "Star Prism",
    tags: ["idol", "pop", "viral"],
  },
  {
    id: "paris",
    city: "Paris",
    country: "France",
    x: "49%",
    y: "33%",
    track: "The Rumbling",
    artist: "SiM",
    listeners: 131,
    vibe: "Heavy ending",
    note: "Metal-core fans are queuing darker EDs and discussing mosh-friendly OPs.",
    room: "Titan Basement",
    tags: ["heavy", "edm", "alt-rock"],
  },
  {
    id: "nairobi",
    city: "Nairobi",
    country: "Kenya",
    x: "55%",
    y: "58%",
    track: "Blue Bird",
    artist: "Ikimonogakari",
    listeners: 94,
    vibe: "Nostalgia lift",
    note: "Naruto-era favorites are driving a mellow singalong thread tonight.",
    room: "Leaf Village FM",
    tags: ["nostalgia", "singalong", "classic"],
  },
  {
    id: "sao-paulo",
    city: "Sao Paulo",
    country: "Brazil",
    x: "31%",
    y: "71%",
    track: "Kaikai Kitan",
    artist: "Eve",
    listeners: 203,
    vibe: "Dark groove",
    note: "Jujutsu Kaisen fans are swapping remixes and favorite cursed-energy edits.",
    room: "Black Flash Loop",
    tags: ["dark-pop", "edits", "j-rock"],
  },
  {
    id: "los-angeles",
    city: "Los Angeles",
    country: "United States",
    x: "14%",
    y: "40%",
    track: "Tank!",
    artist: "SEATBELTS",
    listeners: 165,
    vibe: "Jazz cult",
    note: "Cowboy Bebop heads are curating horn-heavy OST sets for weekend sessions.",
    room: "Space Jam Session",
    tags: ["jazz", "ost", "cult-favorite"],
  },
];

const chatChannels: ChatChannel[] = [
  {
    id: "global-op",
    name: "Global OP Room",
    status: "682 live",
    description: "Fast-moving chat for openings, first impressions, and crowd favorites.",
    messages: [
      {
        user: "Miko",
        location: "Osaka",
        text: "Aimer transitions from Fate tracks into 86 still feel undefeated.",
        time: "just now",
      },
      {
        user: "Jules",
        location: "Paris",
        text: "Need more brass-heavy OP recommendations after replaying Tank! all day.",
        time: "2m",
      },
      {
        user: "Kai",
        location: "Manila",
        text: "Anyone hosting a room for old-school Bleach openings later tonight?",
        time: "5m",
      },
    ],
  },
  {
    id: "city-sightings",
    name: "City Sightings",
    status: "118 live",
    description: "Map-first reactions to what listeners in each city are looping right now.",
    messages: [
      {
        user: "Ari",
        location: "Sao Paulo",
        text: "Brazil is all-in on Eve tonight. The edits room is chaos in the best way.",
        time: "1m",
      },
      {
        user: "Rey",
        location: "Los Angeles",
        text: "Bebop jazz set just hit 160 listeners. Horn section supremacy.",
        time: "4m",
      },
      {
        user: "Noa",
        location: "Seoul",
        text: "Idol chatter is pulling non-anime fans into the app. Good sign.",
        time: "8m",
      },
    ],
  },
  {
    id: "artist-deep-dives",
    name: "Artist Deep Dives",
    status: "205 live",
    description: "Longer-form discussion about composers, singers, labels, and arrangements.",
    messages: [
      {
        user: "Sena",
        location: "Tokyo",
        text: "Sawano collabs deserve their own timeline in the app, not just track cards.",
        time: "3m",
      },
      {
        user: "Mara",
        location: "Nairobi",
        text: "We should pin community primers for veteran anisong artists.",
        time: "9m",
      },
      {
        user: "Theo",
        location: "New York",
        text: "A LiSA artist card with live-set eras would be huge for new fans.",
        time: "12m",
      },
    ],
  },
];

const artistSpotlights: ArtistSpotlight[] = [
  {
    name: "LiSA",
    lane: "Arena-shaking vocal powerhouse",
    listeners: "12.4k weekly room joins",
    monthlyPulse: "+28%",
    track: "Gurenge",
    note: "Best for battle-ready playlists, live-take comparisons, and explosive OP energy.",
  },
  {
    name: "Aimer",
    lane: "Night-bloom ballad architect",
    listeners: "8.1k weekly room joins",
    monthlyPulse: "+16%",
    track: "Zankyosanka",
    note: "A natural anchor for moonlit listening parties and dramatic ED discussions.",
  },
  {
    name: "YOASOBI",
    lane: "Crossover chart magnet",
    listeners: "14.3k weekly room joins",
    monthlyPulse: "+31%",
    track: "Idol",
    note: "Drives discovery beyond core anime fandom and creates strong viral map moments.",
  },
  {
    name: "Hiroyuki Sawano",
    lane: "Epic score worldbuilder",
    listeners: "9.7k weekly room joins",
    monthlyPulse: "+11%",
    track: "Avid",
    note: "A tentpole for soundtrack scholars, orchestral fans, and cinematic room curation.",
  },
  {
    name: "Eve",
    lane: "Shadowy alt-pop storyteller",
    listeners: "6.9k weekly room joins",
    monthlyPulse: "+21%",
    track: "Kaikai Kitan",
    note: "Perfect for darker map clusters, remix culture, and design-forward fan rooms.",
  },
];

const wallPosts: WallPost[] = [
  {
    title: "Openings That Changed Your Anime Taste",
    host: "Hosted by Opening Night Society",
    category: "Community prompt",
    description:
      "A rotating wall thread where members post the OP that changed how they listened to anime music.",
    stats: "1.4k replies today",
  },
  {
    title: "Japan Culture Starter Guide for New Fans",
    host: "Curated by Tokyo Room Mods",
    category: "Culture board",
    description:
      "Context cards connecting anisong eras, live houses, idol circuits, and major labels behind the tracks.",
    stats: "Saved by 842 members",
  },
  {
    title: "Weekend Listening Party Calendar",
    host: "Maintained by Atlas Volunteers",
    category: "Events",
    description:
      "Fan-hosted room schedule covering orchestral nights, nostalgic OP marathons, and voice-actor spotlights.",
    stats: "29 rooms this weekend",
  },
];

export default function CommunityShowcase() {
  const [selectedPinId, setSelectedPinId] = useState(listenerPins[1].id);
  const [activeChannelId, setActiveChannelId] = useState(chatChannels[0].id);
  const [searchTerm, setSearchTerm] = useState("");

  const deferredSearch = useDeferredValue(searchTerm);

  const selectedPin =
    listenerPins.find((pin) => pin.id === selectedPinId) ?? listenerPins[0];
  const activeChannel =
    chatChannels.find((channel) => channel.id === activeChannelId) ??
    chatChannels[0];

  const filteredArtists = useMemo(() => {
    const normalized = deferredSearch.trim().toLowerCase();

    if (!normalized) {
      return artistSpotlights;
    }

    return artistSpotlights.filter((artist) => {
      return (
        artist.name.toLowerCase().includes(normalized) ||
        artist.track.toLowerCase().includes(normalized) ||
        artist.lane.toLowerCase().includes(normalized)
      );
    });
  }, [deferredSearch]);

  return (
    <div className="section-shell space-y-6 pb-16 pt-6 sm:space-y-8 sm:pb-24">
      <section
        id="map"
        className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        aria-labelledby="map-heading"
      >
        <div className="panel glow-ring rounded-[2rem] p-5 sm:p-6 lg:p-7">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Live listening map</p>
              <h2
                id="map-heading"
                className="display-font mt-2 text-3xl text-white sm:text-4xl"
              >
                See where anime music is landing right now.
              </h2>
            </div>
            <div className="rounded-full border border-white/10 bg-black/25 px-4 py-2 text-sm text-white/70">
              18 active cities synced this hour
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-[1fr_18rem]">
            <div className="relative min-h-[24rem] overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(119,215,245,0.18),transparent_24%),linear-gradient(180deg,rgba(12,18,30,0.95),rgba(6,10,19,0.95))]">
              <div className="absolute inset-6 rounded-[1.5rem] border border-dashed border-white/10" />
              <div className="absolute left-[9%] top-[24%] h-[18%] w-[20%] rounded-[45%] border border-white/9 bg-white/4" />
              <div className="absolute left-[25%] top-[52%] h-[24%] w-[15%] rounded-[48%] border border-white/8 bg-white/4" />
              <div className="absolute left-[42%] top-[23%] h-[20%] w-[15%] rounded-[42%] border border-white/8 bg-white/4" />
              <div className="absolute left-[47%] top-[48%] h-[28%] w-[14%] rounded-[42%] border border-white/8 bg-white/4" />
              <div className="absolute left-[68%] top-[19%] h-[18%] w-[18%] rounded-[50%] border border-white/8 bg-white/4" />
              <div className="absolute left-[73%] top-[43%] h-[22%] w-[12%] rounded-[42%] border border-white/8 bg-white/4" />

              {listenerPins.map((pin) => {
                const isSelected = pin.id === selectedPin.id;

                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() =>
                      startTransition(() => setSelectedPinId(pin.id))
                    }
                    className={`absolute flex min-h-11 min-w-11 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 ${
                      isSelected ? "z-20" : "z-10"
                    }`}
                    style={{ left: pin.x, top: pin.y }}
                    aria-pressed={isSelected}
                    aria-label={`${pin.city}, ${pin.country}. ${pin.track} by ${pin.artist}`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                        isSelected
                          ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] shadow-[0_0_24px_rgba(246,198,103,0.7)]"
                          : "border-white/45 bg-white/18"
                      }`}
                    />
                    <span
                      className={`rounded-full border px-3 py-1 text-[0.68rem] uppercase tracking-[0.18em] ${
                        isSelected
                          ? "border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/16 text-[var(--accent-gold)]"
                          : "border-white/12 bg-slate-950/65 text-white/66"
                      }`}
                    >
                      {pin.city}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-4 left-4 rounded-[1.2rem] border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white/65">
                Cluster heat: Manila, Tokyo, Sao Paulo, Los Angeles
              </div>
            </div>

            <aside className="rounded-[1.75rem] border border-white/10 bg-black/28 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/48">
                    Selected city
                  </p>
                  <h3 className="display-font mt-1 text-2xl text-white">
                    {selectedPin.city}
                  </h3>
                </div>
                <MapPinned className="text-[var(--accent-pink)]" size={20} />
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/48">
                    Currently looping
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    {selectedPin.track}
                  </p>
                  <p className="text-sm text-white/62">{selectedPin.artist}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/48">
                      Room
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">
                      {selectedPin.room}
                    </p>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/48">
                      Listeners
                    </p>
                    <p className="mt-2 text-sm font-medium text-white">
                      {selectedPin.listeners} live
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/48">
                    Vibe
                  </p>
                  <p className="mt-2 text-sm text-white/74">
                    {selectedPin.vibe}
                  </p>
                </div>

                <p className="text-sm leading-6 text-white/70">
                  {selectedPin.note}
                </p>

                <div className="flex flex-wrap gap-2">
                  {selectedPin.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/62"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>

        <div className="space-y-6">
          <div className="panel glow-ring rounded-[2rem] p-5 sm:p-6">
            <p className="eyebrow">What makes it sticky</p>
            <div className="mt-4 grid gap-3">
              {[
                {
                  title: "Spotify-powered now playing",
                  text: "Pins become living profile cards once listeners connect their Spotify session and broadcast the current track.",
                  icon: Music4,
                },
                {
                  title: "Realtime community pulse",
                  text: "Supabase Realtime can sync map changes, reactions, room joins, and chat messages without polling loops.",
                  icon: Radio,
                },
                {
                  title: "Culture-rich discovery",
                  text: "Artist cards and wall posts can frame anisong history, labels, composers, and Japan culture without feeling academic.",
                  icon: Globe,
                },
              ].map(({ title, text, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/8 text-[var(--accent-cyan)]">
                    <Icon size={18} />
                  </div>
                  <p className="text-base font-semibold text-white">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-white/66">{text}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="panel rounded-[2rem] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow">Launch stack</p>
                <h3 className="display-font mt-2 text-3xl text-white">
                  Build path
                </h3>
              </div>
              <Sparkles className="text-[var(--accent-gold)]" size={20} />
            </div>
            <div className="mt-4 space-y-3 text-sm leading-6 text-white/70">
              <p>
                Spotify user data should use Authorization Code with PKCE and
                request only the minimum scopes needed for profile and listening
                features.
              </p>
              <p>
                Google Maps can replace the stylized map shell once a secure API
                key is available. Pin cards and selected-city state can stay the
                same.
              </p>
              <p>
                Supabase Realtime fits the global chat, room reactions, and
                community wall feed naturally, with optimistic UI layered on top.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="artists"
        className="panel glow-ring rounded-[2rem] p-5 sm:p-6 lg:p-7"
        aria-labelledby="artists-heading"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Artist discovery</p>
            <h2
              id="artists-heading"
              className="display-font mt-2 text-3xl text-white sm:text-4xl"
            >
              Spotlight the voices and composers behind the fandom.
            </h2>
          </div>

          <label className="flex min-h-12 w-full items-center gap-3 rounded-full border border-white/12 bg-black/30 px-4 lg:max-w-sm">
            <Search size={18} className="text-white/45" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search artist, track, or style"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            />
          </label>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredArtists.map((artist) => (
            <article
              key={artist.name}
              className="rounded-[1.6rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="display-font text-3xl text-white">{artist.name}</p>
                  <p className="mt-1 text-sm text-white/58">{artist.lane}</p>
                </div>
                <div className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                  {artist.monthlyPulse}
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-white/72">
                <div className="flex items-center justify-between">
                  <span>Signature pull</span>
                  <span className="text-white">{artist.track}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Community traction</span>
                  <span className="text-white">{artist.listeners}</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-6 text-white/66">{artist.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="chat"
        className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]"
        aria-labelledby="chat-heading"
      >
        <div className="panel glow-ring rounded-[2rem] p-5 sm:p-6">
          <p className="eyebrow">Global chat</p>
          <h2
            id="chat-heading"
            className="display-font mt-2 text-3xl text-white sm:text-4xl"
          >
            Make the room feel alive, not empty.
          </h2>

          <div className="mt-6 space-y-3">
            {chatChannels.map((channel) => {
              const isActive = channel.id === activeChannel.id;

              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() =>
                    startTransition(() => setActiveChannelId(channel.id))
                  }
                  className={`w-full rounded-[1.4rem] border px-4 py-4 text-left transition ${
                    isActive
                      ? "border-[var(--accent-red)]/40 bg-[var(--accent-red)]/10"
                      : "border-white/10 bg-white/5 hover:border-white/24 hover:bg-white/8"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-base font-semibold text-white">
                        {channel.name}
                      </p>
                      <p className="mt-1 text-sm text-white/60">
                        {channel.description}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/68">
                      {channel.status}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="panel-strong rounded-[2rem] p-5 sm:p-6">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/48">
                Active channel
              </p>
              <h3 className="display-font mt-1 text-3xl text-white">
                {activeChannel.name}
              </h3>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/68">
              <Users size={16} />
              {activeChannel.status}
            </div>
          </div>

          <div className="space-y-4 py-5">
            {activeChannel.messages.map((message) => (
              <article
                key={`${message.user}-${message.time}-${message.text}`}
                className="rounded-[1.4rem] border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-cyan)]/14 text-xs font-semibold text-[var(--accent-cyan)]">
                      {message.user.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-white">{message.user}</p>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/48">
                        {message.location}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-white/42">{message.time}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/74">
                  {message.text}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-black/28 p-4">
            <div className="flex min-h-12 items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4">
              <MessageCircleMore size={18} className="text-white/42" />
              <span className="flex-1 text-sm text-white/42">
                Drop a hot take about your current anisong obsession...
              </span>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-gold)] text-slate-950 transition hover:bg-[#ffd98e]"
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="community"
        className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]"
        aria-labelledby="community-heading"
      >
        <div className="panel glow-ring rounded-[2rem] p-5 sm:p-6 lg:p-7">
          <p className="eyebrow">Community wall</p>
          <h2
            id="community-heading"
            className="display-font mt-2 text-3xl text-white sm:text-4xl"
          >
            Threads, listening parties, and cultural context in one place.
          </h2>

          <div className="mt-6 space-y-4">
            {wallPosts.map((post) => (
              <article
                key={post.title}
                className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-white/10 bg-black/24 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--accent-pink)]">
                    {post.category}
                  </span>
                  <span className="text-xs uppercase tracking-[0.18em] text-white/42">
                    {post.host}
                  </span>
                </div>
                <p className="mt-4 text-xl font-semibold text-white">
                  {post.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-white/68">
                  {post.description}
                </p>
                <p className="mt-4 text-sm text-[var(--accent-gold)]">
                  {post.stats}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="panel-strong rounded-[2rem] p-5 sm:p-6 lg:p-7">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              {
                title: "Feature set that matters",
                icon: Flame,
                points: [
                  "City pins tied to current listeners",
                  "Realtime chat and room reactions",
                  "Artist-first discovery surfaces",
                  "Culture and community prompts",
                ],
              },
              {
                title: "Product voice",
                icon: Sparkles,
                points: [
                  "Professional but warm editorial UI",
                  "Nightlife-inspired visuals with Japanese pop cues",
                  "Clear attribution and Spotify-aware listening moments",
                  "Strong social proof throughout the page",
                ],
              },
            ].map(({ title, icon: Icon, points }) => (
              <article
                key={title}
                className="rounded-[1.6rem] border border-white/10 bg-white/5 p-5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-[var(--accent-gold)]">
                  <Icon size={18} />
                </div>
                <p className="mt-4 text-lg font-semibold text-white">{title}</p>
                <div className="mt-4 space-y-3">
                  {points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-cyan)]" />
                      <p className="text-sm leading-6 text-white/70">{point}</p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
