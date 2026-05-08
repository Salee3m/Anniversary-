import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CountdownProps {
  startDate: Date;
}

function getTimeElapsed(startDate: Date) {
  const difference = Math.max(Date.now() - startDate.getTime(), 0);

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function Countdown({ startDate }: CountdownProps) {
  const [timeElapsed, setTimeElapsed] = useState(() => getTimeElapsed(startDate));

  useEffect(() => {
    const update = () => setTimeElapsed(getTimeElapsed(startDate));
    update();
    const timer = window.setInterval(update, 1000);

    return () => window.clearInterval(timer);
  }, [startDate]);

  return (
    <div className="flex flex-wrap justify-center gap-5 md:gap-8 text-center mt-10">
      {[
        { label: "Days", value: timeElapsed.days },
        { label: "Hours", value: timeElapsed.hours },
        { label: "Minutes", value: timeElapsed.minutes },
        { label: "Seconds", value: timeElapsed.seconds },
      ].map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.08 }}
          className="min-w-20 flex flex-col items-center"
        >
          <div className="text-4xl md:text-6xl font-serif text-primary/90 mb-2 tabular-nums">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="text-[10px] md:text-xs tracking-[0.22em] uppercase text-muted-foreground">
            {item.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
