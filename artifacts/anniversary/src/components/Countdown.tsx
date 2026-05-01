import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface CountdownProps {
  startDate: Date;
  targetDate: Date;
}

export function Countdown({ startDate, targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // We want to show a live counter from exactly one year ago up to now, 
    // but the prompt specifies: "exactly 1 year — use May 1, 2025 as the start date, today is May 1, 2026"
    // So the target is fixed to exactly 1 year of duration. 
    // Wait, the prompt says "showing exactly how long they've been together (exactly 1 year)".
    // So we will just show the live time from startDate to "now" (which we mock as targetDate if we want it static, 
    // or we just show a live counter from May 1, 2025 up to real current time).
    // Let's make it a live counter from May 1, 2025.
    
    const calculateTimeLeft = () => {
      // Use targetDate as the "current" reference if we want it strictly exactly 1 year, 
      // but a live counter feels better. Let's make it live from the start date.
      // Wait, the prompt said "today is May 1, 2026" - this implies we might just want to lock it to that or let it count up.
      // Let's count up from May 1, 2025 to the actual Date.now().
      
      const now = new Date().getTime();
      const difference = now - startDate.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [startDate]);

  return (
    <div className="flex justify-center gap-6 text-center mt-8">
      {[
        { label: "Days", value: timeLeft.days },
        { label: "Hours", value: timeLeft.hours },
        { label: "Minutes", value: timeLeft.minutes },
        { label: "Seconds", value: timeLeft.seconds },
      ].map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className="flex flex-col items-center"
        >
          <div className="text-4xl md:text-6xl font-serif text-primary/90 mb-2">
            {String(item.value).padStart(2, "0")}
          </div>
          <div className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
            {item.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
