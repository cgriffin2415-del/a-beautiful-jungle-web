"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [activeVideoId, setActiveVideoId] = useState("");
  const [emailFeedback, setEmailFeedback] = useState("");
  const [emailInput, setEmailInput] = useState("");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      const hour = new Date().getHours();
      if (hour >= 6 && hour < 12) setTheme("light");
      else if (hour >= 12 && hour < 17) setTheme("midday");
      else setTheme("dark");
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("midday", "dark");
    if (theme === "midday") html.classList.add("midday");
    if (theme === "dark") html.classList.add("dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const cycleTheme = () => {
    if (theme === "light") setTheme("midday");
    else if (theme === "midday") setTheme("dark");
    else setTheme("light");
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput) {
      setEmailFeedback(`Success! ${emailInput} has been added to the Ledger.`);
      setEmailInput("");
      setTimeout(() => setEmailFeedback(""), 5000);
    }
  };

  const renderThemeIcon = () => {
    if (theme === "light") return <span className="material-symbols-outlined text-2xl text-soil-grey">light_mode</span>;
    if (theme === "midday") return <span className="material-symbols-outlined text-2xl text-amber-600">sunny</span>;
    return <span className="material-symbols-outlined text-2xl text-moss-primary">dark_mode</span>;
  };

  const getFounderImage = () => {
    return theme === "dark" 
      ? "./0DEADD4C-B7B8-41E9-846C-82C8EFF712D9.PNG"
      : "./4734B225-AF48-4E68-8025-6AB0A94EE4A9.PNG";
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-nav-bg text-nav-text backdrop-blur-md border-b border-outline-variant-light/20 shadow-sm theme-transition">
        <div className="flex justify-between items-center px-6 md:px-16 py-4 max-w-7xl mx-auto">
          <a href="#" className="flex items-center gap-2 font-display text-2xl md:text-3xl font-bold text-nav-text italic tracking-tight">
            <span className="material-symbols-outlined text-3xl font-bold fill-1">eco</span>
            A Beautiful Jungle
          </a>
          
          <div className="hidden md:flex gap-8 items-center">
            <a className="font-semibold text-sm text-nav-text hover:opacity-85 transition-opacity" href="#about">About</a>
            <a className="font-semibold text-sm text-nav-text hover:opacity-85 transition-opacity" href="#app-preview">Planting Tool</a>
            <a className="font-semibold text-sm text-nav-text hover:opacity-85 transition-opacity" href="#products">Digital Guides</a>
            <a className="font-semibold text-sm text-nav-text hover:opacity-85 transition-opacity" href="#hub">Tutorials</a>
          </div>
          
          <div className="flex items-center gap-4">
            <button onClick={cycleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors relative flex items-center justify-center">
              {renderThemeIcon()}
            </button>
            <a href="#products" className="hidden md:block bg-brand-magenta hover:bg-magenta-hover dark:bg-brand-magenta text-white font-semibold text-sm px-6 py-2.5 rounded-full shadow-magenta-glow transition-all duration-300 transform hover:-translate-y-0.5">
              Get Sowing App
            </a>
            <button className="md:hidden text-nav-text focus:outline-none" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              <span className="material-symbols-outlined text-3xl">{isMobileMenuOpen ? "close" : "menu"}</span>
            </button>
          </div>
        </div>
        
        {isMobileMenuOpen && (
          <div className="md:hidden bg-nav-bg text-nav-text border-t border-outline-variant-light/20 py-4 px-6 space-y-4 shadow-lg">
            <a className="block font-semibold text-base" href="#about" onClick={() => setIsMobileMenuOpen(false)}>About</a>
            <a className="block font-semibold text-base" href="#app-preview" onClick={() => setIsMobileMenuOpen(false)}>Planting Tool</a>
            <a className="block font-semibold text-base" href="#products" onClick={() => setIsMobileMenuOpen(false)}>Digital Guides</a>
            <a className="block font-semibold text-base" href="#hub" onClick={() => setIsMobileMenuOpen(false)}>Tutorials</a>
          </div>
        )}
      </nav>

      <main className="pt-20">
        <section className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 md:px-16 overflow-hidden bg-hero-bg text-hero-text theme-transition">
          <div className="absolute inset-0 z-0 pointer-events-none ambient-radial-theme"></div>
          <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-center lg:text-left space-y-8 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-forest-primary/5 border border-forest-primary/10 text-forest-primary font-semibold text-xs tracking-wider uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-magenta opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-magenta"></span>
                </span>
                Faith, Purpose &amp; Abundant Growing
              </div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-hero-title leading-tight">
                Grow. Thrive. <br/>
                <span className="text-brand-magenta dark:text-moss-primary italic font-normal">Flourish.</span>
              </h1>
              <p className="text-lg md:text-xl text-hero-text opacity-95 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Master backyard growing, soil regeneration, and seasonal preservation. Cultivate a self-sufficient life rooted in nature and community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
                <a href="#app-preview" className="bg-brand-magenta text-white font-bold text-base px-8 py-4 rounded-full shadow-magenta-glow transition-all duration-300 transform hover:-translate-y-0.5 text-center">
                  Explore Sowing Assistant
                </a>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center items-center">
              <div className="w-full max-w-md aspect-square relative rounded-[2.5rem] overflow-hidden shadow-forest border-4 border-forest-primary/10 p-3 bg-white/50 backdrop-blur-sm">
                <img alt="A Beautiful Jungle Logo Illustration" className="w-full h-full object-cover rounded-[2rem]" src="./29F2700B-8F16-49B4-B1BE-1C7C93A51BD2.PNG" />
              </div>
            </div>
          </div>
        </section>

        <section id="app-preview" className="py-24 px-6 md:px-16 bg-preview-bg text-preview-text border-y border-outline-variant-light/20 theme-transition">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <h2 className="font-display text-3xl md:text-5xl font-bold text-preview-title">Hyper-Local Smart Planting Guide</h2>
              <p className="text-lg text-preview-text opacity-95">Maximize your harvest with our USDA micro-climate planting assistant.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-6 space-y-8">
                <div className="space-y-4">
                  <h3 className="font-display text-2xl md:text-3xl text-preview-title">The Sowing Companion Your Garden Needs</h3>
                  <p className="text-base leading-relaxed text-preview-text opacity-90">
                    Stop losing seeds to early frosts or late starts. By matching your ZIP code to real-time climate zone calculations, the smart assistant generates an optimized, week-by-week sowing checklist tailored precisely to your zip code.
                  </p>
                </div>
                <div className="pt-4">
                  <a href="#products" className="inline-block bg-brand-magenta text-white font-bold text-base px-8 py-4 rounded-xl shadow-magenta-glow transition-all duration-300 transform hover:-translate-y-0.5 text-center">
                    Buy Sowing Assistant App ($9.99)
                  </a>
                </div>
              </div>
              
              <div className="lg:col-span-6 grid grid-cols-2 gap-6 justify-center">
                <div className="relative mx-auto border-forest-primary/95 bg-forest-primary border-[8px] rounded-[2.5rem] shadow-xl overflow-hidden max-w-[240px]">
                  <img alt="USDA Zone Lookup Screen Screenshot" className="w-full h-auto object-cover" src="./99D7F14F-E415-4E4C-A1F3-8A01E8DE2B42.PNG" />
                </div>
                <div className="relative mx-auto border-forest-primary/95 bg-forest-primary border-[8px] rounded-[2.5rem] shadow-xl overflow-hidden max-w-[240px]">
                  <img alt="Smart Planting Guide Timeframe Calendar Screenshot" className="w-full h-auto object-cover" src="./28CA3DDD-F7B6-479E-9475-9A5DE089B033.PNG" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-24 px-6 md:px-16 bg-about-bg text-about-text transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative rounded-3xl overflow-hidden shadow-forest border border-outline-variant-light/20 p-2 bg-white/40 backdrop-blur-sm">
                <img id="founder-image" alt="Founder of A Beautiful Jungle" className="w-full h-auto object-cover rounded-2xl transform hover:scale-[1.01] transition-transform duration-500" src={getFounderImage()} />
              </div>
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="font-display text-3xl md:text-5xl font-bold text-about-title">
                    Cultivating Life, <br/><span className="italic text-brand-magenta font-normal">One Seed at a Time</span>
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="hub" className="py-24 px-6 md:px-16 bg-videos-bg text-videos-text transition-colors duration-300">
          <div className="max-w-7xl mx-auto space-y-16">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div className="space-y-4 text-center md:text-left max-w-2xl">
                <h2 className="font-display text-3xl md:text-5xl font-bold text-videos-title">Watch &amp; Learn</h2>
                <p className="text-lg text-videos-text opacity-95">Practical, faith-driven horticultural techniques directly from the garden.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { id: "PZ2ppNuNSpU", title: "Final Potatoe Harvest for 2024" },
                { id: "SIhiCn3oqUo", title: "Exciting First Harvest Of The Season", classStr: "md:translate-y-6" },
                { id: "P9jw-cjVIws", title: "Before your next Rainstorm, Do THIS for your garden" }
              ].map((video) => (
                <div key={video.id} onClick={() => setActiveVideoId(video.id)} className={`group cursor-pointer space-y-4 ${video.classStr || ""}`}>
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-forest-primary/10 border shadow-md group-hover:shadow-lg transition-shadow">
                    <img alt={video.title} className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-500" src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`} />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transform group-hover:scale-110 transition-transform duration-300">
                        <span className="material-symbols-outlined text-white text-4xl fill-1">play_arrow</span>
                      </div>
                    </div>
                  </div>
                  <h4 className="font-display text-xl font-bold text-videos-title group-hover:text-brand-magenta transition-colors">
                    {video.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {activeVideoId && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 transition-opacity duration-300" onClick={() => setActiveVideoId("") }>
          <div className="relative w-full max-w-4xl bg-[#0c0c0c] border border-white/10 rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-300" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setActiveVideoId("")} className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 w-10 h-10 rounded-full flex items-center justify-center transition-colors z-10">
              <span className="material-symbols-outlined">close</span>
            </button>
            <div className="aspect-video w-full">
              <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`} frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-footer-bg text-footer-text pt-24 pb-12 mt-12 border-t border-outline-variant-light/20 theme-transition">
        <div className="px-6 md:px-16 max-w-7xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center border-b border-outline-variant-light/20 pb-16">
            <div className="space-y-4">
              <h3 className="font-display text-3xl md:text-4xl text-footer-title italic">Join the Garden Ledger</h3>
            </div>
            <div className="w-full">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input value={emailInput} onChange={(e) => setEmailInput(e.target.value)} className="flex-grow bg-footer-input border border-footer-input-border focus:border-brand-magenta text-footer-input-text px-6 py-4 rounded-xl font-medium outline-none" placeholder="Enter your email address" type="email" required />
                <button className="bg-brand-magenta text-white font-bold px-8 py-4 rounded-xl shadow-magenta-glow transition-all duration-300" type="submit">Subscribe</button>
              </form>
              <span className="block text-xs font-semibold text-footer-title mt-2 h-4">{emailFeedback}</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
