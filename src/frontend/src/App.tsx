import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  Crown,
  Heart,
  MapPin,
  Medal,
  MessageCircle,
  Phone,
  Quote,
  RefreshCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { SiTelegram } from "react-icons/si";

const TELEGRAM_PUNEETH = "https://t.me/7814664012";
const TELEGRAM_GROUP = "https://t.me/RedXLab";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function App() {
  const [navScrolled, setNavScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setNavScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans overflow-x-hidden">
      {/* ── Navbar ─────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          navScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a
            href="#hero"
            data-ocid="nav.link"
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-sm bg-primary flex items-center justify-center text-primary-foreground font-display font-black text-sm">
              RX
            </div>
            <span className="font-display font-bold text-xl text-glow-red text-primary tracking-wide">
              RedX Panel
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#proof" className="hover:text-primary transition-colors">
              Proofs
            </a>
            <a href="#trust" className="hover:text-primary transition-colors">
              Why Us
            </a>
            <a
              href="#how-it-works"
              className="hover:text-primary transition-colors"
            >
              How It Works
            </a>
            <a href="#founder" className="hover:text-primary transition-colors">
              Our Story
            </a>
            <a href="#pricing" className="hover:text-primary transition-colors">
              Pricing
            </a>
            <a href="#faq" className="hover:text-primary transition-colors">
              FAQ
            </a>
            <a
              href={TELEGRAM_PUNEETH}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-primary text-primary-foreground px-4 py-1.5 rounded-md text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              <SiTelegram className="w-4 h-4" />
              Buy Now
            </a>
          </nav>
          <a
            href={TELEGRAM_PUNEETH}
            target="_blank"
            rel="noopener noreferrer"
            className="md:hidden flex items-center gap-1.5 bg-primary text-primary-foreground px-3 py-1.5 rounded-md text-sm font-semibold"
          >
            <SiTelegram className="w-4 h-4" />
            Buy
          </a>
        </div>
      </header>

      {/* ── Hero Section ───────────────────────────────────── */}
      <section
        id="hero"
        data-ocid="hero.section"
        className="relative min-h-[96vh] flex items-end overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="/assets/uploads/ff-1-4.jpg"
            alt="RedX Gaming Performance Panel"
            className="w-full h-full object-cover object-center scale-105"
            style={{ filter: "saturate(1.15) brightness(0.85)" }}
          />
          <div className="absolute inset-0 hero-overlay" />
          {/* Red vignette — stronger bottom bloom */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 90% 50% at 50% 100%, oklch(0.55 0.22 25 / 0.28) 0%, transparent 65%)",
            }}
          />
          {/* Left-edge atmospheric glow */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 40% 60% at 0% 60%, oklch(0.55 0.22 25 / 0.12) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 pb-24 pt-36">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-3xl"
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="flex items-center gap-3 mb-5"
            >
              {/* Fix 1 – red slash motif accent before badge */}
              <span
                className="inline-block w-1 h-6 rounded-full"
                style={{
                  background: "oklch(0.65 0.25 25)",
                  boxShadow: "0 0 10px oklch(0.65 0.25 25 / 0.8)",
                }}
              />
              <Badge className="bg-primary/25 text-primary border border-primary/50 text-xs font-bold tracking-widest uppercase">
                Free Fire Performance Panel
              </Badge>
            </motion.div>
            {/* Fix 1 – tighter 2-line headline, larger, stronger glow */}
            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-display font-black leading-[0.9] mb-6"
              style={{ fontSize: "clamp(3.2rem, 8vw, 6rem)" }}
            >
              <span
                className="text-foreground"
                style={{ textShadow: "0 2px 32px oklch(0 0 0 / 0.8)" }}
              >
                RedX
              </span>{" "}
              <span
                className="text-primary"
                style={{
                  textShadow:
                    "0 0 28px oklch(0.55 0.22 25 / 1), 0 0 56px oklch(0.55 0.22 25 / 0.6), 0 0 100px oklch(0.55 0.22 25 / 0.25)",
                }}
              >
                Gaming
              </span>
              <br />
              <span
                className="text-foreground/95"
                style={{ textShadow: "0 2px 32px oklch(0 0 0 / 0.8)" }}
              >
                Performance Panel
              </span>
            </motion.h1>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-lg sm:text-xl mb-8 max-w-xl"
              style={{
                color: "oklch(0.88 0.01 60)",
                textShadow: "0 1px 12px oklch(0 0 0 / 0.7)",
              }}
            >
              Dominate Every Match. Trusted by{" "}
              <span
                className="text-primary font-bold"
                style={{ textShadow: "0 0 12px oklch(0.55 0.22 25 / 0.6)" }}
              >
                182+ Real Players.
              </span>
            </motion.p>
            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-wrap gap-3"
            >
              {/* Fix 1 – pulsing CTA button */}
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground font-bold text-base px-8 border-glow-red hover:opacity-90 transition-opacity"
              >
                <a
                  href={TELEGRAM_PUNEETH}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SiTelegram className="w-5 h-5 mr-2" />
                  Get Your Panel
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-primary/40 text-foreground font-semibold text-base px-8 hover:bg-primary/10 backdrop-blur-sm bg-black/20 transition-colors"
              >
                <a href="#pricing">View Plans</a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Testing Completed Announcement ─────────────────── */}
      <section className="circuit-bg py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="card-bg border border-primary/30 rounded-xl p-6 sm:p-10 border-glow-red"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/40 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-2">
                    RedX Panel –{" "}
                    <span className="text-primary">Testing Completed</span>
                  </h2>
                  <p className="text-muted-foreground text-base">
                    Our panel testing phase is finally completed successfully.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4 mb-6">
                {[
                  { text: "Tested with 182 real users" },
                  { text: "Stable performance results" },
                  { text: "Positive feedback received" },
                ].map((item) => (
                  <motion.div
                    key={item.text}
                    variants={fadeUp}
                    custom={1}
                    className="flex items-center gap-3 bg-success/10 border border-success/25 rounded-lg p-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground/90">
                      {item.text}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                We have attached real user chat proofs and screenshots showing
                how the panel is performing on different devices.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Proof / Screenshots Gallery ────────────────────── */}
      <section
        id="proof"
        data-ocid="proof.section"
        className="py-16 sm:py-20 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="text-center mb-12"
            >
              <Badge className="mb-3 bg-primary/20 text-primary border border-primary/40 text-xs tracking-widest uppercase">
                Verified Results
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground mb-3">
                Real User Proofs &{" "}
                <span className="text-primary">Screenshots</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                See how RedX Panel performs on real devices with real players.
                No fake claims — only proven results.
              </p>
            </motion.div>

            {/* Fix 3 – 2-col grid, video aspect, cinematic captions */}
            <div className="grid sm:grid-cols-2 gap-4 lg:gap-5">
              {[
                {
                  src: "/assets/uploads/ff-2-3.jpg",
                  caption: "Community Chat Proofs",
                  sub: "Real user feedback & purchases",
                  aspect: "aspect-[4/3]",
                },
                {
                  src: "/assets/uploads/ff-3-1.jpg",
                  caption: "Antiban Protection",
                  sub: "Panel tested & safe from bans",
                  aspect: "aspect-[4/3]",
                },
                {
                  src: "/assets/uploads/ff-4-2.jpg",
                  caption: "Big Head Mode",
                  sub: "Enhanced gameplay features",
                  aspect: "aspect-[4/3]",
                },
                {
                  src: "/assets/uploads/ff-1-4.jpg",
                  caption: "RedX Performance Banner",
                  sub: "Official RedX branding",
                  aspect: "aspect-[4/3]",
                },
              ].map((img) => (
                <motion.div
                  key={img.src}
                  variants={fadeUp}
                  custom={1}
                  className="group relative overflow-hidden rounded-2xl border border-border hover:border-primary/60 transition-all duration-400"
                  style={{
                    boxShadow: "0 4px 32px oklch(0 0 0 / 0.5)",
                  }}
                >
                  <div className={`${img.aspect} overflow-hidden bg-card`}>
                    <img
                      src={img.src}
                      alt={img.caption}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {/* Fix 3 – cinematic lower-third caption overlay */}
                    <div className="proof-caption-overlay absolute inset-0 flex flex-col justify-end p-4">
                      <p className="text-sm font-bold text-white tracking-wide leading-tight">
                        {img.caption}
                      </p>
                      <p
                        className="text-xs mt-1"
                        style={{ color: "oklch(0.65 0.02 60)" }}
                      >
                        {img.sub}
                      </p>
                    </div>
                  </div>
                  {/* Static caption below for non-hover / mobile */}
                  <div className="px-4 py-3 card-bg">
                    <p className="text-sm font-semibold text-foreground">
                      {img.caption}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {img.sub}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Trust Badges Bar ───────────────────────────────── */}
      <section
        id="trust"
        data-ocid="trust.section"
        className="py-12 border-y border-border"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.08 0 0) 0%, oklch(0.12 0.01 25) 50%, oklch(0.08 0 0) 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6"
          >
            {[
              {
                icon: <RefreshCcw className="w-7 h-7" />,
                title: "95% Refund Policy",
                desc: "Full refund if panel doesn't work for you",
                color: "text-success",
                iconBg: "oklch(0.65 0.18 145 / 0.15)",
                iconBorder: "oklch(0.65 0.18 145 / 0.35)",
              },
              {
                icon: <ShieldCheck className="w-7 h-7" />,
                title: "Antiban Protected",
                desc: "Safe & stable — tested by our security team",
                color: "text-primary",
                iconBg: "oklch(0.55 0.22 25 / 0.15)",
                iconBorder: "oklch(0.55 0.22 25 / 0.4)",
              },
              {
                icon: <Users className="w-7 h-7" />,
                title: "182+ Real Users Tested",
                desc: "Proven performance across all devices",
                color: "text-gold",
                iconBg: "oklch(0.78 0.19 85 / 0.12)",
                iconBorder: "oklch(0.78 0.19 85 / 0.35)",
              },
            ].map((badge) => (
              <motion.div
                key={badge.title}
                variants={fadeUp}
                custom={1}
                className="flex flex-col items-center text-center"
              >
                {/* Fix 3 – split-line icon treatment */}
                <div className="trust-badge-line">
                  <div
                    className={`mx-4 w-16 h-16 rounded-2xl flex items-center justify-center ${badge.color} flex-shrink-0`}
                    style={{
                      background: badge.iconBg,
                      border: `1px solid ${badge.iconBorder}`,
                      boxShadow: `0 0 24px ${badge.iconBg}`,
                    }}
                  >
                    {badge.icon}
                  </div>
                </div>
                <p
                  className={`font-display font-bold text-base ${badge.color}`}
                >
                  {badge.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1 max-w-[160px]">
                  {badge.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────────── */}
      <section
        id="how-it-works"
        data-ocid="howitworks.section"
        className="py-20 sm:py-24 bg-background"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="text-center mb-14"
            >
              <Badge className="mb-3 bg-primary/20 text-primary border border-primary/40 text-xs tracking-widest uppercase">
                Simple Process
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground">
                How It <span className="text-primary">Works</span>
              </h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
                Get your RedX Panel up and running in three simple steps.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting line desktop */}
              <div
                className="hidden md:block absolute top-10 left-[16.66%] right-[16.66%] h-px pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, oklch(0.55 0.22 25 / 0.5) 20%, oklch(0.55 0.22 25 / 0.5) 80%, transparent 100%)",
                }}
              />

              {[
                {
                  step: "01",
                  title: "Choose Your Plan",
                  desc: "Pick the plan that fits your device and playstyle — Starter, Pro, or Elite.",
                  icon: <Trophy className="w-6 h-6" />,
                },
                {
                  step: "02",
                  title: "Pay on Telegram",
                  desc: "Contact Puneeth Singlla on Telegram and complete your secure payment.",
                  icon: <SiTelegram className="w-6 h-6" />,
                },
                {
                  step: "03",
                  title: "Instant Access",
                  desc: "Receive your panel files, sensitivity presets & video tutorials immediately.",
                  icon: <Zap className="w-6 h-6" />,
                },
              ].map((item, idx) => (
                <motion.div
                  key={item.step}
                  variants={fadeUp}
                  custom={idx + 1}
                  className="flex flex-col items-center text-center relative"
                >
                  {/* Step circle */}
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mb-5 relative z-10"
                    style={{
                      background:
                        "radial-gradient(circle, oklch(0.55 0.22 25 / 0.25) 0%, oklch(0.55 0.22 25 / 0.08) 100%)",
                      border: "2px solid oklch(0.55 0.22 25 / 0.6)",
                      boxShadow: "0 0 28px oklch(0.55 0.22 25 / 0.3)",
                    }}
                  >
                    <span className="text-primary">{item.icon}</span>
                  </div>
                  {/* Step number */}
                  <span className="absolute top-0 right-[calc(50%-2.5rem)] translate-x-full -translate-y-1 text-xs font-black text-primary/60 tracking-widest">
                    {item.step}
                  </span>
                  <h3 className="font-display font-bold text-lg text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[220px]">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Community Stats Bar ─────────────────────────────── */}
      <section
        data-ocid="community.section"
        className="py-12 border-y border-border overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.08 0 0) 0%, oklch(0.13 0.03 25) 50%, oklch(0.08 0 0) 100%)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={staggerContainer}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6"
          >
            {[
              { value: "500+", label: "Active Members", color: "text-primary" },
              { value: "182+", label: "Panels Delivered", color: "text-gold" },
              { value: "99%", label: "Success Rate", color: "text-success" },
              { value: "24/7", label: "Support", color: "text-primary" },
            ].map((stat, idx) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={idx}
                className="flex flex-col items-center text-center"
              >
                <p
                  className={`font-display font-black text-3xl sm:text-4xl ${stat.color}`}
                  style={{
                    textShadow:
                      stat.color === "text-primary"
                        ? "0 0 20px oklch(0.55 0.22 25 / 0.6)"
                        : stat.color === "text-gold"
                          ? "0 0 20px oklch(0.78 0.19 85 / 0.5)"
                          : "0 0 20px oklch(0.65 0.18 145 / 0.5)",
                  }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Founder's Story ────────────────────────────────── */}
      <section
        id="founder"
        data-ocid="founder.section"
        className="py-20 sm:py-28 bg-background relative overflow-hidden"
      >
        {/* Atmospheric background glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 20% 50%, oklch(0.55 0.22 25 / 0.07) 0%, transparent 65%), radial-gradient(ellipse 50% 50% at 80% 50%, oklch(0.78 0.19 85 / 0.05) 0%, transparent 65%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="text-center mb-14"
            >
              <Badge className="mb-3 bg-primary/20 text-primary border border-primary/40 text-xs tracking-widest uppercase">
                The Story Behind RedX
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground">
                Built from <span className="text-primary">Passion & Pain</span>
              </h2>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              {/* Left – quote card */}
              <motion.div variants={fadeUp} custom={1} className="relative">
                {/* Big quote mark */}
                <div
                  className="absolute -top-6 -left-4 font-display font-black text-8xl leading-none select-none pointer-events-none"
                  style={{ color: "oklch(0.55 0.22 25 / 0.18)" }}
                >
                  "
                </div>
                <div
                  className="card-bg border border-primary/25 rounded-2xl p-8 sm:p-10 relative"
                  style={{
                    boxShadow:
                      "0 0 0 1px oklch(0.55 0.22 25 / 0.2), 0 16px 60px oklch(0 0 0 / 0.5)",
                  }}
                >
                  <Quote className="w-7 h-7 text-primary/50 mb-5" />
                  <blockquote className="text-foreground/90 text-base sm:text-lg leading-relaxed font-medium mb-6 italic">
                    "I was just a 19-year-old kid from Punjab with zero budget
                    and one dream — to help every Free Fire player, even on the
                    cheapest phone, perform like a pro. I spent months losing
                    matches because I couldn't afford guides or tools. So I
                    built one myself. RedX is that dream — made real."
                  </blockquote>
                  <div className="flex items-center gap-4 border-t border-border pt-5">
                    {/* Avatar initial */}
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 font-display font-black text-xl text-primary-foreground"
                      style={{
                        background:
                          "radial-gradient(circle, oklch(0.60 0.24 25) 0%, oklch(0.40 0.20 25) 100%)",
                        boxShadow: "0 0 20px oklch(0.55 0.22 25 / 0.5)",
                      }}
                    >
                      PS
                    </div>
                    <div>
                      <p className="font-display font-bold text-foreground text-base">
                        Puneeth Singal
                      </p>
                      <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="w-3.5 h-3.5 text-primary/70" />
                          Punjab, India
                        </span>
                        <span className="flex items-center gap-1 text-xs text-primary font-semibold">
                          <Sparkles className="w-3.5 h-3.5" />
                          Age 19
                        </span>
                        <span className="text-xs text-muted-foreground">
                          Founder & Creator, RedX Panel
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right – journey timeline */}
              <motion.div
                variants={fadeUp}
                custom={2}
                className="flex flex-col gap-6"
              >
                {[
                  {
                    icon: <Heart className="w-5 h-5" />,
                    color: "oklch(0.55 0.22 25)",
                    title: "The Struggle",
                    body: "Growing up in Punjab, Puneeth played Free Fire on a low-end phone. Lag, missed shots, and losing to players with better setups felt unfair. He knew the problem wasn't skill — it was access.",
                  },
                  {
                    icon: <Zap className="w-5 h-5" />,
                    color: "oklch(0.78 0.19 85)",
                    title: "The Grind",
                    body: "At 19, with no formal training, he spent countless late nights in Punjab researching sensitivity settings, GFX tweaks, and device optimizations. He tested everything himself — so you don't have to.",
                  },
                  {
                    icon: <Users className="w-5 h-5" />,
                    color: "oklch(0.65 0.18 145)",
                    title: "The Community",
                    body: "He shared his findings with friends. Then strangers. 182 real users later — all with positive results — RedX Panel was officially born. Not a business first; a community first.",
                  },
                  {
                    icon: <Trophy className="w-5 h-5" />,
                    color: "oklch(0.55 0.22 25)",
                    title: "The Mission",
                    body: "Puneeth's goal is simple: every player in India deserves a fair shot at winning, regardless of their device or budget. RedX is built on that belief — affordable, proven, and real.",
                  },
                ].map((item, idx) => (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    custom={idx + 3}
                    className="flex gap-4"
                  >
                    {/* Icon dot with connecting line */}
                    <div className="flex flex-col items-center">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{
                          background: `${item.color}22`,
                          border: `1.5px solid ${item.color}55`,
                          boxShadow: `0 0 16px ${item.color}30`,
                          color: item.color,
                        }}
                      >
                        {item.icon}
                      </div>
                      {idx < 3 && (
                        <div
                          className="w-px flex-1 mt-2"
                          style={{
                            background: `linear-gradient(to bottom, ${item.color}40, transparent)`,
                            minHeight: "24px",
                          }}
                        />
                      )}
                    </div>
                    <div className="pb-2">
                      <h3
                        className="font-display font-bold text-base mb-1"
                        style={{ color: item.color }}
                      >
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Bottom CTA strip */}
            <motion.div
              variants={fadeUp}
              custom={8}
              className="mt-14 text-center"
            >
              <div
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-primary border border-primary/30"
                style={{ background: "oklch(0.55 0.22 25 / 0.08)" }}
              >
                <Sparkles className="w-4 h-4" />
                From one passionate gamer in Punjab — to 500+ players across
                India
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Pricing Section ────────────────────────────────── */}
      <section id="pricing" className="py-20 sm:py-24 circuit-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="text-center mb-14"
            >
              <Badge className="mb-3 bg-primary/20 text-primary border border-primary/40 text-xs tracking-widest uppercase">
                Pricing Plans
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground">
                Choose Your <span className="text-primary">Plan</span>
              </h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
                All plans include direct Telegram support and instant delivery
                after payment.
              </p>
            </motion.div>

            {/* Fix 2 – items-end so popular card "lifts" off baseline */}
            <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-end">
              {/* Bronze */}
              <motion.div
                variants={fadeUp}
                custom={1}
                data-ocid="pricing.card.1"
                className="card-bg scanlines card-tier-bronze border border-bronze/40 rounded-2xl p-6 sm:p-8 flex flex-col relative overflow-hidden"
                style={{
                  boxShadow:
                    "0 0 0 1px oklch(0.65 0.14 55 / 0.35), 0 8px 40px oklch(0 0 0 / 0.5)",
                }}
              >
                {/* Fix 2 – stronger corner orb */}
                <div
                  className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.65 0.14 55 / 0.22) 0%, transparent 65%)",
                    transform: "translate(30%, -30%)",
                  }}
                />
                <div className="flex items-center gap-3 mb-6">
                  <Medal className="w-7 h-7 text-bronze" />
                  <div>
                    <p className="text-xs text-bronze font-bold uppercase tracking-widest">
                      Bronze
                    </p>
                    <h3 className="font-display font-black text-xl text-foreground">
                      RedX Starter
                    </h3>
                  </div>
                </div>
                <div className="mb-6">
                  <span className="font-display font-black text-4xl text-foreground">
                    ₹199
                  </span>
                  <span className="text-muted-foreground text-sm ml-2">
                    / 1 month
                  </span>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {[
                    "Sensitivity preset guide (manual apply)",
                    "1 month access",
                    "Basic GFX recommendation (device wise)",
                    "Pro layout images",
                    "Video tutorial access",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-bronze mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  data-ocid="pricing.primary_button.1"
                  className="w-full bg-bronze/20 hover:bg-bronze/30 text-foreground border border-bronze/50 font-bold transition-all"
                >
                  <a
                    href={TELEGRAM_PUNEETH}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiTelegram className="w-4 h-4 mr-2" />
                    Buy Starter
                  </a>
                </Button>
              </motion.div>

              {/* Silver – Popular */}
              <motion.div
                variants={fadeUp}
                custom={2}
                data-ocid="pricing.card.2"
                className="pricing-popular scanlines card-tier-silver rounded-2xl p-6 sm:p-8 flex flex-col relative overflow-hidden z-10"
              >
                {/* Fix 2 – popular badge floats above card top edge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap">
                  <span
                    className="inline-flex items-center gap-1 bg-primary text-primary-foreground font-bold px-4 py-1 text-xs tracking-widest uppercase rounded-full"
                    style={{ boxShadow: "0 0 16px oklch(0.55 0.22 25 / 0.7)" }}
                  >
                    ⭐ Most Popular
                  </span>
                </div>
                {/* Fix 2 – larger, brighter corner orb */}
                <div
                  className="absolute top-0 right-0 w-56 h-56 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.55 0.22 25 / 0.25) 0%, transparent 65%)",
                    transform: "translate(35%, -35%)",
                  }}
                />
                <div className="flex items-center gap-3 mb-6 mt-4">
                  <Trophy className="w-7 h-7 text-silver" />
                  <div>
                    <p className="text-xs text-primary font-bold uppercase tracking-widest">
                      Silver
                    </p>
                    <h3 className="font-display font-black text-xl text-foreground">
                      RedX Pro
                    </h3>
                  </div>
                </div>
                <div className="mb-6">
                  <span className="font-display font-black text-4xl text-primary text-glow-red">
                    ₹799
                  </span>
                  <span className="text-muted-foreground text-sm ml-2">
                    / 1 month
                  </span>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {[
                    "Everything in Starter",
                    "Advanced device-based preset generator",
                    "Custom sensitivity calculator",
                    "Premium layout pack",
                    "Priority updates",
                    "Private Telegram/Community access",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/90">{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  data-ocid="pricing.primary_button.2"
                  className="w-full bg-primary text-primary-foreground font-bold border-glow-red hover:opacity-90 transition-opacity"
                >
                  <a
                    href={TELEGRAM_PUNEETH}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiTelegram className="w-4 h-4 mr-2" />
                    Buy Pro
                  </a>
                </Button>
              </motion.div>

              {/* Gold – Elite */}
              <motion.div
                variants={fadeUp}
                custom={3}
                data-ocid="pricing.card.3"
                className="card-bg scanlines card-tier-gold border border-gold/40 rounded-2xl p-6 sm:p-8 flex flex-col relative overflow-hidden"
                style={{
                  boxShadow:
                    "0 0 0 1px oklch(0.78 0.19 85 / 0.4), 0 8px 40px oklch(0 0 0 / 0.5)",
                }}
              >
                {/* Fix 2 – stronger gold corner orb */}
                <div
                  className="absolute top-0 right-0 w-52 h-52 rounded-full pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, oklch(0.78 0.19 85 / 0.2) 0%, transparent 65%)",
                    transform: "translate(30%, -30%)",
                  }}
                />
                <div className="flex items-center gap-3 mb-6">
                  <Crown className="w-7 h-7 text-gold" />
                  <div>
                    <p className="text-xs text-gold font-bold uppercase tracking-widest text-glow-gold">
                      Gold – Elite
                    </p>
                    <h3 className="font-display font-black text-xl text-foreground">
                      RedX Elite Panel
                    </h3>
                  </div>
                </div>
                <div className="mb-6">
                  <span className="font-display font-black text-4xl text-gold text-glow-gold">
                    ₹1799
                  </span>
                  <span className="text-muted-foreground text-sm ml-2">
                    / 6 months
                  </span>
                </div>
                <ul className="space-y-3 flex-1 mb-8">
                  {[
                    "Everything in Pro",
                    'Exclusive "Elite Performance UI Panel" (simulation dashboard)',
                    "Premium theme unlock",
                    "Advanced performance guides",
                    "6 Month access",
                    "Early feature access",
                    "FreeFire UID Safety Badge",
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                      <span className="text-foreground/80">{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  data-ocid="pricing.primary_button.3"
                  className="w-full bg-gold/20 hover:bg-gold/30 text-gold border border-gold/50 font-bold transition-all border-glow-gold"
                >
                  <a
                    href={TELEGRAM_PUNEETH}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiTelegram className="w-4 h-4 mr-2" />
                    Buy Elite
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FAQ Section ────────────────────────────────────── */}
      <section
        id="faq"
        className="py-20 sm:py-24 bg-background relative overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.55 0.22 25 / 0.05) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeUp}
              custom={0}
              className="text-center mb-12"
            >
              <Badge className="mb-3 bg-primary/20 text-primary border border-primary/40 text-xs tracking-widest uppercase">
                Questions & Answers
              </Badge>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-foreground">
                Frequently Asked <span className="text-primary">Questions</span>
              </h2>
              <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
                Everything you need to know before purchasing RedX Panel.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} custom={1} data-ocid="faq.panel">
              <Accordion type="single" collapsible className="space-y-3">
                {[
                  {
                    q: "Is it safe to use?",
                    a: "Yes. RedX Panel is antiban protected and has been tested with 182 real users. No bans have been reported. Our security team continuously monitors and updates the panel for safety.",
                  },
                  {
                    q: "How do I receive the panel?",
                    a: "After completing payment on Telegram, you'll receive all panel files, guides, sensitivity presets, and video tutorials within minutes directly via Telegram.",
                  },
                  {
                    q: "What is the refund policy?",
                    a: "We offer a 95% refund if the panel doesn't work on your device. Simply contact Puneeth Singlla on Telegram with your issue and we'll process your refund quickly.",
                  },
                  {
                    q: "What devices are supported?",
                    a: "RedX Panel works on all Android and iOS devices running Free Fire. Whether you're on a budget phone or a flagship device, our presets are optimized for every setup.",
                  },
                  {
                    q: "What is the FreeFire UID Safety Badge?",
                    a: "Elite plan users receive a special FreeFire UID Safety Badge that marks their account as verified in the RedX community. It signals your account as a trusted, premium RedX user.",
                  },
                ].map((item, idx) => (
                  <AccordionItem
                    key={item.q}
                    value={`item-${idx + 1}`}
                    className="card-bg border border-border rounded-xl px-5 overflow-hidden data-[state=open]:border-primary/40"
                    style={{
                      transition: "border-color 0.25s ease",
                    }}
                  >
                    <AccordionTrigger className="font-semibold text-foreground hover:text-primary text-left hover:no-underline py-5 [&[data-state=open]]:text-primary">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact / Buy Section ──────────────────────────── */}
      <section
        id="contact"
        className="py-20 sm:py-24 bg-background relative overflow-hidden"
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, oklch(0.55 0.22 25 / 0.06) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} custom={0}>
              <Badge className="mb-4 bg-primary/20 text-primary border border-primary/40 text-xs tracking-widest uppercase">
                Get Started Today
              </Badge>
            </motion.div>
            <motion.h2
              variants={fadeUp}
              custom={1}
              className="font-display font-black text-3xl sm:text-5xl text-foreground mb-4"
            >
              Get Your{" "}
              <span className="text-primary text-glow-red">Panel Now</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-muted-foreground text-base sm:text-lg mb-10"
            >
              Contact us on Telegram to purchase. Fast delivery after payment.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
            >
              <Button
                asChild
                data-ocid="contact.primary_button"
                size="lg"
                className="bg-primary text-primary-foreground font-bold text-base px-8 border-glow-red hover:opacity-90 transition-opacity"
              >
                <a
                  href={TELEGRAM_PUNEETH}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Message Puneeth Singlla
                </a>
              </Button>
              <Button
                asChild
                data-ocid="contact.secondary_button"
                size="lg"
                variant="outline"
                className="border-border text-foreground font-semibold text-base px-8 hover:bg-accent hover:border-primary/40 transition-all"
              >
                <a
                  href={TELEGRAM_GROUP}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Join RedX Community
                </a>
              </Button>
              <Button
                asChild
                data-ocid="contact.button"
                size="lg"
                variant="outline"
                className="border-success/40 text-success font-semibold text-base px-8 hover:bg-success/10 hover:border-success/60 transition-all"
              >
                <a href="tel:+917814664012">
                  <Phone className="w-5 h-5 mr-2" />
                  Call / WhatsApp
                </a>
              </Button>
            </motion.div>

            <motion.p
              variants={fadeUp}
              custom={4}
              className="mt-4 text-muted-foreground text-sm"
            >
              📞{" "}
              <a
                href="tel:+917814664012"
                className="hover:text-primary transition-colors font-medium"
              >
                +91 7814664012
              </a>{" "}
              &nbsp;|&nbsp;{" "}
              <a
                href={TELEGRAM_PUNEETH}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors font-medium"
              >
                t.me/7814664012
              </a>{" "}
              &nbsp;|&nbsp;{" "}
              <a
                href={TELEGRAM_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors font-medium"
              >
                t.me/RedXLab
              </a>
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={6}
              className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto"
            >
              {[
                { value: "182+", label: "Users Tested" },
                { value: "95%", label: "Refund Policy" },
                { value: "3", label: "Panel Plans" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="card-bg border border-border rounded-xl p-3 text-center"
                >
                  <p className="font-display font-black text-2xl text-primary text-glow-red">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="border-t border-border py-8 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-sm bg-primary flex items-center justify-center text-primary-foreground font-display font-black text-xs">
                RX
              </div>
              <span className="font-display font-bold text-foreground">
                RedX Panel
              </span>
              <span className="text-muted-foreground text-sm hidden sm:inline">
                | Free Fire Performance Panel
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
              <a
                href={TELEGRAM_GROUP}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <SiTelegram className="w-4 h-4" />
                t.me/RedXLab
              </a>
              <a
                href={TELEGRAM_PUNEETH}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 hover:text-primary transition-colors"
              >
                <SiTelegram className="w-4 h-4" />
                Puneeth Singlla
              </a>
              <a
                href="tel:+917814664012"
                className="flex items-center gap-1.5 hover:text-success transition-colors"
              >
                <Phone className="w-4 h-4" />
                +91 7814664012
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-border text-center text-xs text-muted-foreground">
            <p>
              © {new Date().getFullYear()} RedX Panel. Built with{" "}
              <span className="text-primary">♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.hostname : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors underline underline-offset-2"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence />
    </div>
  );
}
