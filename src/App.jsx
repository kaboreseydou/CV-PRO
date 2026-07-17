import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ArrowUpRight, 
  Mail, 
  Github, 
  Linkedin, 
  BookOpen, 
  Briefcase, 
  Cpu, 
  Award, 
  ArrowDown, 
  Menu, 
  X,
  Rocket,
  Send
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  const heroRef = useRef(null);

  // Monitor scrolling to morph navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animations
      const heroTl = gsap.timeline();
      heroTl.from('.hero-avatar', {
        scale: 0,
        opacity: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)'
      })
      .from('.hero-title-part', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out'
      }, '-=0.5')
      .from('.hero-badge', {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
      }, '-=0.4')
      .from('.hero-stat-item', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }, '-=0.3')
      .from('.hero-cta', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: 'power3.out'
      }, '-=0.3');

      // Scroll Trigger Animations - About
      gsap.from('.about-title', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom+=150',
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });

      gsap.from('.about-text', {
        scrollTrigger: {
          trigger: '.about-section',
          start: 'top bottom+=150',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      });

      // Experience Cards Animations
      gsap.from('.experience-card', {
        scrollTrigger: {
          trigger: '.experience-timeline',
          start: 'top bottom+=100',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Skill Dashboard Counter & Circular Progress Animations
      const skillCards = gsap.utils.toArray('.skill-card');
      skillCards.forEach((card) => {
        const percentElement = card.querySelector('.skill-percent');
        const targetPercent = parseInt(percentElement.getAttribute('data-target'));
        const circle = card.querySelector('.progress-circle');
        
        if (circle) {
          const radius = circle.r.baseVal.value;
          const circumference = 2 * Math.PI * radius;
          circle.style.strokeDasharray = `${circumference} ${circumference}`;
          circle.style.strokeDashoffset = circumference;
          
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top bottom+=80',
              toggleActions: 'play none none none'
            }
          });

          // Animate counter
          const counterObj = { value: 0 };
          tl.to(counterObj, {
            value: targetPercent,
            duration: 1.5,
            ease: 'power2.out',
            onUpdate: () => {
              percentElement.innerText = Math.round(counterObj.value) + '%';
            }
          });

          // Animate circle stroke offset
          const strokeDashoffsetValue = circumference - (targetPercent / 100) * circumference;
          tl.to(circle, {
            strokeDashoffset: strokeDashoffsetValue,
            duration: 1.5,
            ease: 'power2.inOut'
          }, 0);
        }
      });

      // Education Section
      gsap.from('.education-card', {
        scrollTrigger: {
          trigger: '.education-section',
          start: 'top bottom+=120',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      });

      // Contact stagger
      gsap.from('.contact-item', {
        scrollTrigger: {
          trigger: '.contact-section',
          start: 'top bottom+=100',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      });

    }, heroRef);

    // Dynamic ScrollTrigger refresh to prevent bugs with Babel asynchronous rendering
    const refreshTimers = [
      setTimeout(() => ScrollTrigger.refresh(), 500),
      setTimeout(() => ScrollTrigger.refresh(), 1200),
      setTimeout(() => ScrollTrigger.refresh(), 2500),
      setTimeout(() => ScrollTrigger.refresh(), 4000)
    ];

    return () => {
      ctx.revert();
      refreshTimers.forEach(timer => clearTimeout(timer));
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    
    // Generate mailto link with details
    const mailtoSubject = encodeURIComponent(`[Contact Portfolio] ${formData.subject || 'Demande de contact'}`);
    const mailtoBody = encodeURIComponent(
      `Nom complet : ${formData.name}\n` +
      `Email de contact : ${formData.email}\n\n` +
      `Message :\n${formData.message}`
    );
    
    const mailtoUrl = `mailto:seydou.kabore@example.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    
    // Open email client
    window.location.href = mailtoUrl;
    
    setFormSubmitted(true);
    
    // Clear and close modal after success indicator
    setTimeout(() => {
      setContactModalOpen(false);
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2200);
  };

  return (
    <div ref={heroRef} className="relative min-h-screen bg-primary text-ghost selection:bg-accent selection:text-white">
      {/* SVG Noise overlay */}
      <svg className="hidden" xmlns="http://www.w3.org/2000/svg">
        <filter id="noiseFilter">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.05 0" />
        </filter>
      </svg>
      <div className="fixed inset-0 w-full h-full pointer-events-none z-[999] opacity-40 mix-blend-overlay" style={{ filter: 'url(#noiseFilter)' }}></div>

      {/* NAVBAR — "La Signature Flottante" */}
      <header className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-4xl rounded-full border transition-all duration-300 ${
        scrolled 
          ? 'bg-primary/80 backdrop-blur-xl border-accent/20 py-3 px-6 shadow-[0_10px_30px_rgba(123,97,255,0.1)]' 
          : 'bg-transparent border-transparent py-5 px-6'
      }`}>
        <div className="flex items-center justify-between">
          <a href="#hero" className="font-mono text-xl font-bold tracking-wider text-accent relative group">
            S.KABORE
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8 font-medium">
            <a href="#about" className="hover:text-accent transition-colors duration-200">À propos</a>
            <a href="#experience" className="hover:text-accent transition-colors duration-200">Expérience</a>
            <a href="#skills" className="hover:text-accent transition-colors duration-200">Compétences</a>
            <a href="#contact" className="hover:text-accent transition-colors duration-200">Contact</a>
          </nav>

          <div className="hidden md:block">
            <button 
              onClick={() => setContactModalOpen(true)}
              className="bg-accent hover:bg-accent/80 text-white font-semibold py-2.5 px-5 rounded-full text-sm transition-all duration-300 transform hover:scale-[1.03] shadow-[0_4px_20px_rgba(123,97,255,0.4)] flex items-center gap-2"
            >
              <Mail size={16} />
              Me contacter
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-ghost hover:text-accent transition-colors duration-200"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 mt-3 p-6 bg-primary/95 border border-accent/20 rounded-[2rem] backdrop-blur-2xl flex flex-col gap-4 shadow-2xl animate-fade-in">
            <a 
              href="#about" 
              onClick={() => setMenuOpen(false)}
              className="py-2 text-lg border-b border-white/5 hover:text-accent"
            >
              À propos
            </a>
            <a 
              href="#experience" 
              onClick={() => setMenuOpen(false)}
              className="py-2 text-lg border-b border-white/5 hover:text-accent"
            >
              Expérience
            </a>
            <a 
              href="#skills" 
              onClick={() => setMenuOpen(false)}
              className="py-2 text-lg border-b border-white/5 hover:text-accent"
            >
              Compétences
            </a>
            <a 
              href="#contact" 
              onClick={() => setMenuOpen(false)}
              className="py-2 text-lg border-b border-white/5 hover:text-accent"
            >
              Contact
            </a>
            <button 
              onClick={() => {
                setMenuOpen(false);
                setContactModalOpen(true);
              }}
              className="bg-accent text-white font-semibold py-3 px-5 rounded-full text-center hover:bg-accent/80 transition-all duration-300 mt-2 flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              Me contacter
            </button>
          </div>
        )}
      </header>

      {/* SECTION HERO — "La Première Impression" */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Glow neon effects */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-accent/20 rounded-full blur-[100px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-accent/15 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>

        <div className="w-full max-w-5xl mx-auto flex flex-col items-center text-center mt-12 z-10">
          
          {/* Avatar Placeholder */}
          <div className="hero-avatar mb-6 relative">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-graphite border-2 border-accent flex items-center justify-center shadow-[0_0_25px_rgba(123,97,255,0.3)] relative overflow-hidden group">
              <span className="text-3xl font-bold font-sans text-accent tracking-wider select-none">SK</span>
              {/* Overlay transition */}
              <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Rocket className="text-accent animate-bounce" size={20} />
              </div>
            </div>
            {/* Status dot */}
            <div className="absolute bottom-1 right-1.5 w-4 h-4 rounded-full bg-[#10B981] border-2 border-primary shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
          </div>

          {/* Badge */}
          <div className="hero-badge mb-5 py-1.5 px-4 bg-accent/10 border border-accent/30 rounded-full text-xs md:text-sm font-mono text-accent flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
            Disponible pour projets SAAS & Acquisition de Trafic
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl md:text-7xl font-extrabold tracking-tight mb-4 flex flex-col font-sans">
            <span className="hero-title-part text-ghost">Seydou Kaboré</span>
            <span className="hero-title-part font-serif italic text-accent font-normal mt-1 md:mt-2">Entrepreneur & Créateur SAAS</span>
          </h1>

          {/* Indicators / Stats */}
          <div className="flex flex-wrap justify-center items-center gap-2.5 md:gap-6 font-mono text-xs md:text-sm text-ghost/70 mb-8 py-3 px-6 bg-graphite/40 border border-white/5 rounded-full max-w-3xl">
            <span className="hero-stat-item flex items-center gap-1.5">[⚡] Créateur Digital</span>
            <span className="hero-stat-item hidden md:inline text-accent">|</span>
            <span className="hero-stat-item flex items-center gap-1.5">[🚀] Ventes Digitales & Marketing</span>
            <span className="hero-stat-item hidden md:inline text-accent">|</span>
            <span className="hero-stat-item flex items-center gap-1.5">[🌍] Remote / Worldwide</span>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 hero-cta w-full sm:w-auto">
            <button 
              onClick={() => setContactModalOpen(true)}
              className="w-full sm:w-auto bg-accent hover:bg-accent/80 text-white font-semibold py-3.5 px-8 rounded-full transition-all duration-300 transform hover:scale-[1.03] shadow-[0_10px_25px_rgba(123,97,255,0.4)] flex items-center justify-center gap-2 text-sm md:text-base"
            >
              Me contacter
              <ArrowUpRight size={18} />
            </button>
            <a 
              href="#about" 
              className="w-full sm:w-auto bg-transparent border border-white/20 hover:border-accent/40 text-ghost py-3.5 px-8 rounded-full transition-all duration-300 flex items-center justify-center gap-2 hover:bg-white/5 text-sm md:text-base"
            >
              Découvrir mon profil
              <ArrowDown size={18} className="animate-bounce" />
            </a>
          </div>
        </div>

        {/* Bottom fading */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-primary to-transparent"></div>
      </section>

      {/* SECTION A PROPOS — "Le Manifeste Personnel" */}
      <section id="about" className="about-section mt-20 md:mt-32 py-20 md:py-24 px-6 bg-ghost text-graphite relative z-10 rounded-[2.5rem] md:rounded-[3rem] mx-2 md:mx-6 shadow-2xl">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Column Left: Title */}
          <div className="md:col-span-4 about-title">
            <h2 className="text-3xl md:text-6xl font-serif italic text-accent leading-none font-normal">
              À propos <br className="hidden md:inline" />
              de moi
            </h2>
            <div className="w-16 h-1 bg-accent mt-4 md:mt-6 hidden md:block"></div>
          </div>

          {/* Separator Line */}
          <div className="hidden md:block md:col-span-1 justify-self-center self-stretch w-[2px] bg-accent/20"></div>

          {/* Column Right: Description */}
          <div className="md:col-span-7 space-y-5 text-base md:text-lg font-normal leading-relaxed text-graphite/90 font-sans about-text">
            <p>
              Créateur digital profondément passionné par l'univers du numérique, j'ai forgé mes premières armes à travers la **vente de produits digitaux** (ebooks thématiques, formations ciblées et affiches graphiques). Ces expériences m'ont permis de comprendre les rouages fondamentaux de l'infoprenariat et du commerce en ligne.
            </p>
            <p className="border-l-4 border-accent pl-4 italic text-graphite font-serif text-lg md:text-xl">
              "L'avenir appartient à ceux qui savent concevoir des solutions technologiques et les connecter à leur marché cible."
            </p>
            <p>
              Aujourd'hui, je me concentre pleinement vers la **création d'applications logicielles SAAS** tout en développant une expertise pointue en **marketing digital**. Convaincu que l'apprentissage est une aventure continue, j'allie curiosité technique et vision business pour bâtir le web de demain.
            </p>
            <div className="pt-3 flex flex-wrap gap-2.5 font-mono text-xs md:text-sm">
              <span className="py-1 px-3 bg-primary/10 text-accent rounded-full border border-accent/20 font-semibold">#VisionSAAS</span>
              <span className="py-1 px-3 bg-primary/10 text-accent rounded-full border border-accent/20 font-semibold">#GrowthMarketing</span>
              <span className="py-1 px-3 bg-primary/10 text-accent rounded-full border border-accent/20 font-semibold">#ProduitsDigitaux</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION EXPERIENCE — "La Timeline Vivante" */}
      <section id="experience" className="py-20 md:py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="font-mono text-sm text-accent uppercase tracking-widest">[ Mon Parcours ]</span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-sans mt-2">La Timeline Vivante</h2>
            <p className="text-ghost/60 font-serif italic text-base md:text-lg mt-1">Des produits digitaux au développement d'outils interactifs</p>
          </div>

          <div className="experience-timeline relative border-l border-accent/30 ml-4 md:ml-0 md:before:absolute md:before:left-1/2 md:before:top-0 md:before:bottom-0 md:before:w-[1px] md:before:bg-accent/30">
            
            {/* Experience 1 */}
            <div className="experience-card relative mb-12 md:w-[45%] ml-8 md:ml-0 md:even:ml-auto md:odd:text-right group">
              {/* Pulse timeline dot */}
              <div className="absolute -left-[41px] md:left-auto md:group-odd:-right-[41px] md:group-even:-left-[41px] top-6 w-5 h-5 rounded-full bg-accent border-4 border-primary shadow-[0_0_10px_rgba(123,97,255,0.7)] group-hover:scale-125 transition-transform duration-300"></div>
              
              <div className="bg-graphite/50 border border-white/5 p-6 md:p-8 rounded-[2rem] shadow-xl hover:border-accent/30 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_10px_35px_rgba(123,97,255,0.05)] text-left md:group-odd:text-right">
                <span className="font-mono text-xs md:text-sm text-accent font-semibold block mb-1 md:mb-2">2022 - PRÉSENT</span>
                <h3 className="text-lg md:text-2xl font-bold font-sans">Créateur de Produits & Stratège Marketing</h3>
                <h4 className="text-ghost/60 font-medium font-sans text-xs md:text-sm mt-0.5">Activité Indépendante</h4>
                <p className="mt-3 text-ghost/70 leading-relaxed text-xs md:text-sm">
                  Création, publication et commercialisation d'ebooks éducatifs, de formations vidéo et d'affiches publicitaires. Gestion complète du cycle de vente : de la conception graphique à la mise en place de tunnels de vente automatisés.
                </p>
              </div>
            </div>

            {/* Experience 2 */}
            <div className="experience-card relative mb-12 md:w-[45%] ml-8 md:ml-0 md:even:ml-auto md:odd:text-right group">
              {/* Pulse timeline dot */}
              <div className="absolute -left-[41px] md:left-auto md:group-odd:-right-[41px] md:group-even:-left-[41px] top-6 w-5 h-5 rounded-full bg-accent border-4 border-primary shadow-[0_0_10px_rgba(123,97,255,0.7)] group-hover:scale-125 transition-transform duration-300"></div>
              
              <div className="bg-graphite/50 border border-white/5 p-6 md:p-8 rounded-[2rem] shadow-xl hover:border-accent/30 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_10px_35px_rgba(123,97,255,0.05)] text-left md:group-odd:text-right">
                <span className="font-mono text-xs md:text-sm text-accent font-semibold block mb-1 md:mb-2">2021 - 2023</span>
                <h3 className="text-lg md:text-2xl font-bold font-sans">Création de Contenu Digital</h3>
                <h4 className="text-ghost/60 font-medium font-sans text-xs md:text-sm mt-0.5">Réseaux Sociaux & Branding</h4>
                <p className="mt-3 text-ghost/70 leading-relaxed text-xs md:text-sm">
                  Conception de contenus visuels et éditoriaux à forte valeur ajoutée. Analyse de l'engagement des audiences, stratégies d'acquisition organique de prospects, et développement d'une identité de marque cohérente.
                </p>
              </div>
            </div>

            {/* Experience 3 */}
            <div className="experience-card relative mb-2 md:w-[45%] ml-8 md:ml-0 md:even:ml-auto md:odd:text-right group">
              {/* Pulse timeline dot */}
              <div className="absolute -left-[41px] md:left-auto md:group-odd:-right-[41px] md:group-even:-left-[41px] top-6 w-5 h-5 rounded-full bg-accent border-4 border-primary shadow-[0_0_10px_rgba(123,97,255,0.7)] group-hover:scale-125 transition-transform duration-300"></div>
              
              <div className="bg-graphite/50 border border-white/5 p-6 md:p-8 rounded-[2rem] shadow-xl hover:border-accent/30 transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_10px_35px_rgba(123,97,255,0.05)] text-left md:group-odd:text-right">
                <span className="font-mono text-xs md:text-sm text-accent font-semibold block mb-1 md:mb-2">2020 - 2022</span>
                <h3 className="text-lg md:text-2xl font-bold font-sans">Trading & Analyse de Marchés</h3>
                <h4 className="text-ghost/60 font-medium font-sans text-xs md:text-sm mt-0.5">Marchés Financiers (Forex & Crypto)</h4>
                <p className="mt-3 text-ghost/70 leading-relaxed text-xs md:text-sm">
                  Analyse technique approfondie des graphiques de prix, gestion rigoureuse du risque et des émotions, développement de plans de trading précis. Cette expérience a forgé un esprit analytique et une forte résilience.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION COMPETENCES — "Le Tableau de Bord" */}
      <section id="skills" className="py-20 md:py-24 px-6 bg-graphite/30 relative z-10 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="font-mono text-sm text-accent uppercase tracking-widest">[ Mes Outils ]</span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-sans mt-2">Le Tableau de Bord</h2>
            <p className="text-ghost/60 font-serif italic text-base md:text-lg mt-1">Mesure objective de mon savoir-faire digital</p>
          </div>

          {/* Grid pattern 2: circular gauges - 2 columns on mobile */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            
            {/* Skill 1: Landing Pages */}
            <div className="skill-card bg-graphite/60 border border-white/5 rounded-[2rem] p-5 md:p-6 flex flex-col items-center justify-between text-center hover:border-accent/40 transition-all duration-300">
              <span className="font-mono text-[10px] md:text-xs text-accent mb-3">[ TECH / DESIGN ]</span>
              <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                  <circle className="progress-circle text-accent" cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="238.7" strokeDashoffset="238.7" strokeLinecap="round" />
                </svg>
                <span className="skill-percent absolute font-mono text-sm md:text-base font-bold" data-target="85">0%</span>
              </div>
              <h3 className="font-bold text-sm md:text-base mb-1">Landing Pages</h3>
              <p className="text-[10px] md:text-xs text-ghost/60">Conception visuelle & UX orientée conversion.</p>
            </div>

            {/* Skill 2: Marketing Digital */}
            <div className="skill-card bg-graphite/60 border border-white/5 rounded-[2rem] p-5 md:p-6 flex flex-col items-center justify-between text-center hover:border-accent/40 transition-all duration-300">
              <span className="font-mono text-[10px] md:text-xs text-accent mb-3">[ STRATÉGIE ]</span>
              <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                  <circle className="progress-circle text-accent" cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="238.7" strokeDashoffset="238.7" strokeLinecap="round" />
                </svg>
                <span className="skill-percent absolute font-mono text-sm md:text-base font-bold" data-target="80">0%</span>
              </div>
              <h3 className="font-bold text-sm md:text-base mb-1">Marketing</h3>
              <p className="text-[10px] md:text-xs text-ghost/60">Acquisition de clients & tunnels de vente.</p>
            </div>

            {/* Skill 3: Esprit Entrepreneurial */}
            <div className="skill-card bg-graphite/60 border border-white/5 rounded-[2rem] p-5 md:p-6 flex flex-col items-center justify-between text-center hover:border-accent/40 transition-all duration-300">
              <span className="font-mono text-[10px] md:text-xs text-accent mb-3">[ SOFT SKILL ]</span>
              <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                  <circle className="progress-circle text-accent" cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="238.7" strokeDashoffset="238.7" strokeLinecap="round" />
                </svg>
                <span className="skill-percent absolute font-mono text-sm md:text-base font-bold" data-target="90">0%</span>
              </div>
              <h3 className="font-bold text-sm md:text-base mb-1">Entreprendre</h3>
              <p className="text-[10px] md:text-xs text-ghost/60">Autonomie, gestion de projet & vision produit.</p>
            </div>

            {/* Skill 4: Dev Web (Débutant) */}
            <div className="skill-card bg-graphite/60 border border-white/5 rounded-[2rem] p-5 md:p-6 flex flex-col items-center justify-between text-center hover:border-accent/40 transition-all duration-300">
              <span className="font-mono text-[10px] md:text-xs text-accent mb-3">[ TECH ]</span>
              <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                  <circle className="progress-circle text-accent" cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="238.7" strokeDashoffset="238.7" strokeLinecap="round" />
                </svg>
                <span className="skill-percent absolute font-mono text-sm md:text-base font-bold" data-target="45">0%</span>
              </div>
              <h3 className="font-bold text-sm md:text-base mb-1">Dev Web</h3>
              <p className="text-[10px] md:text-xs text-ghost/60">Bases solides en HTML, CSS, JS & React.</p>
            </div>

            {/* Skill 5: Capacité d'Apprentissage (Centré en bas sur mobile car col-span-2) */}
            <div className="skill-card bg-graphite/60 border border-white/5 rounded-[2rem] p-5 md:p-6 flex flex-col items-center justify-between text-center hover:border-accent/40 transition-all duration-300 col-span-2 md:col-span-1">
              <span className="font-mono text-[10px] md:text-xs text-accent mb-3">[ VITESSE ]</span>
              <div className="relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="48" cy="48" r="38" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                  <circle className="progress-circle text-accent" cx="48" cy="48" r="38" stroke="currentColor" strokeWidth="6" fill="transparent" strokeDasharray="238.7" strokeDashoffset="238.7" strokeLinecap="round" />
                </svg>
                <span className="skill-percent absolute font-mono text-sm md:text-base font-bold" data-target="95">0%</span>
              </div>
              <h3 className="font-bold text-sm md:text-base mb-1">Apprendre</h3>
              <p className="text-[10px] md:text-xs text-ghost/60">Assimilation ultra rapide de nouveaux concepts.</p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION FORMATION — "Les Fondations" */}
      <section id="education" className="education-section py-20 md:py-24 px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="font-mono text-sm text-accent uppercase tracking-widest">[ Apprentissages ]</span>
            <h2 className="text-3xl md:text-5xl font-extrabold font-sans mt-2">Les Fondations</h2>
            <p className="text-ghost/60 font-serif italic text-base md:text-lg mt-1">Cultiver l'excellence de manière autonome</p>
          </div>

          <div className="space-y-4 md:space-y-6">
            
            {/* Formation 1 */}
            <div className="education-card bg-graphite/40 border border-white/5 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 hover:border-accent/30 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] md:text-xs text-accent block mb-1">[ PROGRAMME SAAS & ARCHITECTURE ]</span>
                <h3 className="text-lg md:text-2xl font-bold font-sans">Ingénierie Logicielle & Auto-formation</h3>
                <p className="text-ghost/70 font-sans text-xs md:text-sm mt-1.5 leading-relaxed">
                  Apprentissage intensif en autodidacte des technologies du web moderne. Maîtrise des standards du frontend (HTML, CSS, JavaScript, React) et des bases de données/API pour structurer et lancer des projets de logiciels SAAS autonomes.
                </p>
              </div>
              <div className="font-mono text-xs md:text-base font-semibold py-1.5 px-4 bg-accent/10 text-accent rounded-full border border-accent/20 self-start md:self-auto shrink-0">
                2024 - PRÉSENT
              </div>
            </div>

            {/* Formation 2 */}
            <div className="education-card bg-graphite/40 border border-white/5 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 hover:border-accent/30 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] md:text-xs text-accent block mb-1">[ STRATÉGIE COMMERCIALE ]</span>
                <h3 className="text-lg md:text-2xl font-bold font-sans">E-commerce & Web Marketing Stratégique</h3>
                <p className="text-ghost/70 font-sans text-xs md:text-sm mt-1.5 leading-relaxed">
                  Apprentissage du marketing à la performance : copywriting pour pages de capture (landing pages), création de tunnels de vente optimisés, techniques d'emailing et gestion de campagnes de publicité payante (Facebook & TikTok Ads).
                </p>
              </div>
              <div className="font-mono text-xs md:text-base font-semibold py-1.5 px-4 bg-accent/10 text-accent rounded-full border border-accent/20 self-start md:self-auto shrink-0">
                2021 - 2023
              </div>
            </div>

            {/* Formation 3 */}
            <div className="education-card bg-graphite/40 border border-white/5 rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 hover:border-accent/30 transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] md:text-xs text-accent block mb-1">[ FONDATIONS BUSINESS ]</span>
                <h3 className="text-lg md:text-2xl font-bold font-sans">Gestion de Projet Commercial & Économie</h3>
                <p className="text-ghost/70 font-sans text-xs md:text-sm mt-1.5 leading-relaxed">
                  Étude autonome des marchés de capitaux, bases du trading financier, gestion de trésorerie et développement de la vente directe de produits numériques (ebooks, ressources éducatives, designs d'affiches).
                </p>
              </div>
              <div className="font-mono text-xs md:text-base font-semibold py-1.5 px-4 bg-accent/10 text-accent rounded-full border border-accent/20 self-start md:self-auto shrink-0">
                2019 - 2021
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION CONTACT — "Le Pont" */}
      <section id="contact" className="contact-section py-16 md:py-20 px-6 bg-accent text-white relative z-10 rounded-t-[2.5rem] md:rounded-t-[4rem] shadow-[0_-20px_50px_rgba(123,97,255,0.2)]">
        <div className="max-w-4xl mx-auto text-center">
          
          <span className="font-mono text-sm text-white/70 uppercase tracking-widest animate-pulse">[ Me Joindre ]</span>
          
          <h2 className="text-3xl md:text-7xl font-serif italic font-normal text-white mt-2 mb-4 leading-none">
            Travaillons <br />
            ensemble
          </h2>

          <p className="text-base md:text-lg text-white/80 max-w-2xl mx-auto mb-6 font-sans font-normal leading-relaxed">
            Vous avez un projet SAAS à lancer, besoin d'une stratégie d'acquisition digitale performante, ou envie d'échanger sur le web de demain ? Écrivez-moi dès aujourd'hui.
          </p>

          {/* Social links grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-8">
            
            {/* Email link */}
            <a 
              href="mailto:seydou.kabore@example.com" 
              className="contact-item bg-white/10 hover:bg-white/20 p-4 md:p-5 rounded-[2rem] border border-white/10 hover:scale-[1.03] transition-all duration-300 flex flex-col items-center gap-2"
            >
              <div className="p-2 bg-white/10 rounded-full">
                <Mail size={18} />
              </div>
              <span className="font-mono text-[10px] md:text-xs text-white/70">[ Email direct ]</span>
              <span className="font-semibold text-xs md:text-sm break-all">seydou.kabore@example.com</span>
            </a>

            {/* LinkedIn link */}
            <a 
              href="https://linkedin.com/in/seydou-kabore-placeholder" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-item bg-white/10 hover:bg-white/20 p-4 md:p-5 rounded-[2rem] border border-white/10 hover:scale-[1.03] transition-all duration-300 flex flex-col items-center gap-2"
            >
              <div className="p-2 bg-white/10 rounded-full">
                <Linkedin size={18} />
              </div>
              <span className="font-mono text-[10px] md:text-xs text-white/70">[ Réseau Pro ]</span>
              <span className="font-semibold text-xs md:text-sm">Seydou Kaboré</span>
            </a>

            {/* GitHub link */}
            <a 
              href="https://github.com/seydou-kabore-placeholder" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="contact-item bg-white/10 hover:bg-white/20 p-4 md:p-5 rounded-[2rem] border border-white/10 hover:scale-[1.03] transition-all duration-300 flex flex-col items-center gap-2"
            >
              <div className="p-2 bg-white/10 rounded-full">
                <Github size={18} />
              </div>
              <span className="font-mono text-[10px] md:text-xs text-white/70">[ Code & SAAS ]</span>
              <span className="font-semibold text-xs md:text-sm">github.com/seydou-k</span>
            </a>

          </div>

          <div className="flex justify-center">
            <button 
              onClick={() => setContactModalOpen(true)}
              className="w-full sm:w-auto bg-white text-accent hover:bg-white/90 font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-[1.03] shadow-lg flex items-center justify-center gap-2 text-sm md:text-base"
            >
              Lancer la conversation
              <ArrowUpRight size={16} />
            </button>
          </div>

        </div>
      </section>

      {/* PIED DE PAGE & STATUS SYSTEM */}
      <footer className="bg-primary/95 text-ghost/40 py-10 px-6 border-t border-white/5 relative z-10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs md:text-sm font-mono">
          <div className="flex flex-col md:items-start items-center gap-1">
            <span className="font-bold text-ghost/70">Seydou Kaboré — CV en Ligne</span>
            <span>Fait avec le vibe coding • © 2026</span>
          </div>

          <div className="flex items-center gap-2 bg-graphite/40 border border-white/5 py-2 px-4 rounded-full">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#10B981]"></span>
            </span>
            <span>Status: EN LIGNE (Disponible)</span>
          </div>
        </div>
      </footer>

      {/* CONTACT POP-UP MODAL */}
      {contactModalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div 
            onClick={() => setContactModalOpen(false)}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
          ></div>
          
          {/* Modal Container */}
          <div className="relative w-full max-w-lg bg-graphite border border-accent/30 rounded-[2.5rem] p-6 md:p-8 shadow-[0_0_55px_rgba(123,97,255,0.25)] z-10 animate-fade-in my-auto">
            {/* Close Button */}
            <button 
              onClick={() => setContactModalOpen(false)}
              className="absolute top-5 right-5 text-ghost/70 hover:text-accent transition-colors duration-200"
            >
              <X size={24} />
            </button>
            
            <div className="mb-6">
              <span className="font-mono text-xs text-accent uppercase tracking-widest">[ Formulaire de Contact ]</span>
              <h3 className="text-2xl md:text-3xl font-bold font-sans mt-1">Envoyez-moi un message</h3>
              <p className="text-ghost/60 text-xs md:text-sm mt-1">Le formulaire préparera un email direct prêt à être envoyé depuis votre client.</p>
            </div>
            
            {formSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center text-accent animate-bounce">
                  <Send size={28} />
                </div>
                <h4 className="text-xl font-bold font-sans text-ghost">Email préparé avec succès !</h4>
                <p className="text-xs md:text-sm text-ghost/70 max-w-sm">
                  Votre application de messagerie s'est ouverte avec les informations pré-remplies. Envoyez-le pour me contacter !
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="block font-mono text-xs text-ghost/70 mb-1.5">Nom complet</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Votre nom" 
                    className="w-full bg-primary/60 border border-white/10 focus:border-accent rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label className="block font-mono text-xs text-ghost/70 mb-1.5">Votre adresse email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="votre.email@exemple.com" 
                    className="w-full bg-primary/60 border border-white/10 focus:border-accent rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label className="block font-mono text-xs text-ghost/70 mb-1.5">Sujet de votre requête</label>
                  <input 
                    type="text" 
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Ex: Projet SAAS, Partenariat..." 
                    className="w-full bg-primary/60 border border-white/10 focus:border-accent rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label className="block font-mono text-xs text-ghost/70 mb-1.5">Votre message</label>
                  <textarea 
                    name="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Décrivez votre projet ou votre demande..." 
                    className="w-full bg-primary/60 border border-white/10 focus:border-accent rounded-xl px-4 py-2.5 text-sm outline-none transition-colors duration-200 resize-none"
                  ></textarea>
                </div>
                
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button 
                    type="submit"
                    className="w-full sm:w-auto flex-1 bg-accent hover:bg-accent/80 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_15px_rgba(123,97,255,0.3)] transform hover:scale-[1.02]"
                  >
                    <Send size={16} />
                    Envoyer le message
                  </button>
                  <button 
                    type="button"
                    onClick={() => setContactModalOpen(false)}
                    className="w-full sm:w-auto bg-transparent border border-white/20 hover:bg-white/5 text-ghost/80 py-3 px-6 rounded-full transition-colors duration-200 text-center"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
