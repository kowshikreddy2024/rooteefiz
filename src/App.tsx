import { motion } from 'motion/react';
<<<<<<< HEAD
import { 
  Droplets, 
  MapPin, 
  Sparkles, 
  TrendingUp, 
  Wine, 
  ArrowRight, 
  Menu, 
  X, 
  Users, 
  ShieldCheck, 
=======
import {
  Droplets,
  MapPin,
  Sparkles,
  TrendingUp,
  Wine,
  ArrowRight,
  Menu,
  X,
  Users,
  ShieldCheck,
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
  Coffee,
  Instagram,
  Facebook,
  Twitter
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Occasions', href: '#occasions' },
    { name: 'Retailers', href: '#retail' },
  ];

  return (
<<<<<<< HEAD
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-bg/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber rounded-full shadow-[0_0_10px_#FF914D]" />
          <span className="text-3xl font-black tracking-tighter text-root-brown">RooteeFiz</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-bold uppercase tracking-wider text-text/60 hover:text-text transition-colors">{link.name}</a>
          ))}
          <div className="flex gap-4">
            <button className="px-6 py-2 rounded-full border-2 border-root-brown text-root-brown text-sm font-bold uppercase tracking-wide hover:bg-root-brown hover:text-white transition-all">Try RooteeFiz</button>
            <button className="px-6 py-2 rounded-full bg-root-brown text-white text-sm font-bold uppercase tracking-wide hover:bg-amber transition-all">Become a Retailer</button>
=======
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-sm py-3' : 'py-4 md:py-6'}`} style={{ background: 'rgb(253,251,247)', backdropFilter: isScrolled ? 'blur(12px)' : 'none' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-3 h-3 shrink-0 bg-amber rounded-full shadow-[0_0_10px_#FF914D]" />
          <span className="text-2xl sm:text-3xl font-black tracking-tighter text-root-brown truncate">RooteeFiz</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-bold uppercase tracking-wider text-text/60 hover:text-text transition-colors whitespace-nowrap">{link.name}</a>
          ))}
          <div className="flex gap-3">
            <button className="px-4 lg:px-6 py-2 rounded-full border-2 border-root-brown text-root-brown text-sm font-bold uppercase tracking-wide hover:bg-root-brown hover:text-white transition-all whitespace-nowrap">Try RooteeFiz</button>
            <button className="px-4 lg:px-6 py-2 rounded-full bg-root-brown text-white text-sm font-bold uppercase tracking-wide hover:bg-amber transition-all whitespace-nowrap">Become a Retailer</button>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          </div>
        </div>

        {/* Mobile Toggle */}
<<<<<<< HEAD
        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
=======
        <button className="md:hidden p-2 shrink-0" onClick={() => setIsMenuOpen(!isMenuOpen)} aria-label="Toggle menu">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
<<<<<<< HEAD
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-bg border-t border-root-brown/10 p-6 flex flex-col gap-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-wider">{link.name}</a>
=======
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 border-t border-root-brown/10 px-4 py-6 flex flex-col gap-4 shadow-2xl z-50"
          style={{ backgroundColor: '#FDFBF7' }}
        >
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-lg font-bold uppercase tracking-wider py-1">{link.name}</a>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          ))}
          <hr className="border-root-brown/10" />
          <button className="w-full py-3 rounded-xl border border-root-brown font-black uppercase text-sm">Try Now</button>
          <button className="w-full py-3 rounded-xl bg-root-brown text-white font-black uppercase text-sm">Become a Retailer</button>
        </motion.div>
      )}
    </nav>
  );
};

const BubbleEffect = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]"
          style={{
            width: Math.random() * 8 + 4 + 'px',
            height: Math.random() * 8 + 4 + 'px',
            left: Math.random() * 100 + '%',
            bottom: '-20px',
          }}
          animate={{
            y: [-100, -1000],
            opacity: [0, 1, 0],
            x: [0, (Math.random() - 0.5) * 50],
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear"
          }}
        />
      ))}
    </div>
  );
}

const Hero = () => {
  return (
<<<<<<< HEAD
    <section className="relative min-h-screen flex items-center pt-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-12 items-center relative z-10">
=======
    <section className="relative min-h-screen flex items-center pt-20 sm:pt-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10 py-12 md:py-0">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
<<<<<<< HEAD
          className="md:col-span-7"
        >
          <span className="inline-block py-1.5 px-4 bg-cream text-root-brown rounded-[4px] text-xs font-extrabold uppercase tracking-wider mb-6">Naturally Energizing</span>
          <h1 className="text-[82px] md:text-[96px] font-black leading-[0.85] mb-8 text-root-brown tracking-[-4px]">
            Refreshment,<br />
            <span className="text-amber">Rooted.</span>
          </h1>
          <p className="text-xl text-text/80 max-w-lg mb-10 leading-relaxed font-medium">
            Made from real Nannari root extract and light carbonation. The traditional Indian coolant reimagined for the modern palate. Bold, bubbly, and perfectly balanced.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <button className="group w-full sm:w-auto px-10 py-5 bg-root-brown text-white rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber transition-all shadow-xl shadow-root-brown/30">
              Order Pack of 6 <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-10 py-5 border-2 border-root-brown rounded-full font-black text-sm uppercase tracking-widest text-root-brown hover:bg-root-brown hover:text-white transition-all">
=======
          className="md:col-span-7 text-center md:text-left"
        >
          <span className="inline-block py-1.5 px-4 bg-cream text-root-brown rounded-[4px] text-xs font-extrabold uppercase tracking-wider mb-5 md:mb-6">Naturally Energizing</span>
          <h1 className="text-[52px] sm:text-[68px] md:text-[82px] lg:text-[96px] font-black leading-[0.9] mb-6 md:mb-8 text-root-brown tracking-[-2px] sm:tracking-[-3px] md:tracking-[-4px]">
            Refreshment,<br />
            <span className="text-amber">Rooted.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-text/80 max-w-lg mx-auto md:mx-0 mb-8 md:mb-10 leading-relaxed font-medium">
            Made from real Nannari root extract and light carbonation. The traditional Indian coolant reimagined for the modern palate. Bold, bubbly, and perfectly balanced.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center md:justify-start">
            <button className="group w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-root-brown text-white rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-amber transition-all shadow-xl shadow-root-brown/30">
              Order Pack of 6 <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 border-2 border-root-brown rounded-full font-black text-sm uppercase tracking-widest text-root-brown hover:bg-root-brown hover:text-white transition-all">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
              Watch the Story
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
<<<<<<< HEAD
          className="md:col-span-5 relative flex justify-center py-12"
        >
          <div className="absolute inset-0 bg-cream rounded-[40px] shadow-inner" />
          <BubbleEffect />
          <div className="relative animate-float pt-20 pb-12">
            {/* Bottle Mockup Representation */}
            <div className="relative w-48 md:w-56 aspect-[1/2.8] bg-gradient-to-r from-root-brown via-[#613628] to-[#3b2118] rounded-[40px] shadow-2xl border-2 border-white/10 overflow-hidden">
              <div className="absolute top-[180px] left-0 right-0 h-28 bg-amber flex items-center justify-center -rotate-6 shadow-lg z-10">
                <span className="font-black text-root-brown text-2xl tracking-tighter">ROOTEEFIZ</span>
=======
          className="md:col-span-5 relative flex justify-center py-8 md:py-12"
        >
          <div className="absolute inset-0 bg-cream rounded-[40px] shadow-inner" />
          <BubbleEffect />
          <div className="relative animate-float pt-16 pb-10">
            {/* Bottle Mockup Representation */}
            <div className="relative w-36 sm:w-44 md:w-48 lg:w-56 aspect-[1/2.8] bg-gradient-to-r from-root-brown via-[#613628] to-[#3b2118] rounded-[40px] shadow-2xl border-2 border-white/10 overflow-hidden">
              <div className="absolute top-[140px] sm:top-[160px] md:top-[180px] left-0 right-0 h-24 sm:h-28 bg-amber flex items-center justify-center -rotate-6 shadow-lg z-10">
                <span className="font-black text-root-brown text-lg sm:text-xl md:text-2xl tracking-tighter">ROOTEEFIZ</span>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
              </div>
              <div className="absolute bottom-10 left-0 right-0 text-center">
                <div className="text-[10px] text-white/40 font-black uppercase tracking-[0.3em]">Original Nannari</div>
              </div>
            </div>
            {/* Ambient Shadow */}
<<<<<<< HEAD
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-40 h-8 bg-black/20 blur-xl rounded-full" />
=======
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 md:w-40 h-8 bg-black/20 blur-xl rounded-full" />
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
<<<<<<< HEAD
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
=======
    <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-2 md:order-1"
          >
<<<<<<< HEAD
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://picsum.photos/seed/herb/600/800" 
                alt="Natural Roots" 
                className="rounded-[40px] shadow-lg"
                referrerPolicy="no-referrer"
              />
              <div className="pt-12">
                <img 
                  src="https://picsum.photos/seed/refresh/600/800" 
                  alt="Refreshing Glass" 
                  className="rounded-[40px] shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
=======
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-[24px] sm:rounded-[40px] overflow-hidden shadow-lg aspect-[3/4]">
                <img
                  src="https://picsum.photos/seed/herb/600/800"
                  alt="Natural Roots"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="pt-8 sm:pt-12">
                <div className="rounded-[24px] sm:rounded-[40px] overflow-hidden shadow-lg aspect-[3/4]">
                  <img
                    src="https://picsum.photos/seed/refresh/600/800"
                    alt="Refreshing Glass"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
<<<<<<< HEAD
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-root-brown tracking-tight">What makes RooteeFiz different?</h2>
            <p className="text-lg text-text/80 mb-8 leading-relaxed">
              Most sodas are chemical cocktails. RooteeFiz is crafted from the essence of pure Nannari (Sarsaparilla) roots, a traditional Indian coolant. We've taken this age-old wisdom and added a modern fizzy twist.
            </p>
            <div className="space-y-6">
=======
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-5 md:mb-6 text-root-brown tracking-tight">What makes RooteeFiz different?</h2>
            <p className="text-base sm:text-lg text-text/80 mb-6 md:mb-8 leading-relaxed">
              Most sodas are chemical cocktails. RooteeFiz is crafted from the essence of pure Nannari (Sarsaparilla) roots, a traditional Indian coolant. We've taken this age-old wisdom and added a modern fizzy twist.
            </p>
            <div className="space-y-4">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
              {[
                { icon: Droplets, title: "Pure Nannari Extract", text: "Direct from earth, processed with care." },
                { icon: Sparkles, title: "40% Less Sugar", text: "Naturally sweet without the massive calorie count." },
                { icon: ShieldCheck, title: "Authentic Heritage", text: "Inspired by traditional Ayurvedic coolant roots." }
              ].map((item, i) => (
<<<<<<< HEAD
                <div key={i} className="flex gap-4 p-4 border border-root-brown/5 rounded-2xl hover:bg-cream/20 transition-colors">
                  <div className="w-12 h-12 shrink-0 bg-amber/10 rounded-xl flex items-center justify-center text-amber">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-root-brown uppercase text-sm tracking-widest mb-1">{item.title}</h4>
=======
                <div key={i} className="flex gap-3 sm:gap-4 p-3 sm:p-4 border border-root-brown/5 rounded-2xl hover:bg-cream/20 transition-colors">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-amber/10 rounded-xl flex items-center justify-center text-amber">
                    <item.icon size={20} className="sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-root-brown uppercase text-xs sm:text-sm tracking-widest mb-1">{item.title}</h4>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
                    <p className="text-text/70 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const FeaturesGrid = () => {
  const features = [
    {
      title: "Authentic Nannari",
      desc: "Sourced from traditional farms, steam-distilled for maximum flavor.",
<<<<<<< HEAD
      icon: <Wine className="w-8 h-8" />,
      className: "md:col-span-2 bg-root-brown text-white"
=======
      icon: <Wine className="w-7 h-7 sm:w-8 sm:h-8" />,
      spanClass: "sm:col-span-2 md:col-span-2",
      colorClass: "bg-root-brown text-white"
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
    },
    {
      title: "Less Sugar",
      desc: "40% less sugar than mass-market sodas. No artificial sweeteners.",
<<<<<<< HEAD
      icon: <TrendingUp className="w-8 h-8" />,
      className: "bg-cream text-root-brown"
=======
      icon: <TrendingUp className="w-7 h-7 sm:w-8 sm:h-8" />,
      spanClass: "",
      colorClass: "bg-cream text-root-brown"
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
    },
    {
      title: "Natural Roots",
      desc: "Distilled essence of pure Sarsaparilla root extract.",
<<<<<<< HEAD
      icon: <TrendingUp className="w-8 h-8" />,
      className: "bg-white border border-root-brown/10 text-text"
=======
      icon: <TrendingUp className="w-7 h-7 sm:w-8 sm:h-8" />,
      spanClass: "",
      colorClass: "bg-white border border-root-brown/10 text-text"
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
    },
    {
      title: "Perfect Mixer",
      desc: "Crisp enough for cocktails, refreshing enough for mid-day heat.",
<<<<<<< HEAD
      icon: <Droplets className="w-8 h-8" />,
      className: "md:col-span-2 bg-amber/10 text-root-brown"
=======
      icon: <Droplets className="w-7 h-7 sm:w-8 sm:h-8" />,
      spanClass: "sm:col-span-2 md:col-span-2",
      colorClass: "bg-amber/10 text-root-brown"
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
    }
  ];

  return (
<<<<<<< HEAD
    <section id="benefits" className="py-24 px-6 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-[64px] font-black mb-4 leading-none tracking-tighter">Why it stands out</h2>
          <p className="text-text/60 font-medium">Traditional Indian Cooling • Modern Carbonation</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
=======
    <section id="benefits" className="py-16 sm:py-24 px-4 sm:px-6 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[64px] font-black mb-4 leading-none tracking-tighter">Why it stands out</h2>
          <p className="text-text/60 font-medium text-sm sm:text-base">Traditional Indian Cooling • Modern Carbonation</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          {features.map((feat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
<<<<<<< HEAD
              className={`p-10 rounded-[40px] flex flex-col justify-between min-h-[280px] transition-transform hover:-translate-y-2 ${feat.className}`}
            >
              <div className="mb-8 p-3 w-fit rounded-2xl bg-white/10">{feat.icon}</div>
              <div>
                <h3 className="text-2xl font-black mb-3 italic tracking-tight uppercase">{feat.title}</h3>
                <p className={feat.className.includes('bg-root-brown') ? 'opacity-70 font-medium' : 'opacity-80 font-medium'}>
=======
              className={`p-7 sm:p-10 rounded-[28px] sm:rounded-[40px] flex flex-col justify-between min-h-[220px] sm:min-h-[280px] transition-transform hover:-translate-y-2 ${feat.spanClass} ${feat.colorClass}`}
            >
              <div className="mb-6 sm:mb-8 p-3 w-fit rounded-2xl bg-white/10">{feat.icon}</div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black mb-2 sm:mb-3 italic tracking-tight uppercase">{feat.title}</h3>
                <p className={`text-sm sm:text-base ${feat.colorClass.includes('bg-root-brown') ? 'opacity-70 font-medium' : 'opacity-80 font-medium'}`}>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Occasions = () => {
  const contexts = [
    { title: "With Meals", img: "https://picsum.photos/seed/food/800/600", desc: "The perfect accompaniment to spicy treats." },
    { title: "After Travel", img: "https://picsum.photos/seed/travel/800/600", desc: "Revive your senses after a long journey." },
    { title: "Midday Refresh", img: "https://picsum.photos/seed/office/800/600", desc: "Beat the afternoon slump with a cold can." },
    { title: "Mixer Vibes", img: "https://picsum.photos/seed/party/800/600", desc: "A great companion for your weekend spirits." }
  ];

  return (
<<<<<<< HEAD
    <section id="occasions" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-black mb-12 text-center text-root-brown tracking-tighter">When to drink RooteeFiz</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
=======
    <section id="occasions" className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-8 sm:mb-12 text-center text-root-brown tracking-tighter">When to drink RooteeFiz</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          {contexts.map((ctx, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
<<<<<<< HEAD
              className="group bg-bg rounded-[40px] overflow-hidden border border-root-brown/5 transition-all"
            >
              <div className="h-56 overflow-hidden">
                <img 
                  src={ctx.img} 
                  alt={ctx.title} 
=======
              className="group bg-bg rounded-[28px] sm:rounded-[40px] overflow-hidden border border-root-brown/5 transition-all"
            >
              <div className="h-44 sm:h-56 overflow-hidden">
                <img
                  src={ctx.img}
                  alt={ctx.title}
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
<<<<<<< HEAD
              <div className="p-8">
                <h3 className="text-2xl font-black mb-2 text-root-brown uppercase tracking-tight italic">{ctx.title}</h3>
=======
              <div className="p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-black mb-2 text-root-brown uppercase tracking-tight italic">{ctx.title}</h3>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
                <p className="text-text/60 font-medium text-sm leading-relaxed">{ctx.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const RetailerSection = () => {
  return (
<<<<<<< HEAD
    <section id="retail" className="py-24 px-6 bg-amber text-root-brown overflow-hidden relative">
      <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block py-1.5 px-4 bg-root-brown text-white rounded-[4px] text-xs font-black uppercase tracking-wider mb-6">Partner With Us</span>
          <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[0.9] tracking-tighter">Let's stock your shelves with legacy.</h2>
          <p className="text-xl mb-12 font-medium opacity-80 max-w-md">Join 500+ retailers stocking the fastest-growing root soda in Tier 1 cities. High repeat potential and impulsive-friendly price points.</p>
          <div className="space-y-4 mb-4">
             {[
               "High Profit Margins",
               "Mass-Market Pricing",
               "Traditional Root Heritage"
             ].map((text, i) => (
               <div key={i} className="flex items-center gap-3">
                 <div className="w-5 h-5 bg-root-brown rounded-full flex items-center justify-center">
                   <ShieldCheck className="text-white w-3 h-3" />
                 </div>
                 <span className="font-black text-sm uppercase tracking-widest">{text}</span>
               </div>
             ))}
          </div>
        </div>
        <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl text-text">
          <h3 className="text-3xl font-black mb-8 tracking-tighter uppercase italic">Retail Inquiry</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Name</label>
                <input type="text" className="w-full p-4 bg-bg rounded-2xl outline-none focus:ring-2 ring-amber border-none" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Business</label>
                <input type="text" className="w-full p-4 bg-bg rounded-2xl outline-none focus:ring-2 ring-amber border-none" placeholder="Superstore X" />
=======
    <section id="retail" className="py-16 sm:py-24 px-4 sm:px-6 bg-amber text-root-brown overflow-hidden relative">
      <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <span className="inline-block py-1.5 px-4 bg-root-brown text-white rounded-[4px] text-xs font-black uppercase tracking-wider mb-5 md:mb-6">Partner With Us</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 md:mb-8 leading-[0.9] tracking-tighter">Let's stock your shelves with legacy.</h2>
          <p className="text-base sm:text-xl mb-8 md:mb-12 font-medium opacity-80 max-w-md">Join 500+ retailers stocking the fastest-growing root soda in Tier 1 cities. High repeat potential and impulsive-friendly price points.</p>
          <div className="space-y-4 mb-4">
            {[
              "High Profit Margins",
              "Mass-Market Pricing",
              "Traditional Root Heritage"
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-5 h-5 shrink-0 bg-root-brown rounded-full flex items-center justify-center">
                  <ShieldCheck className="text-white w-3 h-3" />
                </div>
                <span className="font-black text-sm uppercase tracking-widest">{text}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white p-6 sm:p-8 md:p-12 rounded-[28px] sm:rounded-[40px] shadow-2xl text-text">
          <h3 className="text-2xl sm:text-3xl font-black mb-6 sm:mb-8 tracking-tighter uppercase italic">Retail Inquiry</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Name</label>
                <input type="text" className="w-full p-3 sm:p-4 bg-bg rounded-2xl outline-none focus:ring-2 ring-amber border-none text-sm" placeholder="Ramesh" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Business</label>
                <input type="text" className="w-full p-3 sm:p-4 bg-bg rounded-2xl outline-none focus:ring-2 ring-amber border-none text-sm" placeholder="Superstore X" />
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest opacity-40">Email / Phone</label>
<<<<<<< HEAD
              <input type="text" className="w-full p-4 bg-bg rounded-2xl outline-none focus:ring-2 ring-amber border-none" placeholder="contact@business.com" />
            </div>
            <button className="w-full py-5 bg-root-brown text-white font-black uppercase tracking-[0.2em] text-sm rounded-2xl mt-4 hover:bg-amber transition-all shadow-xl shadow-root-brown/20">Submit Request</button>
=======
              <input type="text" className="w-full p-3 sm:p-4 bg-bg rounded-2xl outline-none focus:ring-2 ring-amber border-none text-sm" placeholder="care@rooteefiz.com" />
            </div>
            <button className="w-full py-4 sm:py-5 bg-root-brown text-white font-black uppercase tracking-[0.2em] text-sm rounded-2xl mt-4 hover:bg-amber transition-all shadow-xl shadow-root-brown/20">Submit Request</button>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
          </form>
        </div>
      </div>
    </section>
  );
}

const Footer = () => {
  return (
<<<<<<< HEAD
    <footer className="py-20 px-6 bg-white border-t border-root-brown/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber rounded-full shadow-[0_0_10px_#FF914D]" />
            <span className="text-3xl font-black tracking-tighter text-root-brown uppercase italic">RooteeFiz</span>
          </div>
          <p className="text-sm text-text/60 max-w-sm font-medium leading-relaxed">
            The traditional Indian coolant reimagined for the modern palate. Bold, bubbly, and perfectly balanced. 
            <br />© 2026 RooteeFiz Refreshments Pvt Ltd.
          </p>
          <div className="flex gap-4">
=======
    <footer className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-t border-root-brown/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10 md:gap-12">
        <div className="flex flex-col gap-5 sm:gap-6 w-full md:w-auto">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber rounded-full shadow-[0_0_10px_#FF914D]" />
            <span className="text-2xl sm:text-3xl font-black tracking-tighter text-root-brown uppercase italic">RooteeFiz</span>
          </div>
          <p className="text-sm text-text/60 max-w-sm font-medium leading-relaxed">
            The traditional Indian coolant reimagined for the modern palate. Bold, bubbly, and perfectly balanced.
            <br />© 2026 RooteeFiz Refreshments Pvt Ltd.
          </p>
          <div className="flex gap-3 sm:gap-4">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
            <a href="#" className="w-10 h-10 bg-bg rounded-full flex items-center justify-center text-text hover:bg-amber hover:text-white transition-all"><Instagram size={18} /></a>
            <a href="#" className="w-10 h-10 bg-bg rounded-full flex items-center justify-center text-text hover:bg-amber hover:text-white transition-all"><Facebook size={18} /></a>
            <a href="#" className="w-10 h-10 bg-bg rounded-full flex items-center justify-center text-text hover:bg-amber hover:text-white transition-all"><Twitter size={18} /></a>
          </div>
        </div>

<<<<<<< HEAD
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-text/40">Product</span>
            <ul className="space-y-2 text-sm font-bold">
              <li><a href="#" className="hover:text-amber">The Root</a></li>
              <li><a href="#" className="hover:text-amber">Batch Process</a></li>
              <li><a href="#" className="hover:text-amber">Occasions</a></li>
=======
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-12 w-full md:w-auto">
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-text/40">Product</span>
            <ul className="space-y-2 text-sm font-bold">
              <li><a href="#" className="hover:text-amber transition-colors">The Root</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Batch Process</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Occasions</a></li>
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
            </ul>
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-text/40">Company</span>
            <ul className="space-y-2 text-sm font-bold">
<<<<<<< HEAD
              <li><a href="#" className="hover:text-amber">Impact</a></li>
              <li><a href="#" className="hover:text-amber">Careers</a></li>
              <li><a href="#" className="hover:text-amber">Press</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-text/40">Connect</span>
            <a href="mailto:hello@rooteefiz.com" className="block text-lg font-black text-root-brown hover:text-amber transition-colors">hello@rooteefiz.com</a>
          </div>
        </div>
      </div>
      <div className="mt-20 pt-8 border-t border-root-brown/5 text-center">
=======
              <li><a href="#" className="hover:text-amber transition-colors">Impact</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-amber transition-colors">Press</a></li>
            </ul>
          </div>
          <div className="space-y-4 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-black uppercase tracking-widest text-text/40">Connect</span>
            <a href="mailto:care@rooteefiz.com" className="block text-base sm:text-lg font-black text-root-brown hover:text-amber transition-colors break-all">care@rooteefiz.com</a>
          </div>
        </div>
      </div>
      <div className="mt-14 sm:mt-20 pt-8 border-t border-root-brown/5 text-center">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
        <p className="text-[9px] text-text/30 font-black uppercase tracking-[0.4em]">No medical claims made • Processed under FSSAI standards • Rooted with care</p>
      </div>
    </footer>
  );
}

// --- Main App ---

export default function App() {
  return (
<<<<<<< HEAD
    <div className="antialiased selection:bg-amber selection:text-white">
=======
    <div className="antialiased selection:bg-amber selection:text-white overflow-x-hidden">
>>>>>>> 14c7abed4e3b8d4719b1d628b65f0992a637560c
      <Navbar />
      <Hero />
      <AboutSection />
      <FeaturesGrid />
      <Occasions />
      <RetailerSection />
      <Footer />
    </div>
  );
}
