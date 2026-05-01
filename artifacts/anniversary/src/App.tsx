import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Countdown } from "@/components/Countdown";
import { FadeIn } from "@/components/FadeIn";

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.1], [0, 100]);

  // May 1, 2025
  const startDate = new Date(2025, 4, 1); 
  const targetDate = new Date(2026, 4, 1); // Mocked exact 1 year for context

  return (
    <div ref={containerRef} className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden">
      
      {/* 1. HERO - THE REVEAL */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ opacity: heroOpacity, y: heroY }}
        >
          <div className="absolute inset-0 bg-background/30 z-10" />
          <img 
            src="/hero.png" 
            alt="Soft light on a bed" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        
        <div className="relative z-20 text-center px-6 mix-blend-multiply">
          <FadeIn delay={0.5} direction="up">
            <p className="text-sm tracking-[0.3em] uppercase text-foreground/70 mb-6">Chapter One</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif text-foreground leading-tight">
              365 Days.
            </h1>
          </FadeIn>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
        >
          <span className="text-xs tracking-widest uppercase text-foreground/50">Scroll softly</span>
          <div className="w-[1px] h-12 bg-foreground/20 overflow-hidden relative">
            <motion.div 
              className="absolute top-0 left-0 w-full h-full bg-foreground"
              animate={{ y: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            />
          </div>
        </motion.div>
      </section>

      {/* 2. THE TIME WE'VE SHARED */}
      <section className="py-32 px-6 md:py-48 max-w-4xl mx-auto text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-serif mb-8 text-primary">Every single second.</h2>
          <p className="text-lg md:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
            It feels like I blinked and a whole year slipped by. But when I look back, every day has been filled with quiet moments, loud laughs, and the kind of peace I didn't know I was looking for.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <Countdown startDate={startDate} targetDate={targetDate} />
        </FadeIn>
      </section>

      {/* 3. THE BEGINNING (PARALLAX + FLOWERS) */}
      <section className="relative py-32 md:py-48 flex items-center justify-center min-h-[80vh]">
        <div className="absolute inset-0 z-0">
          <motion.div 
            className="w-full h-full"
            initial={{ scale: 1.1 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-background/60 z-10" />
            <img 
              src="/flowers.png" 
              alt="Pressed flowers" 
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        <div className="relative z-20 max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="text-sm tracking-[0.2em] uppercase text-primary mb-6">How it started</p>
            <h3 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              A spark in the quiet.
            </h3>
            <div className="space-y-6 text-lg md:text-xl text-foreground/80 font-light leading-relaxed">
              <p>
                I remember exactly what you were wearing. I remember the way the light caught your face, and the specific rhythm of your laugh. 
              </p>
              <p>
                I didn't know then that you were about to change the entire landscape of my life. I just knew I didn't want the evening to end.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 4. THE LITTLE THINGS */}
      <section className="py-32 md:py-48 px-6 bg-card">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-24">
            <h3 className="text-3xl md:text-5xl font-serif text-primary mb-6">It's in the details.</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">Not just the grand gestures, but the invisible threads that tie us together.</p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <FadeIn delay={0.1} direction="up" className="space-y-4">
              <div className="w-12 h-[1px] bg-primary mb-6" />
              <h4 className="text-xl font-serif">Sunday Mornings</h4>
              <p className="text-muted-foreground font-light leading-relaxed">
                The way the house feels when we're doing absolutely nothing. Two cups of coffee, the sun pouring in, and the beautiful silence of just being near you.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} direction="up" className="space-y-4">
              <div className="w-12 h-[1px] bg-primary mb-6" />
              <h4 className="text-xl font-serif">The Way You Look At Me</h4>
              <p className="text-muted-foreground font-light leading-relaxed">
                That specific glance from across a crowded room that says everything. It anchors me. It feels like coming home.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} direction="up" className="space-y-4">
              <div className="w-12 h-[1px] bg-primary mb-6" />
              <h4 className="text-xl font-serif">Midnight Kitchen Dances</h4>
              <p className="text-muted-foreground font-light leading-relaxed">
                Swaying to a slow song while the rest of the world sleeps. Those are the moments I fold up and keep in my pocket.
              </p>
            </FadeIn>

            <FadeIn delay={0.4} direction="up" className="space-y-4">
              <div className="w-12 h-[1px] bg-primary mb-6" />
              <h4 className="text-xl font-serif">Your Resilience</h4>
              <p className="text-muted-foreground font-light leading-relaxed">
                Watching you navigate the world with such grace and fire. I am constantly in awe of the person you are.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. THE FEELING (CANDLES) */}
      <section className="relative py-32 md:py-48 flex items-center justify-center min-h-[90vh]">
        <div className="absolute inset-0 z-0 bg-black">
          <motion.div 
            className="w-full h-full opacity-60 mix-blend-luminosity"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            transition={{ duration: 2 }}
            viewport={{ once: true }}
          >
            <img 
              src="/candles.png" 
              alt="Candles and wine" 
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100e] via-transparent to-transparent z-10" />
        </div>

        <div className="relative z-20 max-w-2xl mx-auto px-6 text-center text-[#f2ebe5]">
          <FadeIn>
            <h3 className="text-4xl md:text-6xl font-serif mb-12 italic leading-tight text-white/90">
              "You are the finest, loveliest, tenderest, and most beautiful person I have ever known..."
            </h3>
            <p className="text-lg md:text-xl font-light text-white/70 tracking-wide">
              — F. Scott Fitzgerald
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 6. THE FUTURE */}
      <section className="py-32 px-6 bg-[#14100e] text-[#f2ebe5]">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <div className="w-px h-24 bg-white/20 mx-auto mb-16" />
            <h3 className="text-3xl md:text-4xl font-serif mb-8 text-white/90">To all the tomorrows.</h3>
            <div className="space-y-6 text-lg text-white/70 font-light leading-relaxed">
              <p>
                One year is a milestone, but to me, it just feels like the prologue. 
              </p>
              <p>
                I am so deeply excited for everything that comes next. For the trips we haven't taken, the apartments we haven't lived in, and the versions of ourselves we haven't met yet. 
              </p>
              <p>
                As long as my hand is in yours, I know I'm walking in the right direction.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 7. CLOSING */}
      <section className="py-48 px-6 bg-background flex flex-col items-center justify-center text-center">
        <FadeIn delay={0.2}>
          <p className="text-xl md:text-2xl font-serif text-foreground/80 mb-12">
            Happy Anniversary, my love.
          </p>
          
          <div className="mt-12 flex flex-col items-center">
            <span className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-4">Always,</span>
            <span className="font-serif italic text-3xl text-primary">Your Name</span>
          </div>
        </FadeIn>
      </section>

    </div>
  );
}

export default App;
