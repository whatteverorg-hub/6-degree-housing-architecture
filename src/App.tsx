import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, 
  Phone, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  Compass, 
  Layers, 
  Maximize2, 
  Send,
  ExternalLink
} from 'lucide-react';

// --- CURATED HIGH-RESOLUTION ARCHITECTURAL PHOTOGRAPHY ---
const IMAGES = {
  hero: "./images/hero-editorial.webp", // Original editorial architectural hero artwork
  intro: "./images/project-1.jpg", // Raw concrete, glass and water reflection
  arch: "./images/project-2.jpg", // Modern Villa
  interiors: "./images/project-3.jpg", // Minimalist luxury living
  construction: "./images/project-6.jpg", // Monolithic formwork & concrete
  planning: "./images/project-4.jpg", // Open courtyards & natural light
  projects: [
    {
      id: "living-room",
      title: "A Living Space in Teal",
      category: "Interior Design",
      image: "./images/project-1.jpg",
      aspect: "aspect-[4/3]",
      description: "A welcoming living room pairing warm timber details, generous daylight and a relaxed, colourful seating arrangement."
    },
    {
      id: "muthu-complex",
      title: "Muthu Complex",
      category: "Architecture",
      image: "./images/project-2.jpg",
      aspect: "aspect-[4/5]",
      description: "A contemporary multi-level building with a clean geometric facade, warm cladding and planted balcony details."
    },
    {
      id: "classic-living",
      title: "Classic Family Living",
      category: "Interior Design",
      image: "./images/project-3.jpg",
      aspect: "aspect-[4/3]",
      description: "A bright family living room with warm wood finishes, patterned surfaces and a comfortable conversation layout."
    },
    {
      id: "terrace-residence",
      title: "Terrace Residence",
      category: "Residential Architecture",
      image: "./images/project-4.jpg",
      aspect: "aspect-[4/3]",
      description: "A modern residence with open terraces, glass railings and layered geometric forms."
    },
    {
      id: "bedroom-suite",
      title: "Warm Wood Bedroom",
      category: "Interior Design",
      image: "./images/project-5.jpg",
      aspect: "aspect-[4/3]",
      description: "A coordinated bedroom interior using warm wood tones, integrated storage and a clean entertainment wall."
    },
    {
      id: "white-residence",
      title: "Contemporary White Residence",
      category: "Residential Architecture",
      image: "./images/project-6.jpg",
      aspect: "aspect-[4/3]",
      description: "A modern home with strong horizontal lines, a prominent balcony and a restrained monochrome palette."
    },
    {
      id: "modern-villa",
      title: "Modern Villa",
      category: "Residential Architecture",
      image: "./images/project-7.jpg",
      aspect: "aspect-[4/3]",
      description: "A contemporary villa composition combining bold volumes, contrasting materials and generous glazing."
    }
  ]
};

// --- WHATSAPP ICON COMPONENT ---
const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="currentColor"
  >
    <path d="M17.472 14.382c-.301-.15-1.78-.879-2.056-.98-.276-.1-.477-.15-.678.15-.2.302-.78 0.98-.956 1.181-.176.2-.351.226-.653.075-.301-.15-1.272-.469-2.424-1.496-.897-.799-1.503-1.787-1.68-2.088-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.151-.176.201-.301.301-.502.101-.2.05-.377-.025-.527-.075-.15-.678-1.634-.93-2.236-.245-.588-.495-.508-.679-.518l-.578-.01c-.201 0-.527.076-.803.377-.276.301-1.055 1.03-1.055 2.512 0 1.482 1.08 2.912 1.23 3.113.151.201 2.126 3.246 5.152 4.553.72.311 1.282.497 1.721.637.723.23 1.381.197 1.902.12.58-.087 1.78-.728 2.032-1.431.251-.703.251-1.306.176-1.431-.076-.126-.277-.201-.578-.352zM12.04 2C6.516 2 2.028 6.488 2.028 12.012c0 1.954.562 3.778 1.536 5.324L2 22.181l4.98-1.505c1.483.89 3.217 1.396 5.06 1.396 5.524 0 10.012-4.488 10.012-10.012C22.052 6.488 17.564 2 12.04 2zm0 18.286c-1.644 0-3.178-.475-4.481-1.298l-.322-.202-2.964.897.91-2.89-.221-.353c-.917-1.464-1.402-3.17-1.402-4.928 0-4.685 3.811-8.496 8.496-8.496 4.685 0 8.496 3.811 8.496 8.496 0 4.685-3.811 8.496-8.496 8.496z" />
  </svg>
);

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof IMAGES.projects[0] | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Architecture & Construction',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    const message = [
      "Hello 6 Degree, I would like to discuss a project.",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Email: ${formData.email || "Not provided"}`,
      `Service: ${formData.service}`,
      `Project details: ${formData.message || "Not provided"}`
    ].join("\\n");
    window.open(`https://wa.me/919003084340?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setFormSubmitted(true);
  };

  const projectCategories = ["All", "Architecture", "Residential Architecture", "Interior Design"];
  
  const filteredProjects = activeFilter === "All" 
    ? IMAGES.projects 
    : IMAGES.projects.filter(p => p.category === activeFilter);

  return (
    <div className="bg-[#F3F0E9] text-[#20211F] font-sans selection:bg-[#777B68] selection:text-white min-h-screen relative antialiased">
      
      {/* Editorial Google Fonts Stylesheet */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap');
        
        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        .smooth-scroll {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* =========================================================================
          2. HEADER & NAVIGATION (Sticky, Minimal, Strict Top-Right Contact Info)
          ========================================================================= */}
      <header 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-[#F3F0E9]/95 backdrop-blur-md py-4 shadow-sm border-b border-[#D8D3C9]/70' 
            : 'bg-[#F3F0E9]/90 backdrop-blur-md py-5 border-b border-[#D8D3C9]/70'
        }`}
      >
        <div className="max-w-[1520px] mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Brand Logo Left */}
          <a href="#" className="flex flex-col group text-left">
            <span className="text-2xl md:text-3xl font-serif tracking-tight font-semibold text-[#20211F] group-hover:text-[#777B68] transition-colors leading-none">
              6° DEGREE
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.28em] uppercase text-[#777B68] mt-1.5 font-medium">
              Housing & Architecture
            </span>
          </a>

          {/* Center Navigation - Desktop */}
          <nav className="hidden lg:flex items-center gap-9 text-[12px] font-medium tracking-[0.16em] uppercase text-[#20211F]/80">
            {['Home', 'About', 'Architecture', 'Interiors', 'Projects', 'Contact'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="relative py-1 hover:text-[#20211F] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#20211F] hover:after:w-full after:transition-all after:duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right Header Actions: PHONE & WHATSAPP (MANDATORY TOP RIGHT DESKTOP) */}
          <div className="hidden sm:flex items-center gap-5">
            <a 
              href="tel:+919003084340" 
              className="text-xs md:text-sm font-semibold tracking-wider text-[#20211F] hover:text-[#777B68] transition-colors flex items-center gap-2"
              title="Call 6 Degree Studio"
            >
              <Phone className="w-3.5 h-3.5 text-[#777B68]" />
              <span>+91 90030 84340</span>
            </a>

            <a 
              href="https://wa.me/919003084340"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#20211F] hover:bg-[#777B68] text-[#F3F0E9] text-[11px] uppercase tracking-[0.14em] font-medium px-4 py-2.5 transition-all duration-300 shadow-sm"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile Right Quick Action & Menu Button */}
          <div className="flex sm:hidden items-center gap-3">
            <a 
              href="https://wa.me/919003084340"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-2 bg-[#20211F] text-white rounded-none"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>

            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#20211F] focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F3F0E9] border-b border-[#D8D3C9] px-6 py-8 animate-fadeIn">
            <nav className="flex flex-col gap-5 text-sm uppercase tracking-widest font-medium">
              {['Home', 'About', 'Architecture', 'Interiors', 'Projects', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 text-[#20211F] border-b border-[#D8D3C9]/40 flex justify-between items-center"
                >
                  <span>{item}</span>
                  <ChevronRight className="w-4 h-4 text-[#777B68]" />
                </a>
              ))}
            </nav>
            <div className="mt-8 pt-6 border-t border-[#D8D3C9] flex flex-col gap-4">
              <a 
                href="tel:+919003084340" 
                className="flex items-center gap-3 text-sm font-semibold text-[#20211F]"
              >
                <Phone className="w-4 h-4 text-[#777B68]" />
                <span>+91 90030 84340</span>
              </a>
              <a 
                href="https://wa.me/919003084340" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full text-center bg-[#20211F] text-white py-3 uppercase tracking-wider text-xs font-medium flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </header>


      {/* =========================================================================
          3. HERO SECTION (Cinematic, Asymmetrical, Unforgettable)
          ========================================================================= */}
      <section id="home" className="relative min-h-screen flex items-end pt-28 pb-16 md:pb-24 px-6 md:px-12 overflow-hidden border-b border-[#D8D3C9]">
        {/* Architectural Background with Subtle Vignette */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Contemporary Architectural Residence in Erode" 
            className="w-full h-full object-cover object-center scale-105 animate-subtleZoom transition-transform duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141512]/65 via-[#141512]/35 to-[#141512]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141512]/75 via-transparent to-[#141512]/10" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-[1520px] mx-auto w-full text-white">
          
          {/* Editorial Top Indicators */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-6 mb-8 text-[11px] tracking-[0.24em] uppercase font-sans text-stone-200">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#777B68] animate-pulse"></span>
              <span>ERODE, TAMIL NADU, INDIA</span>

            </div>
            <div className="hidden sm:block text-stone-300">
              ARCHITECTURE / INTERIORS / CONSTRUCTION
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            {/* Massive Serif Headline */}
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-6xl md:text-7xl xl:text-8xl font-serif font-light leading-[1.03] tracking-tight max-w-4xl">
                Spaces That <span className="italic font-normal">Shape</span> The Way You Live.
              </h1>
            </div>

            {/* Supporting Copy & Action Buttons */}
            <div className="lg:col-span-4 flex flex-col justify-end gap-6 text-stone-200">
              <p className="text-sm md:text-base font-light leading-relaxed text-stone-200/90 max-w-md">
                Thoughtfully designed architecture. Timeless interiors. Homes built around your vision with uncompromised engineering and structural honesty.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a 
                  href="#projects" 
                  className="bg-[#F3F0E9] hover:bg-[#777B68] text-[#20211F] hover:text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300 flex items-center gap-2"
                >
                  <span>Explore Our Work</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a 
                  href="#contact" 
                  className="border border-white/40 hover:border-white text-white hover:bg-white/10 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300"
                >
                  Let's Discuss
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Editorial Accent Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 mt-12 border-t border-white/15 text-[11px] tracking-widest uppercase text-stone-300/80">
            <div>
              <span className="block text-[10px] text-stone-400">PRACTICE</span>
              <span className="font-medium text-white">Full-Service Studio</span>
            </div>
            <div>
              <span className="block text-[10px] text-stone-400">SIGNATURE STYLE</span>
              <span className="font-medium text-white">Warm Contemporary</span>
            </div>
            <div>
              <span className="block text-[10px] text-stone-400">PRECISION</span>
              <span className="font-medium text-white">Turnkey Execution</span>
            </div>
            <div className="text-right sm:text-left">
              <span className="block text-[10px] text-stone-400">GOOGLE REVIEWS</span>
              <span className="font-medium text-white flex items-center gap-1 sm:justify-start justify-end">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400 inline" /> 4.9 / 5.0 Rating
              </span>
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          4. INTRODUCTION SECTION (Asymmetrical Swiss Layout)
          ========================================================================= */}
      <section id="about" className="py-24 md:py-36 px-6 md:px-12 max-w-[1520px] mx-auto border-b border-[#D8D3C9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Architectural Photo with Editorial Inset */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative overflow-hidden aspect-[4/5] bg-[#D8D3C9]">
              <img 
                src={IMAGES.intro} 
                alt="Architectural Materiality and Lighting" 
                className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-700 ease-out"
                loading="lazy"
              />
            </div>
            {/* Fine coordinate badge */}
            <div className="absolute -bottom-6 -right-4 md:-bottom-8 md:-right-8 bg-[#20211F] text-[#F3F0E9] p-6 max-w-xs shadow-xl hidden sm:block">
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#777B68] block mb-1">01 / PHILOSOPHY</span>
              <p className="text-xs font-serif italic leading-relaxed">
                "Architecture must articulate silence, daylight, and regional soil before it introduces ornamentation."
              </p>
            </div>
          </div>

          {/* Right Column: High Typography & Purpose */}
          <div className="lg:col-span-7 flex flex-col justify-center order-1 lg:order-2 lg:pl-6">
            <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#777B68] mb-4">
              <span>01. FOUNDATION & VISION</span>
              <span className="w-12 h-[1px] bg-[#777B68]"></span>
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif leading-[1.1] text-[#20211F] mb-8 font-light">
              Beyond Buildings. <br className="hidden md:block"/>
              <span className="italic font-normal">We Create Experiences.</span>
            </h2>

            <div className="space-y-6 text-[#20211F]/80 text-base md:text-lg leading-relaxed font-light max-w-2xl">
              <p>
                At <strong>6 Degree – Housing & Architecture</strong>, we reject the notion of generic dwellings. Based out of Erode, Tamil Nadu, we operate at the intersection of architectural discipline, structural engineering precision, and bespoke interior styling.
              </p>
              <p className="text-sm md:text-base text-[#20211F]/70">
                Every project begins with a deep inquiry into how air circulates, how afternoon light cascades against raw textures, and how your daily rituals unfold. We govern the entire spectrum—from initial land contouring and spatial schematics to concrete casting and artisanal joinery.
              </p>
            </div>

            {/* Editorial Stats Strip */}
            <div className="grid grid-cols-3 gap-6 pt-10 mt-10 border-t border-[#D8D3C9]">
              <div>
                <span className="block text-3xl md:text-4xl font-serif text-[#20211F]">100%</span>
                <span className="text-[11px] uppercase tracking-wider text-[#777B68] mt-1 block">Custom Designed</span>
              </div>
              <div>
                <span className="block text-3xl md:text-4xl font-serif text-[#20211F]">4.9★</span>
                <span className="text-[11px] uppercase tracking-wider text-[#777B68] mt-1 block">Google Verified</span>
              </div>
              <div>
                <span className="block text-3xl md:text-4xl font-serif text-[#20211F]">Erode</span>
                <span className="text-[11px] uppercase tracking-wider text-[#777B68] mt-1 block">Native Rooted</span>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          5. OUR EXPERTISE (Unconventional 4-Column Editorial Matrix)
          ========================================================================= */}
      <section id="architecture" className="py-24 md:py-36 px-6 md:px-12 max-w-[1520px] mx-auto border-b border-[#D8D3C9]">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#777B68] block mb-2">
              02. CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#20211F]">
              Disciplinary Expertise
            </h2>
          </div>
          <p className="text-sm text-[#20211F]/70 max-w-md font-light">
            Unified design-to-build solutions delivering cohesion across volumetric form, interior ergonomics, and construction craft.
          </p>
        </div>

        {/* 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-[#D8D3C9]">
          
          {/* 01 Architecture */}
          <div className="border-r border-b border-[#D8D3C9] p-8 md:p-10 flex flex-col justify-between group hover:bg-[#20211F] hover:text-[#F3F0E9] transition-all duration-500">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl font-serif text-[#777B68] group-hover:text-stone-400 transition-colors">01</span>
                <Compass className="w-5 h-5 text-[#777B68] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-medium uppercase tracking-wider mb-4">
                Architecture
              </h3>
              <p className="text-sm leading-relaxed text-[#20211F]/70 group-hover:text-stone-300 font-light mb-8 transition-colors">
                Contemporary residential architecture, spatial planning, volumetric massing, and innovative building envelopes engineered for Tamil Nadu's climate.
              </p>
            </div>
            <div className="overflow-hidden aspect-video bg-stone-300/30">
              <img 
                src={IMAGES.arch} 
                alt="Architecture Service" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </div>

          {/* 02 Interior Design */}
          <div id="interiors" className="border-r border-b border-[#D8D3C9] p-8 md:p-10 flex flex-col justify-between group hover:bg-[#20211F] hover:text-[#F3F0E9] transition-all duration-500">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl font-serif text-[#777B68] group-hover:text-stone-400 transition-colors">02</span>
                <Layers className="w-5 h-5 text-[#777B68] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-medium uppercase tracking-wider mb-4">
                Interior Design
              </h3>
              <p className="text-sm leading-relaxed text-[#20211F]/70 group-hover:text-stone-300 font-light mb-8 transition-colors">
                Beautifully curated interior environments that merge tactile natural finishes, bespoke furniture systems, and bespoke architectural luminaire planning.
              </p>
            </div>
            <div className="overflow-hidden aspect-video bg-stone-300/30">
              <img 
                src={IMAGES.interiors} 
                alt="Interior Design Service" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </div>

          {/* 03 Housing & Construction */}
          <div className="border-r border-b border-[#D8D3C9] p-8 md:p-10 flex flex-col justify-between group hover:bg-[#20211F] hover:text-[#F3F0E9] transition-all duration-500">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl font-serif text-[#777B68] group-hover:text-stone-400 transition-colors">03</span>
                <Maximize2 className="w-5 h-5 text-[#777B68] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-medium uppercase tracking-wider mb-4">
                Housing & Construction
              </h3>
              <p className="text-sm leading-relaxed text-[#20211F]/70 group-hover:text-stone-300 font-light mb-8 transition-colors">
                Thoughtful turnkey construction solutions with rigorous material vetting, on-site structural oversight, and uncompromising waterproofing standards.
              </p>
            </div>
            <div className="overflow-hidden aspect-video bg-stone-300/30">
              <img 
                src={IMAGES.construction} 
                alt="Construction Service" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </div>

          {/* 04 Space Planning */}
          <div className="border-r border-b border-[#D8D3C9] p-8 md:p-10 flex flex-col justify-between group hover:bg-[#20211F] hover:text-[#F3F0E9] transition-all duration-500">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl font-serif text-[#777B68] group-hover:text-stone-400 transition-colors">04</span>
                <Compass className="w-5 h-5 text-[#777B68] group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-serif font-medium uppercase tracking-wider mb-4">
                Space Planning
              </h3>
              <p className="text-sm leading-relaxed text-[#20211F]/70 group-hover:text-stone-300 font-light mb-8 transition-colors">
                Intelligent circulation corridors and floor layout configurations that maximize usable carpet area, privacy zones, and unobstructed daylighting.
              </p>
            </div>
            <div className="overflow-hidden aspect-video bg-stone-300/30">
              <img 
                src={IMAGES.planning} 
                alt="Space Planning Service" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          6. SIGNATURE PROJECTS (Masonry-Style Editorial Portfolio)
          ========================================================================= */}
      <section id="projects" className="py-24 md:py-36 px-6 md:px-12 max-w-[1520px] mx-auto border-b border-[#D8D3C9]">
        
        {/* Header and Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#777B68] block mb-2">
              03. SELECTED WORKS
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#20211F]">
              Signature Portfolio
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 text-xs">
            {projectCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 uppercase tracking-wider text-[11px] transition-all duration-300 ${
                  activeFilter === cat 
                    ? 'bg-[#20211F] text-[#F3F0E9] font-medium' 
                    : 'bg-[#D8D3C9]/40 hover:bg-[#D8D3C9] text-[#20211F]/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetrical Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredProjects.map((project, index) => (
            <div 
              key={project.id} 
              className={`group cursor-pointer flex flex-col justify-between ${
                index % 3 === 1 ? 'md:translate-y-8' : ''
              }`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden bg-stone-200 mb-5">
                <div className={`${project.aspect} w-full overflow-hidden`}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-[#20211F]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="bg-[#F3F0E9] text-[#20211F] text-[10px] uppercase tracking-widest font-semibold px-3 py-1.5 flex items-center gap-1.5">
                    View Project <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Project Meta Information */}
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#777B68] mb-1.5">
                  <span>{project.category}</span>
                </div>
                <h3 className="text-2xl font-serif text-[#20211F] group-hover:text-[#777B68] transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-xs text-[#20211F]/70 font-light leading-relaxed line-clamp-2">
                  {project.description}
                </p>
                
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Project Detail Lightbox Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-[#20211F]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-10 animate-fadeIn">
          <div className="bg-[#F3F0E9] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-10 bg-[#20211F] text-white p-2 hover:bg-[#777B68] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/9] w-full bg-stone-300 overflow-hidden">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 md:p-12">
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#777B68] mb-2">
                {selectedProject.category}
              </div>
              <h3 className="text-3xl md:text-4xl font-serif text-[#20211F] mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-base text-[#20211F]/80 font-light leading-relaxed mb-6">
                {selectedProject.description}
              </p>
              
              <div className="pt-6 border-t border-[#D8D3C9] text-xs uppercase tracking-wider">
                <span className="text-[#777B68] block text-[10px]">Project category</span>
                <span className="font-semibold text-[#20211F]">{selectedProject.category}</span>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D8D3C9] flex gap-4">
                <a 
                  href="https://wa.me/919003084340"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#20211F] text-white px-6 py-3 text-xs uppercase tracking-widest font-medium flex items-center gap-2 hover:bg-[#777B68] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" /> Inquire About Similar Projects
                </a>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* =========================================================================
          7. DESIGN PHILOSOPHY (Dramatic Deep Charcoal Section)
          ========================================================================= */}
      <section className="bg-[#20211F] text-[#F3F0E9] py-28 md:py-40 px-6 md:px-12 border-b border-[#343532]">
        <div className="max-w-[1520px] mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
            <span className="text-[11px] font-mono tracking-[0.28em] uppercase text-[#777B68] block mb-4">
              04. ETHOS & MANIFESTO
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-light leading-[1.12]">
              "Good Design Is Not Just Seen. <br className="hidden sm:block"/>
              <span className="italic font-normal text-stone-300">It Is Experienced."</span>
            </h2>
            <div className="w-16 h-[1px] bg-[#777B68] mx-auto mt-8"></div>
          </div>

          {/* 3 Principles in Monochromatic Precision */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 border-t border-white/10 pt-16">
            
            {/* Principle 1 */}
            <div className="flex flex-col">
              <span className="text-xs font-mono text-[#777B68] mb-4">PRINCIPLE // 01</span>
              <h3 className="text-2xl font-serif text-white mb-4">
                Purpose Before Form
              </h3>
              <p className="text-stone-400 font-light text-sm md:text-base leading-relaxed">
                A building's aesthetic integrity must be an authentic outgrowth of its environmental role, daily occupant movement, and structural necessity rather than superficial decoration.
              </p>
            </div>

            {/* Principle 2 */}
            <div className="flex flex-col">
              <span className="text-xs font-mono text-[#777B68] mb-4">PRINCIPLE // 02</span>
              <h3 className="text-2xl font-serif text-white mb-4">
                Beauty In Simplicity
              </h3>
              <p className="text-stone-400 font-light text-sm md:text-base leading-relaxed">
                By purging extraneous clutter and visual noise, we allow raw concrete, rich timber grains, natural sunlight, and deep shadows to establish an aura of tranquility.
              </p>
            </div>

            {/* Principle 3 */}
            <div className="flex flex-col">
              <span className="text-xs font-mono text-[#777B68] mb-4">PRINCIPLE // 03</span>
              <h3 className="text-2xl font-serif text-white mb-4">
                Precision In Every Detail
              </h3>
              <p className="text-stone-400 font-light text-sm md:text-base leading-relaxed">
                From 3mm joinery reveals in custom teak cabinetry to the exact slope of rainwater drainage channels, true architectural luxury is forged through millimeters.
              </p>
            </div>

          </div>

          {/* Architectural Quote Band */}
          <div className="mt-20 pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-stone-400 text-xs font-light tracking-wider">
            <span>6 DEGREE ARCHITECTURAL STUDIO — ERODE</span>
            <span className="text-center md:text-right">RESIDENTIAL ARCHITECTURE • INTERIOR CRAFT • TURNKEY CONSTRUCTION</span>
          </div>

        </div>
      </section>


      {/* =========================================================================
          8. WHY 6 DEGREE (High Editorial Distinctions)
          ========================================================================= */}
      <section className="py-24 md:py-36 px-6 md:px-12 max-w-[1520px] mx-auto border-b border-[#D8D3C9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          <div className="lg:col-span-5">
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#777B68] block mb-2">
              05. STUDIO ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif font-light text-[#20211F] mb-6">
              Why Discerning Homeowners Partner With 6 Degree
            </h2>
            <p className="text-[#20211F]/70 text-base font-light leading-relaxed mb-8">
              We bridge the traditional divide between visionary architecture studios and practical on-ground contractors. With us, your project is not lost in translation.
            </p>

            <div className="p-8 bg-[#D8D3C9]/40 border-l-2 border-[#777B68]">
              <span className="text-[11px] uppercase tracking-widest text-[#777B68] block mb-1">OUR COMMITMENT</span>
              <p className="text-sm font-serif italic text-[#20211F]">
                "Every residential commission is taken with strict capacity constraints, ensuring principal architect oversight from groundbreaking to key handover."
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
            
            <div className="border-t border-[#20211F]/20 pt-6">
              <span className="text-xs font-mono text-[#777B68] block mb-2">01 / THINKING</span>
              <h4 className="text-xl font-serif text-[#20211F] mb-2">Creative Architectural Thinking</h4>
              <p className="text-xs md:text-sm text-[#20211F]/70 font-light leading-relaxed">
                Innovative massing layouts that convert awkward plot shapes and orientation challenges into dramatic focal points and private green pockets.
              </p>
            </div>

            <div className="border-t border-[#20211F]/20 pt-6">
              <span className="text-xs font-mono text-[#777B68] block mb-2">02 / PEDIGREE</span>
              <h4 className="text-xl font-serif text-[#20211F] mb-2">Experienced Design Approach</h4>
              <p className="text-xs md:text-sm text-[#20211F]/70 font-light leading-relaxed">
                Deep expertise in regional soil conditions, Kongu-belt microclimate dynamics, and premium construction materials suited for longevity.
              </p>
            </div>

            <div className="border-t border-[#20211F]/20 pt-6">
              <span className="text-xs font-mono text-[#777B68] block mb-2">03 / MASTERY</span>
              <h4 className="text-xl font-serif text-[#20211F] mb-2">Attention To Micro-Details</h4>
              <p className="text-xs md:text-sm text-[#20211F]/70 font-light leading-relaxed">
                Flawless tile alignments, seamless skirtings, flush doors, and architectural shadow lines crafted by experienced master carpenters.
              </p>
            </div>

            <div className="border-t border-[#20211F]/20 pt-6">
              <span className="text-xs font-mono text-[#777B68] block mb-2">04 / DISCIPLINE</span>
              <h4 className="text-xl font-serif text-[#20211F] mb-2">Quality-Focused Execution</h4>
              <p className="text-xs md:text-sm text-[#20211F]/70 font-light leading-relaxed">
                Multi-stage quality auditing protocols covering concrete compressive testing, waterproofing curing periods, and MEP pressure checks.
              </p>
            </div>

            <div className="border-t border-[#20211F]/20 pt-6">
              <span className="text-xs font-mono text-[#777B68] block mb-2">05 / INTEGRITY</span>
              <h4 className="text-xl font-serif text-[#20211F] mb-2">Customer-Centric Service</h4>
              <p className="text-xs md:text-sm text-[#20211F]/70 font-light leading-relaxed">
                Transparent bills of quantities, weekly schedule tracking with visual logs, and direct communication with design leadership.
              </p>
            </div>

            <div className="border-t border-[#20211F]/20 pt-6">
              <span className="text-xs font-mono text-[#777B68] block mb-2">06 / BESPOKE</span>
              <h4 className="text-xl font-serif text-[#20211F] mb-2">Tailored To Your Lifestyle</h4>
              <p className="text-xs md:text-sm text-[#20211F]/70 font-light leading-relaxed">
                Never repeated templates. Your residence is an unmistakable translation of your family structure, privacy desires, and hosting culture.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =========================================================================
          9. CUSTOMER REVIEWS (Strictly Verbatim Genuine Google Excerpts)
          ========================================================================= */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-[1520px] mx-auto border-b border-[#D8D3C9]">
        
        {/* Verification Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-12 mb-14 border-b border-[#D8D3C9] gap-4">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#777B68] block mb-1">
              06. CLIENT FEEDBACK
            </span>
            <h2 className="text-3xl font-serif text-[#20211F]">
              Google Verified Client Reviews
            </h2>
          </div>
          
          <div className="flex items-center gap-4 bg-[#D8D3C9]/40 px-6 py-3 self-start md:self-auto">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <div className="text-xs font-medium text-[#20211F] tracking-wide">
              <strong>4.9 / 5.0</strong> based on 14 reviews
            </div>
          </div>
        </div>

        {/* 3 Exact Verbatim Testimonial Excerpts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Excerpt 1 */}
          <div className="bg-[#FFFFFF] p-8 md:p-10 border border-[#D8D3C9] flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex text-amber-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-serif italic text-[#20211F] leading-snug mb-6">
                "Highly skilled and creative people in terms of interior design and architecture."
              </p>
            </div>
            <div className="pt-6 border-t border-[#D8D3C9]/60 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest text-[#777B68] font-medium">Verified Client</span>
              <span className="text-[10px] font-mono text-stone-400 uppercase">Google Review</span>
            </div>
          </div>

          {/* Excerpt 2 */}
          <div className="bg-[#FFFFFF] p-8 md:p-10 border border-[#D8D3C9] flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex text-amber-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-serif italic text-[#20211F] leading-snug mb-6">
                "The quality and the work come in sync."
              </p>
            </div>
            <div className="pt-6 border-t border-[#D8D3C9]/60 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest text-[#777B68] font-medium">Verified Client</span>
              <span className="text-[10px] font-mono text-stone-400 uppercase">Google Review</span>
            </div>
          </div>

          {/* Excerpt 3 */}
          <div className="bg-[#FFFFFF] p-8 md:p-10 border border-[#D8D3C9] flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex text-amber-500 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-serif italic text-[#20211F] leading-snug mb-6">
                "Customer service and staff courtesy are extremely good."
              </p>
            </div>
            <div className="pt-6 border-t border-[#D8D3C9]/60 flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-widest text-[#777B68] font-medium">Verified Client</span>
              <span className="text-[10px] font-mono text-stone-400 uppercase">Google Review</span>
            </div>
          </div>

        </div>

      </section>


      {/* =========================================================================
          10. CONTACT SECTION (Impressive Architectural Consultation Hub)
          ========================================================================= */}
      <section id="contact" className="py-24 md:py-36 px-6 md:px-12 max-w-[1520px] mx-auto border-b border-[#D8D3C9]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Coordinates & Studio Location */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#777B68] block mb-2">
                07. INITIATE A DIALOGUE
              </span>
              <h2 className="text-4xl sm:text-5xl font-serif font-light text-[#20211F] mb-6">
                Let's Create Something <span className="italic">Extraordinary.</span>
              </h2>
              <p className="text-[#20211F]/70 text-sm md:text-base font-light leading-relaxed mb-10">
                Whether you are planning a standalone luxury villa, renovating a contemporary apartment, or embarking on a turnkey development in Tamil Nadu, our studio welcomes your consultation.
              </p>

              {/* Business Details Block */}
              <div className="space-y-6 border-t border-[#D8D3C9] pt-8">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#777B68] block mb-1 font-mono">STUDIO OFFICE</span>
                  <h4 className="text-base font-medium text-[#20211F]">6 Degree – Housing & Architecture</h4>
                  <p className="text-sm text-[#20211F]/70 mt-1 leading-relaxed">
                    42, Kasianna St, Edayankattuvalasu,<br />
                    Erode, Tamil Nadu 638011, India.
                  </p>
                </div>

                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#777B68] block mb-1 font-mono">DIRECT TELEPHONE</span>
                  <a 
                    href="tel:+919003084340" 
                    className="text-lg font-medium text-[#20211F] hover:text-[#777B68] transition-colors"
                  >
                    +91 90030 84340
                  </a>
                </div>

              </div>
            </div>

            {/* Quick Action Buttons & Maps */}
            <div className="pt-10 flex flex-wrap gap-4 items-center">
              <a 
                href="tel:+919003084340"
                className="bg-[#20211F] hover:bg-[#777B68] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <Phone className="w-3.5 h-3.5" /> Call Now
              </a>

              <a 
                href="https://wa.me/919003084340"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#777B68] hover:bg-[#20211F] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-2"
              >
                <WhatsAppIcon className="w-4 h-4 text-white" /> WhatsApp Us
              </a>

              <a 
                href="https://www.google.com/maps/search/?api=1&query=6+Degree+Housing+Architecture+42+Kasianna+Street+Erode+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#20211F] hover:bg-[#20211F] hover:text-white text-[#20211F] px-5 py-3.5 text-xs font-medium uppercase tracking-wider transition-all inline-flex items-center gap-2"
              >
                <MapPin className="w-3.5 h-3.5" /> Google Directions <ExternalLink className="w-3 h-3" />
              </a>
            </div>

          </div>

          {/* Right Column: Architectural Inquiries Form */}
          <div className="lg:col-span-7 bg-[#FFFFFF] p-8 md:p-12 border border-[#D8D3C9] shadow-sm">
            <h3 className="text-2xl font-serif text-[#20211F] mb-2">Project Brief & Consultation</h3>
            <p className="text-xs text-[#20211F]/70 mb-8 font-light">
              Please outline your site details, expected square footage, and project nature. Our design principal will review and connect within 24 hours.
            </p>

            {formSubmitted ? (
              <div className="p-8 bg-[#F3F0E9] border border-[#777B68] text-center animate-fadeIn">
                <CheckCircle2 className="w-10 h-10 text-[#777B68] mx-auto mb-3" />
                <h4 className="text-xl font-serif text-[#20211F] mb-1">WhatsApp Message Prepared</h4>
                <p className="text-sm text-[#20211F]/70 max-w-sm mx-auto">
                  Your project details have been prepared in WhatsApp. Send the message in the WhatsApp window to contact 6 Degree.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#20211F] mb-2 font-mono">
                      Your Full Name *
                    </label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Ramesh Senthil"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-[#F3F0E9]/50 border border-[#D8D3C9] px-4 py-3 text-sm focus:outline-none focus:border-[#20211F] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#20211F] mb-2 font-mono">
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-[#F3F0E9]/50 border border-[#D8D3C9] px-4 py-3 text-sm focus:outline-none focus:border-[#20211F] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#20211F] mb-2 font-mono">
                      Email Address
                    </label>
                    <input 
                      type="email" 
                      placeholder="name@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-[#F3F0E9]/50 border border-[#D8D3C9] px-4 py-3 text-sm focus:outline-none focus:border-[#20211F] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#20211F] mb-2 font-mono">
                      Primary Service Required
                    </label>
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full bg-[#F3F0E9]/50 border border-[#D8D3C9] px-4 py-3 text-sm focus:outline-none focus:border-[#20211F] transition-colors"
                    >
                      <option>Architecture & Construction (Turnkey)</option>
                      <option>Contemporary Villa Architecture</option>
                      <option>Luxury Residential Interior Design</option>
                      <option>Modern Modular Kitchen Design</option>
                      <option>Commercial / Space Planning</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#20211F] mb-2 font-mono">
                    Project Details & Location (Sq.Ft, Plot Specs, Timeline)
                  </label>
                  <textarea 
                    rows={4}
                    placeholder="Tell us about your project location in or around Erode, expected built-up area, and personal preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-[#F3F0E9]/50 border border-[#D8D3C9] px-4 py-3 text-sm focus:outline-none focus:border-[#20211F] transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-[#20211F] hover:bg-[#777B68] text-white py-4 uppercase text-xs tracking-[0.2em] font-semibold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Architectural Inquiry</span>
                </button>
              </form>
            )}

            <div className="mt-8 pt-6 border-t border-[#D8D3C9] flex items-center justify-between text-[11px] text-[#777B68] font-mono">
              <span>DISCRETION GUARANTEED</span>
              <span>DIRECT PRINCIPAL RESPONSE</span>
            </div>
          </div>

        </div>
      </section>


      {/* =========================================================================
          11. FOOTER (Sophisticated Dark Architectural Anchor)
          ========================================================================= */}
      <footer className="bg-[#20211F] text-[#F3F0E9] pt-20 pb-12 px-6 md:px-12 border-t border-[#343532]">
        <div className="max-w-[1520px] mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            
            {/* Col 1: Brand & Bio */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <span className="text-3xl font-serif tracking-tight font-semibold text-white block">
                  6° DEGREE
                </span>
                <span className="text-[10px] tracking-[0.28em] uppercase text-[#777B68] block mt-1">
                  Housing & Architecture
                </span>
                <p className="text-stone-400 text-xs md:text-sm font-light leading-relaxed mt-6 max-w-sm">
                  An award-caliber architecture and interior execution practice delivering timeless residences, bespoke environments, and uncompromising structural craft in Erode, Tamil Nadu.
                </p>
              </div>


            </div>

            {/* Col 2: Studio Navigation */}
            <div className="lg:col-span-2">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#777B68] block mb-4">
                EXPLORE
              </span>
              <ul className="space-y-2.5 text-xs uppercase tracking-widest text-stone-300">
                {['Home', 'About', 'Architecture', 'Interiors', 'Projects', 'Contact'].map(link => (
                  <li key={link}>
                    <a href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Services */}
            <div className="lg:col-span-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#777B68] block mb-4">
                PRACTICE AREAS
              </span>
              <ul className="space-y-2.5 text-xs text-stone-300 font-light">
                <li>Contemporary Villa Architecture</li>
                <li>Luxury Residential Interiors</li>
                <li>Modular Kitchen Engineering</li>
                <li>Turnkey Civil Construction</li>
                <li>Spatial Masterplanning</li>
                <li>Architectural Landscape Design</li>
              </ul>
            </div>

            {/* Col 4: Contact & Location */}
            <div className="lg:col-span-3">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#777B68] block mb-4">
                CONTACT DIRECT
              </span>
              <div className="space-y-3 text-xs text-stone-300 font-light">
                <p className="leading-relaxed">
                  42, Kasianna St, Edayankattuvalasu,<br/>
                  Erode, Tamil Nadu 638011
                </p>
                <p>
                  <a href="tel:+919003084340" className="hover:text-white font-medium text-white transition-colors">
                    +91 90030 84340
                  </a>
                </p>
                <p>
                  <a 
                    href="https://wa.me/919003084340" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#777B68] hover:text-white transition-colors uppercase tracking-widest font-mono text-[11px]"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5 text-white" /> Connect on WhatsApp
                  </a>
                </p>
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 bg-white/5 text-[10px] uppercase font-mono tracking-wider text-stone-400">
                    4.9 ★ Google Rating (14 Reviews)
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Copyright & Legal Bar */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 font-mono tracking-wider gap-4">
            <div>
              © {new Date().getFullYear()} 6 DEGREE – HOUSING & ARCHITECTURE. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-6 uppercase">
              <span>ERODE • TAMIL NADU</span>
              <a href="#home" className="hover:text-white transition-colors">BACK TO TOP ↑</a>
            </div>
          </div>

        </div>
      </footer>

      {/* NOTE: Strictly adhering to rule #4: NO FLOATING WHATSAPP BUTTON OR WIDGET AT BOTTOM RIGHT */}
    </div>
  );
}