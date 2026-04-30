'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Menu, X, Phone, Mail, MapPin, Instagram, 
  ArrowRight, CheckCheck, Loader2, ImageOff,
  Globe, Focus, ShieldCheck, Users, Package, Award
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: glassmorphic
// Divider Style: D-QUOTE
// Typography Personality: editorial

const BRAND = {
  name: "27th Beauty",
  tagline: "Polished to Perfection.",
  description: "Benin City's premier destination for high-end press-on nails and professional-grade beauty supplies, curated for nail technicians and style enthusiasts.",
  industry: "beauty",
  region: "nigeria",
  currency: "₦"
};

const COLORS = {
  primary: "#FF1493",
  secondary: "#FCFAFB",
  accent: "#D4AF37"
};

const PRODUCTS = [
  {
    name: "Luxury Artisan Press-Ons",
    description: "Handcrafted, reusable nails designed for the woman who demands elegance in minutes.",
    price: "₦15,500",
    image: "https://images.unsplash.com/photo-1673241073898-8d5980599f9e?auto=format&fit=crop&q=80&w=1080"
  },
  {
    name: "Pro-Tech Acrylic Kit",
    description: "The technician's choice. High-pigment powders and superior adhesion formulas.",
    price: "₦85,000",
    image: "https://images.unsplash.com/photo-1558108545-a0f86eda7d55?auto=format&fit=crop&q=80&w=1080"
  },
  {
    name: "Signature UV Gel Set",
    description: "Chip-resistant, high-gloss gel polishes imported for long-lasting brilliance.",
    price: "₦12,000",
    image: "https://images.unsplash.com/photo-1660368821995-dd40f3b84dc0?auto=format&fit=crop&q=80&w=1080"
  },
  {
    name: "Benin City Beauty Bundle",
    description: "A curated collection of essentials for the modern beauty lover.",
    price: "₦45,000",
    image: "https://images.unsplash.com/photo-1777287852750-53eb2ca506e9?auto=format&fit=crop&q=80&w=1080"
  }
];

const FEATURES = [
  { title: "International Quality", description: "Every item is meticulously sourced and shipped from abroad to ensure global standards.", icon: Globe },
  { title: "Precision Design", description: "Focused on the fine details that professional nail technicians require.", icon: Focus },
  { title: "Luxe Durability", description: "Premium materials that maintain their 'polished to perfection' look for weeks.", icon: ShieldCheck }
];

const TESTIMONIALS = [
  { name: "Efe Omorogbe", role: "Lead Tech, Efe Studio", text: "The only shop in Benin City where I can find international standard nail supplies. The quality of the press-ons is unmatched." },
  { name: "Precious Osaze", role: "Beauty Lover", text: "Okoko's attention to detail is evident in every order. My salon has leveled up since switching to 27th Beauty products." }
];

const GALLERY = [
  "https://images.unsplash.com/photo-1673241073904-2bc6b284b03e?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1777288390469-828f8816231c?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1636019411401-82485711b6ba?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1600869515878-e1e14dedc152?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1617220829376-08127ba965dc?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1725792825094-9e1737d1ae61?auto=format&fit=crop&q=80&w=800"
];

const useScrollReveal = (threshold = 0.1) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, className, priority }: { src: string; alt: string; fill?: boolean; className?: string; priority?: boolean }) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-100 ${className}`}>
        <ImageOff size={24} className="text-zinc-300" />
      </div>
    );
  }
  return <Image src={src} alt={alt} fill={fill} width={!fill ? 1000 : undefined} height={!fill ? 800 : undefined} className={className} priority={priority} onError={() => setError(true)} />;
}

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <main className="relative">
      {/* Header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white shadow-xl py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#hero" className={`text-2xl font-heading font-black tracking-tight transition-colors ${scrolled ? 'text-primary' : 'text-white'}`}>
            27<span className={scrolled ? 'text-accent' : 'text-white/60'}>TH</span> BEAUTY
          </a>
          
          <div className="hidden md:flex items-center gap-10">
            {['Founder', 'Shop', 'Visit Us'].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className={`text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors ${scrolled ? 'text-zinc-800' : 'text-white'}`}>
                {link}
              </a>
            ))}
            <a href="#contact" className="bg-accent text-zinc-900 px-6 py-2.5 rounded-full font-black text-sm transition-transform hover:scale-105">
              Get Started
            </a>
          </div>

          <button className="md:hidden text-primary" onClick={() => setMobileMenu(true)}>
            <Menu className={scrolled ? 'text-primary' : 'text-white'} />
          </button>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[60] transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/40" onClick={() => setMobileMenu(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] bg-primary p-10 flex flex-col">
          <button className="self-end text-white mb-20" onClick={() => setMobileMenu(false)}><X size={32} /></button>
          <div className="flex flex-col gap-8">
            {['Founder', 'Shop', 'Visit Us'].map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} onClick={() => setMobileMenu(false)} className="text-3xl font-heading font-black text-white">
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto pt-10 border-t border-white/10 text-white/60 text-sm">
            Benin City, Nigeria
          </div>
        </div>
      </div>

      {/* HERO SECTION (HR-A Pattern) */}
      <section id="hero" className="min-h-screen relative flex items-center justify-center bg-gradient-to-br from-primary via-primary/95 to-zinc-900 px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-[32rem] h-[32rem] bg-accent/20 rounded-full blur-[120px] pointer-events-none animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 text-center max-w-5xl">
          <div className="animate-fadeIn opacity-0 [animation-fill-mode:forwards]">
            <h1 className="font-heading text-6xl md:text-[9vw] font-black text-white leading-[0.9] tracking-tighter mb-8">
              A New Standard of Soft <span className="text-stroke">Feminine</span> Luxury
            </h1>
            <p className="text-white/70 mt-4 text-lg md:text-2xl max-w-2xl mx-auto font-light leading-relaxed">
              Experience the shocking pink and white allure of 27th Beauty. Curated by professionals, designed for perfection.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center mt-12 animate-slideUp opacity-0 [animation-delay:400ms] [animation-fill-mode:forwards]">
              <a href="#shop" className="bg-accent text-zinc-900 px-12 py-5 font-black text-lg hover:brightness-110 hover:scale-105 transition-all rounded-full shadow-2xl">
                Shop the Collection
              </a>
              <a href="#founder" className="border border-white/20 text-white px-12 py-5 font-bold text-lg hover:bg-white/10 transition-all rounded-full backdrop-blur-md">
                Meet Ani
              </a>
            </div>
          </div>
        </div>

        {/* Hero Footer Stats */}
        <div className="absolute bottom-10 left-0 right-0 px-6 hidden md:block animate-fadeIn opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-white/40 font-mono text-xs uppercase tracking-[0.5em]">
            <span>Benin City, Nigeria</span>
            <div className="flex gap-8">
              <span>Artisan Press-Ons</span>
              <span>Pro Supplies</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / FOUNDER SECTION (Custom Editorial) */}
      <section id="founder" className="py-28 bg-secondary px-6 overflow-hidden">
        <RevealContainer variant="V3">
          <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1fr] gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <SafeImage src="https://images.unsplash.com/photo-1777287852750-53eb2ca506e9?auto=format&fit=crop&q=80&w=1080" alt="Okoko Oghenevwaire Ani" fill className="object-cover" />
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-primary/5 rounded-full blur-3xl" />
            </div>
            
            <div className="flex flex-col">
              <span className="text-accent font-mono text-xs font-black tracking-[0.4em] uppercase mb-6">The Visionary</span>
              <h2 className="text-5xl md:text-7xl font-heading font-black text-zinc-900 leading-none mb-10 italic">
                Okoko Oghenevwaire <span className="text-primary not-italic">Ani</span>
              </h2>
              <div className="space-y-6 text-zinc-600 text-lg leading-relaxed max-w-lg">
                <p>Founded by <span className="text-zinc-900 font-bold">Okoko Oghenevwaire Ani</span>, 27th Beauty was born from a relentless passion for precision.</p>
                <p>Ani recognized the gap between average supplies and the high-quality needs of dedicated technicians. Every product reflects her commitment to quality-driven beauty.</p>
              </div>

              <div className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-zinc-200">
                {[
                  { n: "591+", l: "Followers", i: Users },
                  { n: "3k+", l: "Shipped", i: Package },
                  { n: "100%", l: "Verified", i: Award }
                ].map((s, idx) => (
                  <div key={idx}>
                    <p className="text-3xl font-heading font-black text-primary">{s.n}</p>
                    <p className="text-[10px] uppercase tracking-widest font-black text-zinc-400 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealContainer>
      </section>

      {/* D-QUOTE DIVIDER */}
      <div className="py-24 px-8 text-center bg-primary/5 border-y border-primary/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--primary)/5,transparent_70%)]" />
        <p className="relative font-heading text-3xl md:text-5xl font-black text-zinc-900 max-w-3xl mx-auto leading-tight italic">
          &ldquo;Polished to Perfection.&rdquo;
        </p>
        <p className="relative text-zinc-400 mt-5 text-xs tracking-[0.5em] uppercase">27th Beauty Signature</p>
      </div>

      {/* PRODUCTS SECTION (P-STAGGER Pattern) */}
      <section id="shop" className="py-28 px-6 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-5xl md:text-7xl font-heading font-black text-zinc-900">The E-Commerce <span className="text-primary">Edit</span></h2>
            <p className="text-zinc-500 text-xl mt-4">High-quality essentials for the modern nail artist.</p>
          </div>
          
          <div className="space-y-32">
            {PRODUCTS.map((p, i) => (
              <RevealContainer key={i} variant="V4" index={i}>
                <div className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24`}>
                  <div className="w-full md:w-1/2 group">
                    <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                      <SafeImage src={p.image} alt={p.name} fill className="object-cover" />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                    </div>
                  </div>
                  <div className="w-full md:w-1/2">
                    <span className="font-mono text-accent text-sm font-black tracking-widest uppercase mb-4 block">Collection 0{i + 1}</span>
                    <h3 className="text-4xl md:text-5xl font-heading font-black text-zinc-900 leading-tight mb-6">{p.name}</h3>
                    <p className="text-zinc-500 text-lg mb-8 leading-relaxed max-w-md">{p.description}</p>
                    <div className="flex items-center gap-8">
                      <span className="text-3xl font-black text-primary font-heading">{p.price}</span>
                      <a href="#contact" className="bg-zinc-900 text-white px-8 py-3.5 rounded-full font-bold hover:bg-primary transition-colors flex items-center gap-2 group">
                        Order Now <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              </RevealContainer>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION (Masonry) */}
      <section className="py-28 px-6 bg-zinc-900">
        <RevealContainer variant="V7">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-5xl font-heading font-black text-white text-center mb-20 italic">The Editorial <span className="text-primary not-italic">Lookbook</span></h2>
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY.map((src, i) => (
                <div key={i} className="break-inside-avoid relative rounded-2xl overflow-hidden group">
                  <SafeImage src={src} alt={`Gallery item ${i + 1}`} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>
        </RevealContainer>
      </section>

      {/* FEATURES SECTION (F-ICON-GRID) */}
      <section className="py-28 px-6 bg-secondary">
        <RevealContainer variant="V2">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-heading font-black text-zinc-900">Why 27th Beauty?</h2>
              <p className="text-zinc-400 mt-4 tracking-widest uppercase text-sm">The intersection of quality and luxury</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {FEATURES.map((f, i) => (
                <div key={i} className="text-center p-12 glass-panel rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 group">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary transition-colors">
                    <f.icon size={32} className="text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-heading font-black text-zinc-900 mb-4">{f.title}</h3>
                  <p className="text-zinc-500 leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealContainer>
      </section>

      {/* TESTIMONIALS (T-SPOTLIGHT) */}
      <section className="py-28 px-6 bg-primary overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 blur-[150px] -translate-y-1/2 translate-x-1/2" />
        <RevealContainer variant="V5">
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-5xl font-heading font-black text-white mb-20">Loved by Professionals</h2>
            <div className="space-y-16">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="relative py-12 px-8 rounded-[4rem] border border-white/20 bg-white/5 backdrop-blur-md">
                  <p className="text-2xl md:text-3xl font-light text-white italic leading-relaxed mb-10">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-accent rounded-full mb-4 flex items-center justify-center text-zinc-900 font-black text-xl border-4 border-white/10">
                      {t.name.charAt(0)}
                    </div>
                    <p className="font-heading font-bold text-white text-xl">{t.name}</p>
                    <p className="text-white/60 text-sm uppercase tracking-widest mt-1">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealContainer>
      </section>

      {/* CONTACT SECTION (C3 Centered) */}
      <section id="contact" className="py-32 px-6 bg-zinc-900 overflow-hidden">
        <RevealContainer variant="V1">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-accent font-mono text-xs tracking-[0.5em] uppercase mb-6">Connect</p>
            <h2 className="text-5xl font-heading font-black text-white mb-8">Visit the Complex</h2>
            <p className="text-white/40 mb-16 text-lg">Experience luxury in person or reach out for inquiries. Sharp delivery across Benin City.</p>
            
            <div className="text-left">
              <ContactForm />
            </div>

            <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8 text-white/60">
              <div className="flex flex-col items-center gap-3">
                <MapPin className="text-accent" />
                <p className="text-sm">D’Team Complex, Adesuwa by Water Resources Junction, Benin City</p>
              </div>
              <div className="flex flex-col items-center gap-3">
                <Phone className="text-accent" />
                <p className="text-sm">wa.me/message/4BZ26BABMJQJI1</p>
              </div>
            </div>
          </div>
        </RevealContainer>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-heading font-black text-white mb-4 italic">27TH <span className="text-primary not-italic">BEAUTY</span></h2>
            <p className="text-white/30 text-sm max-w-xs font-light">Precision products for the modern nail enthusiast and pro technician.</p>
          </div>
          
          <div className="flex gap-8">
            <a href="https://instagram.com/27th_beauty_" className="text-white/40 hover:text-primary transition-colors">
              <Instagram size={24} />
            </a>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/40 text-xs uppercase tracking-widest">&copy; {new Date().getFullYear()} 27th Beauty</p>
            <p className="text-white/20 text-[10px] mt-2 tracking-widest">BENIN CITY • NIGERIA</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function RevealContainer({ children, variant, index = 0 }: { children: React.ReactNode; variant: string; index?: number }) {
  const { ref, isVisible } = useScrollReveal();
  
  const variants: Record<string, string> = {
    V1: isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12',
    V2: isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
    V3: isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20',
    V4: isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
    V5: isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8',
    V7: isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm',
  };

  return (
    <div ref={ref as any} style={{ transitionDelay: `${index * 120}ms` }} className={`transition-all duration-1000 ${variants[variant]}`}>
      {children}
    </div>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="bg-white/5 border border-white/10 p-12 rounded-[2rem] text-center animate-scaleIn">
        <CheckCheck size={48} className="text-accent mx-auto mb-6" />
        <h3 className="text-2xl font-heading font-black text-white mb-2">Message Received</h3>
        <p className="text-white/40">We will respond to your beauty inquiry shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white/5 p-8 rounded-[2.5rem] border border-white/10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="Name" required className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-accent transition-colors" />
        <input type="email" placeholder="Email" required className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-accent transition-colors" />
      </div>
      <input type="text" placeholder="Phone" className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-accent transition-colors" />
      <textarea rows={4} placeholder="Your message" required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-accent transition-colors resize-none" />
      <button type="submit" disabled={loading} className="w-full bg-accent text-zinc-900 py-5 rounded-2xl font-black text-lg hover:brightness-110 transition-all flex justify-center items-center gap-3">
        {loading ? <Loader2 className="animate-spin" /> : 'Send Message'}
      </button>
    </form>
  );
}