import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Gift,
  Sparkles,
  Copy,
  Check,
  Printer,
  Heart,
  Calendar,
  User,
  Send,
  Wand2,
  PartyPopper,
  Flame,
  Snowflake,
  Palette,
  RefreshCw,
} from 'lucide-react';

// --- Occasion Themes & Configuration ---
const OCCASIONS = {
  birthday: {
    id: 'birthday',
    label: 'Birthday',
    emoji: '🎂',
    badge: 'Birthday Celebration',
    icon: Gift,
    bgGradient: 'from-fuchsia-100 via-pink-50 to-amber-100',
    accentGradient: 'from-pink-500 via-rose-500 to-amber-500',
    cardGradient: 'from-rose-500 via-fuchsia-600 to-indigo-600',
    textAccent: 'text-fuchsia-600',
    ringAccent: 'focus:ring-fuchsia-400',
    buttonBg: 'bg-fuchsia-600 hover:bg-fuchsia-700',
    pillActive: 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-200',
    floatingEmojis: ['🎈', '🎉', '🎂', '✨', '🎁', '🎊', '🥳', '⭐'],
    defaultHeadline: 'Happy Birthday!',
    defaultMessage:
      'Wishing you a day filled with laughter, unforgettable memories, and all the happiness your heart can hold. May the year ahead bring you endless joy and success!',
    presets: [
      'Wishing you a day filled with laughter, unforgettable memories, and all the happiness your heart can hold. May the year ahead bring you endless joy!',
      'Another trip around the sun and you just keep shining brighter! Cheers to health, wealth, and amazing new adventures this year.',
      'May your cake be sweet, your celebrations be grand, and your upcoming year be the absolute best one yet. Happy Birthday!',
    ],
    particles: ['🎉', '🎊', '🎈', '✨', '💖', '⭐', '🎂'],
    cardMotif: 'Balloons & Confetti',
  },
  holiday: {
    id: 'holiday',
    label: 'Holiday',
    emoji: '🎄',
    badge: "Season's Greetings",
    icon: Snowflake,
    bgGradient: 'from-emerald-100 via-sky-50 to-rose-100',
    accentGradient: 'from-emerald-600 via-teal-600 to-rose-600',
    cardGradient: 'from-emerald-800 via-teal-700 to-cyan-900',
    textAccent: 'text-emerald-700',
    ringAccent: 'focus:ring-emerald-400',
    buttonBg: 'bg-emerald-700 hover:bg-emerald-800',
    pillActive: 'bg-emerald-700 text-white shadow-lg shadow-emerald-200',
    floatingEmojis: ['❄️', '🎄', '⭐', '✨', '🔔', '🎁', '⛄', '🕯️'],
    defaultHeadline: 'Happy Holidays!',
    defaultMessage:
      "Sending warm wishes to you and your loved ones this festive season. May your home be filled with peace, cozy moments, and sparkling cheer into the New Year!",
    presets: [
      'Sending warm wishes to you and your loved ones this festive season. May your home be filled with peace, cozy moments, and sparkling cheer!',
      'May the magic of the holidays brighten every corner of your life and bring you closer to everyone you cherish most.',
      'Wishing you snow-kissed mornings, joyful gatherings, and a dazzling start to the New Year. Happy Holidays!',
    ],
    particles: ['❄️', '⭐', '🎄', '✨', '🔔', '🎁'],
    cardMotif: 'Snowflakes & Lights',
  },
  diwali: {
    id: 'diwali',
    label: 'Diwali',
    emoji: '🪔',
    badge: 'Festival of Lights',
    icon: Flame,
    bgGradient: 'from-amber-100 via-orange-50 to-purple-100',
    accentGradient: 'from-amber-500 via-orange-500 to-purple-700',
    cardGradient: 'from-purple-950 via-indigo-900 to-amber-700',
    textAccent: 'text-amber-600',
    ringAccent: 'focus:ring-amber-400',
    buttonBg: 'bg-amber-600 hover:bg-amber-700',
    pillActive: 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg shadow-orange-200',
    floatingEmojis: ['🪔', '✨', '🎆', '🎇', '🪷', '🌟', '💛', '🕯️'],
    defaultHeadline: 'Shubh Deepavali!',
    defaultMessage:
      'May the divine glow of diyas illuminate your life with prosperity, good health, and boundless happiness. Wishing you and your family a very bright and joyous Diwali!',
    presets: [
      'May the divine glow of diyas illuminate your life with prosperity, good health, and boundless happiness. Wishing you a bright and joyous Diwali!',
      'May this Festival of Lights dispel every shadow and fill your home with warmth, sweets, laughter, and endless blessings. Happy Diwali!',
      'Wishing you sparkling celebrations, abundant wealth, and moments that shine brighter than fireworks. Shubh Deepavali!',
    ],
    particles: ['🪔', '✨', '🎆', '🎇', '🌟', '🪷', '💛'],
    cardMotif: 'Glowing Diyas & Sparkles',
  },
  holi: {
    id: 'holi',
    label: 'Holi',
    emoji: '🎨',
    badge: 'Festival of Colors',
    icon: Palette,
    bgGradient: 'from-pink-100 via-yellow-50 to-cyan-100',
    accentGradient: 'from-pink-500 via-yellow-500 to-cyan-500',
    cardGradient: 'from-pink-600 via-purple-600 to-cyan-500',
    textAccent: 'text-pink-600',
    ringAccent: 'focus:ring-pink-400',
    buttonBg: 'bg-pink-600 hover:bg-pink-700',
    pillActive: 'bg-gradient-to-r from-pink-500 via-orange-400 to-cyan-500 text-white shadow-lg shadow-pink-200',
    floatingEmojis: ['🎨', '🌈', '💜', '💛', '💚', '💙', '💖', '✨'],
    defaultHeadline: 'Happy Holi!',
    defaultMessage:
      'May your life be painted with the brightest hues of joy, love, laughter, and harmony. Wishing you a vibrant, colorful, and unforgettable Holi celebration!',
    presets: [
      'May your life be painted with the brightest hues of joy, love, laughter, and harmony. Wishing you a vibrant and unforgettable Holi!',
      'Let the colors of gulal bring fresh energy, sweet gujiyas, and cherished memories with your favorite people. Happy Holi!',
      'Splash away every worry and embrace a rainbow of new beginnings. Wishing you a safe, bright, and joyful Festival of Colors!',
    ],
    particles: ['🎨', '🌈', '💖', '💛', '💚', '💙', '💜', '✨'],
    cardMotif: 'Color Splashes & Gulal',
  },
  anniversary: {
    id: 'anniversary',
    label: 'Anniversary',
    emoji: '💍',
    badge: 'Love & Milestones',
    icon: Heart,
    bgGradient: 'from-rose-100 via-amber-50 to-red-100',
    accentGradient: 'from-rose-600 via-red-500 to-amber-500',
    cardGradient: 'from-rose-900 via-red-700 to-amber-600',
    textAccent: 'text-rose-600',
    ringAccent: 'focus:ring-rose-400',
    buttonBg: 'bg-rose-600 hover:bg-rose-700',
    pillActive: 'bg-rose-600 text-white shadow-lg shadow-rose-200',
    floatingEmojis: ['💖', '💍', '🥂', '🌹', '✨', '💕', '❤️', '🕊️'],
    defaultHeadline: 'Happy Anniversary!',
    defaultMessage:
      'Celebrating another beautiful chapter of love, laughter, and partnership. Wishing you both endless adventures and a lifetime of cherished memories together!',
    presets: [
      'Celebrating another beautiful chapter of love, laughter, and partnership. Wishing you both a lifetime of cherished memories together!',
      'Your bond grows stronger and more inspiring with every passing year. Here is to many more milestones and joyful journeys ahead!',
      'Wishing a dazzling Anniversary to a couple whose love lights up every room. Cheers to today, tomorrow, and always!',
    ],
    particles: ['💖', '💍', '🥂', '🌹', '💕', '✨', '❤️'],
    cardMotif: 'Hearts & Golden Rings',
  },
};

export default function App() {
  const [occasionKey, setOccasionKey] = useState('birthday');
  const [recipient, setRecipient] = useState('Aarav');
  const [sender, setSender] = useState('Priya');
  const [dateOrYear, setDateOrYear] = useState('2026');
  const [message, setMessage] = useState(OCCASIONS.birthday.defaultMessage);
  const [burstParticles, setBurstParticles] = useState([]);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState(null);
  const burstTimeoutRef = useRef(null);

  const occasion = OCCASIONS[occasionKey];

  // Trigger toast notification
  const showToast = useCallback((text) => {
    setToast(text);
    setTimeout(() => {
      setToast((prev) => (prev === text ? null : prev));
    }, 2800);
  }, []);

  // Trigger celebratory particle burst animation
  const triggerCelebration = useCallback((overrideKey) => {
    const activeOccasion = OCCASIONS[overrideKey || occasionKey];
    const newParticles = Array.from({ length: 28 }).map((_, idx) => {
      const angle = (Math.PI * 2 * idx) / 28 + (Math.random() - 0.5) * 0.4;
      const distance = 90 + Math.random() * 190;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance - 40;
      return {
        id: `${Date.now()}-${idx}`,
        emoji: activeOccasion.particles[idx % activeOccasion.particles.length],
        tx,
        ty,
        rotate: Math.random() * 360 - 180,
        scale: 0.8 + Math.random() * 0.9,
        delay: Math.random() * 0.15,
      };
    });

    setBurstParticles(newParticles);
    if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    burstTimeoutRef.current = setTimeout(() => {
      setBurstParticles([]);
    }, 1500);
  }, [occasionKey]);

  // Switch occasion and update default message + celebrate
  const handleSelectOccasion = (key) => {
    setOccasionKey(key);
    setMessage(OCCASIONS[key].defaultMessage);
    triggerCelebration(key);
  };

  // Copy formatted wish text to clipboard
  const handleCopyWish = async () => {
    const formattedWish = [
      `${occasion.emoji} ${occasion.defaultHeadline}${dateOrYear ? ` (${dateOrYear})` : ''}`,
      '',
      `Dear ${recipient || 'Friend'},`,
      '',
      message,
      '',
      `With warm wishes,`,
      `${sender || 'Someone Special'}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formattedWish);
      setCopied(true);
      showToast('Wish copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy method
      const textArea = document.createElement('textarea');
      textArea.value = formattedWish;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      showToast('Wish copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Print / Save card
  const handlePrint = () => {
    window.print();
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (burstTimeoutRef.current) clearTimeout(burstTimeoutRef.current);
    };
  }, []);

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${occasion.bgGradient} transition-all duration-700 relative overflow-x-hidden font-sans text-slate-800`}
    >
      {/* Inline Keyframes for Floating Background & Burst Particles */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(10deg); }
        }
        @keyframes burstOut {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) scale(0.3) rotate(0deg);
          }
          70% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(var(--sc)) rotate(var(--rot));
          }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-float-slow {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-burst {
          animation: burstOut 1.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @media print {
          body * { visibility: hidden; }
          #printable-card, #printable-card * { visibility: visible; }
          #printable-card {
            position: fixed;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            width: 90%;
            max-width: 680px;
            box-shadow: none !important;
          }
        }
      `}</style>

      {/* Decorative Floating Background Emojis */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0 print:hidden">
        {occasion.floatingEmojis.map((emoji, index) => {
          const positions = [
            'top-[8%] left-[5%]',
            'top-[15%] right-[7%]',
            'top-[42%] left-[3%]',
            'top-[55%] right-[4%]',
            'bottom-[18%] left-[8%]',
            'bottom-[12%] right-[9%]',
            'top-[75%] left-[48%]',
            'top-[6%] left-[45%]',
          ];
          return (
            <span
              key={`${occasionKey}-${index}`}
              className={`absolute ${positions[index % positions.length]} text-2xl sm:text-4xl opacity-25 select-none animate-float-slow`}
              style={{
                animationDelay: `${index * 0.7}s`,
                animationDuration: `${5 + (index % 3) * 1.5}s`,
              }}
            >
              {emoji}
            </span>
          );
        })}
      </div>

      {/* Celebratory Particle Burst Overlay */}
      {burstParticles.length > 0 && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
          {burstParticles.map((p) => (
            <span
              key={p.id}
              className="absolute left-1/2 top-1/2 text-2xl sm:text-3xl animate-burst select-none"
              style={{
                '--tx': `${p.tx}px`,
                '--ty': `${p.ty}px`,
                '--rot': `${p.rotate}deg`,
                '--sc': p.scale,
                animationDelay: `${p.delay}s`,
              }}
            >
              {p.emoji}
            </span>
          ))}
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-2 text-sm font-medium animate-bounce">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Header */}
        <header className="text-center mb-8 print:hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md shadow-sm border border-white/60 text-xs sm:text-sm font-semibold text-slate-700 mb-3">
            <Sparkles className={`w-4 h-4 ${occasion.textAccent}`} />
            <span>Interactive Greeting Card Studio</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Craft &amp; Share{' '}
            <span
              className={`bg-gradient-to-r ${occasion.accentGradient} bg-clip-text text-transparent`}
            >
              Magical Wishes
            </span>
          </h1>
          <p className="mt-2 text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Pick an occasion, personalize your message, trigger a celebration, and
            share your custom card in seconds.
          </p>
        </header>

        {/* Occasion Selector Pills */}
        <nav
          aria-label="Occasion Selector"
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 print:hidden"
        >
          {Object.values(OCCASIONS).map((item) => {
            const Icon = item.icon;
            const isActive = item.id === occasionKey;
            return (
              <button
                key={item.id}
                onClick={() => handleSelectOccasion(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl text-sm sm:text-base font-semibold transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? `${item.pillActive} border-transparent scale-105`
                    : 'bg-white/75 hover:bg-white text-slate-700 border-white/70 shadow-sm hover:scale-[1.02]'
                }`}
              >
                <span className="text-lg">{item.emoji}</span>
                <Icon className="w-4 h-4 hidden sm:inline" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Main Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Customization Panel */}
          <section className="lg:col-span-5 bg-white/85 backdrop-blur-xl rounded-3xl p-5 sm:p-6 shadow-xl shadow-slate-200/60 border border-white print:hidden">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg sm:text-xl font-bold text-slate-800 flex items-center gap-2">
                <Wand2 className={`w-5 h-5 ${occasion.textAccent}`} />
                <span>Customize Your Wish</span>
              </h2>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                {occasion.cardMotif}
              </span>
            </div>

            <div className="space-y-4">
              {/* Recipient Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="e.g., Aarav, Mom, Bestie"
                  className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 ${occasion.ringAccent} transition`}
                />
              </div>

              {/* Sender Name & Date/Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5" />
                    Sender Name
                  </label>
                  <input
                    type="text"
                    value={sender}
                    onChange={(e) => setSender(e.target.value)}
                    placeholder="Your name"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 ${occasion.ringAccent} transition`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Date / Year (Optional)
                  </label>
                  <input
                    type="text"
                    value={dateOrYear}
                    onChange={(e) => setDateOrYear(e.target.value)}
                    placeholder="e.g., 2026 or 5th"
                    className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm focus:outline-none focus:ring-2 ${occasion.ringAccent} transition`}
                  />
                </div>
              </div>

              {/* Custom Message */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Personal Message
                  </label>
                  <button
                    type="button"
                    onClick={() => setMessage(occasion.defaultMessage)}
                    className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Reset
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write something heartfelt..."
                  className={`w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 text-sm leading-relaxed focus:outline-none focus:ring-2 ${occasion.ringAccent} transition resize-none`}
                />
              </div>

              {/* One-Click Preset Messages */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Quick Presets for {occasion.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {occasion.presets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setMessage(preset);
                        showToast(`Applied ${occasion.label} preset #${idx + 1}`);
                      }}
                      className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium transition cursor-pointer"
                    >
                      Preset {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Right Column: Live Greeting Card Preview & Actions */}
          <section className="lg:col-span-7 flex flex-col gap-5">
            {/* Printable Live Greeting Card */}
            <div
              id="printable-card"
              className={`relative overflow-hidden rounded-[2rem] bg-gradient-to-br ${occasion.cardGradient} text-white p-7 sm:p-10 shadow-2xl transition-all duration-700`}
            >
              {/* Decorative Ambient Glows inside Card */}
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-amber-300/20 blur-3xl" />

              {/* Inner Border Frame */}
              <div className="relative z-10 border border-white/25 rounded-3xl p-6 sm:p-8 backdrop-blur-[2px] flex flex-col justify-between min-h-[360px] sm:min-h-[400px]">
                {/* Card Top Badge */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold tracking-wider uppercase">
                    <span>{occasion.emoji}</span>
                    <span>{occasion.badge}</span>
                  </span>
                  {dateOrYear && (
                    <span className="px-3 py-1 rounded-full bg-black/20 text-xs font-bold tracking-widest">
                      {dateOrYear}
                    </span>
                  )}
                </div>

                {/* Card Main Greeting */}
                <div className="my-6 sm:my-8 text-center">
                  <div className="text-5xl sm:text-6xl mb-3 drop-shadow-md">
                    {occasion.emoji}
                  </div>
                  <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight drop-shadow-sm">
                    {occasion.defaultHeadline}
                  </h3>
                  <p className="mt-2 text-lg sm:text-xl font-medium text-white/90">
                    Dear{' '}
                    <span className="underline decoration-white/50 underline-offset-4 font-bold">
                      {recipient || 'Friend'}
                    </span>
                    ,
                  </p>
                  <p className="mt-4 max-w-lg mx-auto text-sm sm:text-base leading-relaxed text-white/90 font-normal">
                    {message || occasion.defaultMessage}
                  </p>
                </div>

                {/* Card Footer / Signature */}
                <div className="flex items-end justify-between border-t border-white/20 pt-4">
                  <div className="text-xs text-white/75 flex gap-1.5 text-lg">
                    <span>{occasion.floatingEmojis[0]}</span>
                    <span>{occasion.floatingEmojis[1]}</span>
                    <span>{occasion.floatingEmojis[2]}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-widest text-white/70">
                      With warm wishes,
                    </p>
                    <p className="text-lg sm:text-xl font-bold tracking-wide">
                      {sender || 'Someone Special'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Action Buttons */}
            <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3 print:hidden">
              <button
                type="button"
                onClick={() => triggerCelebration()}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl text-white font-bold shadow-lg transition-transform active:scale-95 cursor-pointer ${occasion.buttonBg}`}
              >
                <PartyPopper className="w-5 h-5" />
                <span>Celebrate!</span>
              </button>

              <div className="flex flex-1 sm:flex-none items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyWish}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold border border-slate-200 shadow-sm transition active:scale-95 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copied ? 'Copied!' : 'Copy Wish'}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-semibold shadow-sm transition active:scale-95 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print / Save</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}