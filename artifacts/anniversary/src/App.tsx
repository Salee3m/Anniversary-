import { motion } from "framer-motion";
import { Countdown } from "@/components/Countdown";
import { FadeIn } from "@/components/FadeIn";

function getJuneNineteenth2025Start() {
  return new Date(2025, 5, 19, 0, 0, 0, 0);
}

const memories = [
  {
    src: "/first-feeling.mp4",
    title: "The first feeling",
    caption: "That soft, unforgettable moment when everything started to mean more.",
    mediaType: "video",
  },
  {
    src: "/little-signs-of-love.jpg",
    title: "Little signs of love",
    caption: "All the small details that made the story feel alive.",
  },
  {
    src: "/warm-nights.jpg",
    title: "Warm nights",
    caption: "The kind of evening that feels like home even before it ends.",
  },
  {
    src: "/memory-keep.jpg",
    title: "A memory to keep",
    caption: "A beautiful place to hold the moments that matter most.",
  },
];

const chatMoments = [
  {
    date: "02 Sep 2025",
    time: "06:25",
    sender: "Maryama",
    title: "You’re my first in everything",
    message: "Baby I have never felt something like this before and it feels like you’re my first in everything 🥹",
    note: "Exact words from the chat export.",
  },
  {
    date: "02 Sep 2025",
    time: "06:25",
    sender: "Maryama",
    title: "My first kiss, my first hug",
    message: "You’re my first kiss, my first hug 🫂 baby you’re my first in everything cox I feel safe when I’m with you 🫠🥹❤️",
    note: "Exact words from the chat export.",
  },
  {
    date: "05 Dec 2025",
    time: "04:54",
    sender: "Sirleeem",
    title: "I can’t wait to marry you",
    message: "I can’t wait to marry you.🥹",
    note: "Exact words from the chat export.",
  },
  {
    date: "02 Sep 2025",
    time: "06:25",
    sender: "Maryama",
    title: "You make me feel enough",
    message: "you're the first person who makes me feel like i'm enough and the first one to show me what i love you actually means.",
    note: "Exact words from the chat export.",
  },
  {
    date: "02 Sep 2025",
    time: "06:40",
    sender: "Maryama",
    title: "Thank you for everything",
    message: "I think one of my favorite feelings is laughing with you and realizing halfway through how much I enjoy you and your existence 🤍❤️‍🔥❤️thank you baby",
    note: "Exact words from the chat export.",
  },
  {
    date: "02 Sep 2025",
    time: "06:40",
    sender: "Maryama",
    title: "Out of words",
    message: "Baby I’m out of words Just know that I love you more than words can express 🥹🫂",
    note: "Exact words from the chat export.",
  },
];

const timeline = [
  {
    label: "The Beginning",
    quote: "19th June — The day we both agreed to officially start dating.",
    meta: "Salim & Maryam · 19 June 2025",
  },
  {
    label: "The Realization",
    quote: "I can still remember telling you I 80% Love you...",
    meta: "Salim · 02 Aug 2025, 21:34:22",
  },
  {
    label: "The Commitment",
    quote: "Promise I will always be with you Isah.",
    meta: "Maryama · 17 Aug 2025, 22:19:56",
  },
  {
    label: "The Future",
    quote: "All my life long dreams have been readjusted to include you in them.",
    meta: "Salim · 02 Apr 2026, 18:16:40",
  },
];

const reasons = [
  "You’ve shown me the difference between being wanted and being loved... With you, I feel safe, seen, and truly cherished.",
  "Because Maryama makes ordinary days feel soft and special.",
  "Because her smile can change the whole mood of a room.",
  "Because Salim always finds peace in her presence.",
  "Because the love between them feels calm, real, and deep.",
  "Because the little things matter just as much as the big moments.",
  "Because every shared memory already feels like a treasure.",
];

const promises = [
  "More slow mornings together.",
  "More photos, more laughter, more stories.",
  "More places to go and more dreams to build.",
  "More ways to choose each other every day.",
];

function App() {
  const anniversaryDate = getJuneNineteenth2025Start();

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden">
      <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/hero.png"
            alt="Soft romantic light"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-background/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/15 via-background/28 to-background/55" />
        </div>

        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <FadeIn delay={0.2} direction="up">
            <p className="text-xs md:text-sm tracking-[0.35em] uppercase text-foreground/60 mb-6">
              For Maryama
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-tight text-foreground">
              Salim & Maryama
            </h1>
            <p className="mt-6 text-base md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From June 19, 2025 — a place for memories, pictures, and all the little things that made the year unforgettable.
            </p>
          </FadeIn>

          <FadeIn delay={0.45}>
            <Countdown startDate={anniversaryDate} />
          </FadeIn>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 1 }}
            className="mt-8 flex flex-col items-center gap-2 text-foreground/50"
          >
            <span className="text-[10px] md:text-xs tracking-[0.3em] uppercase">Scroll gently</span>
            <div className="w-px h-12 bg-foreground/20 relative overflow-hidden">
              <motion.div
                className="absolute top-0 left-0 w-full h-full bg-foreground/70"
                animate={{ y: ["-100%", "100%"] }}
                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 md:py-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">A note from Salim</p>
            <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
              To Maryama, with every part of my heart.
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-3xl mx-auto">
              This is for the quiet moments, the loud laughter, the shared silences, and the feeling that life became softer and more beautiful once you were in it.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 md:py-40 px-6 bg-card">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-16 md:mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Photos and memories</p>
            <h2 className="text-3xl md:text-5xl font-serif">Moments I want to keep forever</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {memories.map((memory, index) => (
              <FadeIn key={memory.title} delay={index * 0.12} direction="up">
                <div className="group h-full overflow-hidden rounded-2xl border border-border bg-background shadow-sm">
                  <div className="aspect-[4/5] overflow-hidden">
                    {memory.mediaType === "video" ? (
                      <video
                        src={memory.src}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={memory.title}
                        className="w-full h-full object-contain bg-black/5 p-2 transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <img
                        src={memory.src}
                        alt={memory.title}
                        className="w-full h-full object-contain bg-black/5 p-2 transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-xl font-serif text-primary">{memory.title}</h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                      {memory.caption}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-40 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-16 md:mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">From our WhatsApp chat</p>
            <h2 className="text-3xl md:text-5xl font-serif">Moments I want to remember</h2>
            <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A few exact lines from our chat that mark the beginning, the realization, the commitment, and the future.
            </p>
          </FadeIn>

          <div className="relative">
            <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
            <div className="space-y-8 md:space-y-10">
              {timeline.map((item, index) => (
                <FadeIn key={item.label} delay={index * 0.1} direction="up">
                  <div className={`relative flex items-start gap-6 md:gap-10 ${index % 2 === 0 ? "md:pr-[6rem]" : "md:pl-[6rem] md:flex-row-reverse"}`}>
                    <div className="relative z-10 mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background shadow-sm">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                    </div>

                    <div className="flex-1 rounded-3xl border border-border bg-card p-6 md:p-8 shadow-sm">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-xs tracking-[0.28em] uppercase text-primary">{item.label}</span>
                        <span className="text-xs text-muted-foreground">{item.meta}</span>
                      </div>
                      <p className="text-xl md:text-2xl font-serif leading-relaxed text-foreground/90">
                        “{item.quote}”
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-40 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-16 md:mb-20">
            <p className="text-xs tracking-[0.3em] uppercase text-primary mb-4">Why this matters</p>
            <h2 className="text-3xl md:text-5xl font-serif">A few reasons I always choose you</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {reasons.map((reason, index) => (
              <FadeIn key={reason} delay={index * 0.08} direction="up">
                <div className="h-full rounded-2xl border border-border bg-card p-6 md:p-8">
                  <div className="w-12 h-px bg-primary mb-5" />
                  <p className="text-base md:text-lg text-foreground/85 leading-relaxed">{reason}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-40 px-6 bg-[#14100e] text-[#f2ebe5]">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <p className="text-xs tracking-[0.3em] uppercase text-[#f2ebe5]/60 mb-4">Next chapter</p>
            <h2 className="text-3xl md:text-5xl font-serif mb-8">What I want for us next</h2>
            <div className="space-y-4 text-lg md:text-xl text-[#f2ebe5]/75 font-light leading-relaxed">
              {promises.map((promise) => (
                <p key={promise}>{promise}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 md:py-40 px-6 flex flex-col items-center justify-center text-center">
        <FadeIn delay={0.2}>
          <p className="text-2xl md:text-3xl font-serif text-foreground/90 mb-10">
            Happy Anniversary, Maryama.
          </p>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From Salim, with love — today, on June 19, and for every beautiful day that comes after.
          </p>

          <div className="mt-14 flex flex-col items-center">
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Always yours,</span>
            <span className="font-serif italic text-3xl text-primary">Salim</span>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}

export default App;
