// 🎂 Birthday Love Website — Single-File React Component (TypeScript, no shadcn)
// Dependencies: framer-motion, lucide-react, TailwindCSS
// npm i framer-motion lucide-react
import { Volume2, VolumeX, Music4 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart,
  Sparkles,
  Gift,
  Camera,
  Download,
  Unlock,
  Calendar,
  Clock,
  Quote,
} from "lucide-react";

// =====================
// ====== CONFIG =======
// =====================
const CONFIG = {
  recipientName: "Gaelle",
  senderName: "Christian Nabil Afif Abdo Assaad Youssef Bassil",
  birthday: "2025-08-10T00:00:00+03:00", // Asia/Beirut midnight
  coverLine: "You are my favorite everything.",
  reasons: [
    "You make ordinary moments feel cinematic.",
    "You challenge me to be kinder, smarter, braver.",
    "Your laugh is my favorite sound.",
    "You spot beauty where others miss it.",
    "You love fiercely and quietly — the best combo.",
    "With you, ‘home’ is a person, not a place.",
  ],
  loveNotes: [
    "I love the way your eyes light up when you explain something you care about.",
    "Thank you for choosing me on the good days — and especially on the hard ones.",
    "You’re my calm in chaos, and my chaos when life gets too calm.",
    "Every version of my future looks better with you in it.",
  ],
  timeline: [
    { date: "The Day We Met", text: "Didn’t know then, but something shifted." },
    { date: "First Adventure", text: "We got lost and somehow found more of us." },
    { date: "Our Running Joke", text: "Still funny. Still ours." },
    { date: "Today", text: "Another lap around the sun with you — I’m grateful." },
  ],
  vouchers: [
    { title: "Breakfast in Bed", detail: "Your menu, your time." },
    { title: "Spa Night", detail: "Candles, masks, foot rub. Non-negotiable." },
    { title: "Movie of Your Choice", detail: "I won’t complain. Pinky swear." },
    { title: "Unplugged Day", detail: "Phones off. Us on." },
  ],
  photos: [
    "/photos/gaelle-1.jpg",
    "/photos/gaelle-2.jpg",
    "/photos/gaelle-3.jpg",
    "/photos/gaelle-4.jpg",
    "/photos/gaelle-5.jpg",
    "/photos/gaelle-7.jpg",
    "/photos/gaelle-9.jpg",
  ],
};

// =========================
// ====== UTILITIES =========
// =========================
function useCountdown(targetIso: string) {
  const [ms, setMs] = useState<number>(() =>
    Math.max(0, new Date(targetIso).getTime() - Date.now())
  );
  useEffect(() => {
    const id = setInterval(() => {
      setMs(Math.max(0, new Date(targetIso).getTime() - Date.now()));
    }, 1000);
    return () => clearInterval(id);
  }, [targetIso]);
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return { d, h, m, s: sec, done: ms === 0 };
}

// =========================
// ====== UI PRIMITIVES =====
// =========================
type ButtonVariant = "primary" | "secondary";
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}
function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "rounded-2xl px-6 py-3 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400/60";
  const styles =
    variant === "secondary"
      ? "bg-white/10 text-white hover:bg-white/20"
      : "bg-pink-500 text-white hover:bg-pink-600";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </button>
  );
}

interface CardProps {
  children: React.ReactNode;
  className?: string;
}
function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur ${className}`}>
      {children}
    </div>
  );
}
interface SimpleProps {
  children: React.ReactNode;
  className?: string;
}
function CardHeader({ children, className = "" }: SimpleProps) {
  return <div className={`mb-2 ${className}`}>{children}</div>;
}
function CardTitle({ children, className = "" }: SimpleProps) {
  return <h3 className={`font-bold text-lg text-white ${className}`}>{children}</h3>;
}
function CardContent({ children, className = "" }: SimpleProps) {
  return <div className={className}>{children}</div>;
}

// =========================
// ====== EFFECTS ===========
// =========================
function FloatingHearts() {
  const hearts = Array.from({ length: 24 });
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0, scale: 0.6 }}
          animate={{
            y: ["100vh", "-10vh"],
            opacity: [0, 0.9, 0],
            scale: [0.6, 1, 0.8],
          }}
          transition={{
            duration: 8 + (i % 5),
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut",
          }}
          className="absolute"
          style={{ left: `${(i * 37) % 100}%` }}
        >
          <Heart className="h-6 w-6 text-pink-400 drop-shadow" />
        </motion.div>
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,192,203,0.15),transparent_60%)]" />
    </div>
  );
}
function Starfield() {
  const stars = Array.from({ length: 80 });
  return (
    <div className="pointer-events-none fixed inset-0 -z-20">
      {stars.map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-0.5 w-0.5 rounded-full bg-white/60"
          style={{ left: `${(i * 123) % 100}%`, top: `${(i * 89) % 100}%` }}
          initial={{ opacity: 0.2 }}
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2 + (i % 6), repeat: Infinity, delay: (i % 10) * 0.3 }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-900/20 via-fuchsia-900/20 to-indigo-900/20" />
    </div>
  );
}

// 3D stacked, portrait-safe, infinite slider
function Stacked3DCarousel({
  images,
  intervalMs = 3000,
}: {
  images: string[];
  intervalMs?: number;
}) {
  const [idx, setIdx] = React.useState(0);
  const total = images.length;

  // autoplay
  React.useEffect(() => {
    if (!total) return;
    const id = setInterval(() => setIdx((i) => (i + 1) % total), intervalMs);
    return () => clearInterval(id);
  }, [intervalMs, total]);

  const prev = (i: number) => (i - 1 + total) % total;
  const next = (i: number) => (i + 1) % total;

  // quick nav
  const goPrev = () => setIdx((i) => prev(i));
  const goNext = () => setIdx((i) => next(i));

  // layout helpers
  const frameClass =
    "relative mx-auto w-full max-w-4xl aspect-[4/3] sm:aspect-[3/2] md:aspect-[16/9] lg:aspect-[3/2] overflow-visible";

  return (
    <div className="select-none">
      <div className={frameClass} style={{ perspective: "1400px" }}>
        {/* stack container */}
        <div className="relative h-full w-full">
          {/* Render only three: prev, active, next — like your sketch */}
          {[prev(idx), idx, next(idx)].map((i, order) => {
            const role = order === 0 ? "prev" : order === 1 ? "active" : "next";
            const src = images[i];

            // transforms to match the drawing
            const base =
              "absolute inset-0 rounded-3xl border border-white/10 bg-white/5 backdrop-blur overflow-hidden shadow-2xl";
            let transform = "";
            let zIndex = 0;
            let opacity = 1;

            if (role === "active") {
              transform = "translateZ(0px) rotateY(0deg) translateX(0px) scale(1)";
              zIndex = 30;
              opacity = 1;
            } else if (role === "prev") {
              transform = "translateZ(-140px) rotateY(18deg) translateX(-160px) scale(0.92)";
              zIndex = 20;
              opacity = 0.9;
            } else {
              transform = "translateZ(-140px) rotateY(-18deg) translateX(160px) scale(0.92)";
              zIndex = 10;
              opacity = 0.9;
            }

            return (
              <motion.div
                key={`${role}-${i}`}
                className={base}
                style={{
                  transformStyle: "preserve-3d",
                  transform,
                  zIndex,
                  opacity,
                }}
                transition={{ type: "tween", duration: 0.45, ease: "easeInOut" }}
                animate={{
                  // re-evaluate each render so the cards move to new roles
                  transform,
                  opacity,
                }}
              >
                {/* blurred cover to fill sides on portrait photos */}
                <img
                  src={src}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover blur-2xl opacity-40 scale-110"
                />

                {/* foreground: portrait-safe */}
                <div className="relative z-10 flex h-full w-full items-center justify-center p-3">
                  {/* Option A: contain inside the frame (no crop) */}
                  <img
                    src={src}
                    alt={`photo-${i}`}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* nav arrows (click zones) */}
        <button
          onClick={goPrev}
          aria-label="Previous"
          className="absolute left-0 top-0 h-full w-1/3 cursor-pointer"
          style={{ WebkitTapHighlightColor: "transparent" }}
        />
        <button
          onClick={goNext}
          aria-label="Next"
          className="absolute right-0 top-0 h-full w-1/3 cursor-pointer"
          style={{ WebkitTapHighlightColor: "transparent" }}
        />
      </div>

      {/* dots */}
      {total > 1 && (
        <div className="mt-3 flex justify-center gap-2">
          {images.map((_, i) => {
            const active = i === idx;
            return (
              <span
                key={i}
                className={`h-2 w-2 rounded-full ${active ? "bg-white" : "bg-white/40"}`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}



// =========================
// ====== MAIN PAGE =========
// =========================
export default function LovePage() {
  const { recipientName, senderName, birthday, coverLine } = CONFIG;
  const countdown = useCountdown(birthday);
  const [noteIdx, setNoteIdx] = useState<number>(0);
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [currentReason, setCurrentReason] = useState(0);
  const [currentTimeline, setCurrentTimeline] = useState(0);
  const [countdownOver, setCountdownOver] = useState(false);
  const [letterOpen, setLetterOpen] = useState(false);

  // STEP 3: Music state + ref
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [musicOn, setMusicOn] = React.useState(false);

  useEffect(() => {
    if (countdown.done) setUnlocked(true);
  }, [countdown.done]);
React.useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = true;
    a.volume = 0.05;
    a.play().catch(() => {
      // Autoplay blocked; user must click button
    });
  }, []);

  function downloadLetter() {
    const text = `Happy Birthday to the most amazing woman in my life! Today is all about you, and I want you to feel as special and loved as you make me feel every single day.  

From the moment you came into my life, everything has been brighter, fuller, and more beautiful. Your love, kindness, and warmth fill my heart in ways I never thought possible. You are my greatest blessing and backbone, and I thank God every day for bringing you into my world.  

On your birthday, I want you to know how deeply I love you. You are my happiness, my peace, and my greatest adventure. No matter what life brings, I promise to stand by you, cherish you, and love you with all that I am.  

Today, I hope you’re surrounded by joy, laughter, and everything that makes your heart happy. You deserve the absolute best not just today, but every day. Thank you for being you, for loving me, and for making my life so much easier and richer just by being in it.

I love you more than words can say. Happy Birthday, my love. Here’s to many more beautiful years together.
إلى ابد الآبدين آمين 
10/08/2025
Christian Nabil Afif Abdo Assaad Youssef Bassil`;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `love-letter-to-${CONFIG.recipientName.replace(/\s+/g, "-").toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
    async function toggleMusic() {
    const a = audioRef.current;
    if (!a) return;
    if (musicOn) {
      a.muted = true;
      setMusicOn(false);
    } else {
      a.muted = false;
      try {
        await a.play();
        setMusicOn(true);
      } catch {
        a.muted = true;
        setMusicOn(false);
      }
    }
  }


  return (
    <div className="min-h-screen w-full bg-black text-white selection:bg-pink-500 selection:text-white">
      <Starfield />
      <FloatingHearts />

      {/* HERO */}
      <section className="relative mx-auto flex min-h-[90vh] max-w-6xl flex-col items-center justify-center px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-4 bg-gradient-to-br from-pink-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl md:text-7xl"
        >
          Happy Birthday, {recipientName}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mx-auto max-w-2xl text-lg text-white/80"
        >
          {coverLine}
        </motion.p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            className="px-6 py-4 text-base"
            onClick={() => setNoteIdx((n) => (n + 1) % CONFIG.loveNotes.length)}
          >
            <span className="inline-flex items-center gap-2">
              <Sparkles className="h-5 w-5" /> Shuffle a Love Note
            </span>
          </Button>
          <Button variant="secondary" className="px-6 py-4 text-base" onClick={downloadLetter}>
            <span className="inline-flex items-center gap-2">
              <Download className="h-5 w-5" /> Download Love Letter
            </span>
          </Button>
          <Button variant="secondary" className="px-6 py-4 text-base" onClick={toggleMusic}>
            <span className="inline-flex items-center gap-2">
                <Music4 className="h-5 w-5" />
                {musicOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
                {musicOn ? "Mute" : "Play Music"}
            </span>
            </Button>
        </div>

        <AnimatePresence mode="wait">
          <motion.blockquote
            key={noteIdx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-8 max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
          >
            <div className="mb-2 flex items-center gap-2 text-pink-300">
              <Quote className="h-4 w-4" /> Love Note
            </div>
            <p className="text-lg leading-relaxed text-white/90">{CONFIG.loveNotes[noteIdx]}</p>
          </motion.blockquote>
        </AnimatePresence>

        {/* Countdown / Unlock */}
        <div className="mt-8">
          {!unlocked ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                  <Clock className="h-5 w-5" /> Birthday Surprise unlocks in
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid auto-cols-max grid-flow-col gap-3 text-center">
                  <TimePill label="days" value={countdown.d} />
                  <TimePill label="hours" value={countdown.h} />
                  <TimePill label="minutes" value={countdown.m} />
                  <TimePill label="seconds" value={countdown.s} />
                </div>
              </CardContent>
            </Card>
          ) : (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <UnlockedMessage recipientName={CONFIG.recipientName} senderName={CONFIG.senderName} />
            </motion.div>
          )}
        </div>
      </section>

      {/* REASONS */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <HeaderIcon title={`Why I love you, ${CONFIG.recipientName}`} icon={<Heart className="h-5 w-5" />} />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {CONFIG.reasons.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
            >
              <Card>
                <CardContent className="p-5 text-white/90">{r}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GALLERY (3D Stacked) */}
        <section className="mx-auto max-w-6xl px-6 py-16">
        <HeaderIcon title="Our little gallery" icon={<Camera className="h-5 w-5" />} />
        <div className="mt-6">
            <Stacked3DCarousel images={CONFIG.photos} intervalMs={3000} />
        </div>
        </section>


      {/* TIMELINE */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <HeaderIcon title="Our story (so far)" icon={<Calendar className="h-5 w-5" />} />
        <div className="mt-8 space-y-6">
          {CONFIG.timeline.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 ? 20 : -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <div className="mb-2 text-sm text-pink-300">{t.date}</div>
                <div className="text-white/90">{t.text}</div>
                <div className="absolute -inset-px rounded-3xl ring-1 ring-inset ring-pink-500/10" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center text-white/80 backdrop-blur">
          <p>
            Made with <span className="text-pink-400">❤</span> by {CONFIG.senderName}.
          </p>
        </div>
      </footer>
      <audio
        ref={audioRef}
        src="/music/first-time.mp3"
        loop
        preload="auto"
        playsInline
        className="hidden"
        />
    </div>
  );
}

function HeaderIcon({ title, icon }: { title: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-pink-300">
        {icon}
      </div>
      <h2 className="bg-gradient-to-r from-pink-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
        {title}
      </h2>
    </div>
  );
}

function TimePill({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex min-w-[80px] flex-col items-center justify-center rounded-2xl bg-white/5 p-4">
      <div className="text-3xl font-bold tabular-nums">{String(value).padStart(2, "0")}</div>
      <div className="text-xs uppercase tracking-wide text-white/60">{label}</div>
    </div>
  );
}

function UnlockedMessage({
  recipientName,
  senderName,
}: {
  recipientName: string;
  senderName: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-pink-500/20 via-fuchsia-500/20 to-indigo-500/20 p-6 text-center backdrop-blur">
      <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm text-pink-200">
        <Unlock className="h-4 w-4" /> Surprise Unlocked
      </div>
      <p className="mx-auto max-w-2xl text-lg text-white/90">
        {recipientName}, I’m so grateful for you. Not just for your birthday — for every day you
        make brighter just by being you. I choose you, loudly and quietly, today and always. —{" "}
        {senderName}
      </p>
    </div>
  );
}
