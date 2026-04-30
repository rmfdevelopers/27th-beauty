'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Menu, X, Instagram, Phone, Mail, MapPin, 
  ArrowRight, Loader2, CheckCheck, ImageOff,
  Palette, Scissors, Heart, PackageCheck, Users, BadgeCheck
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: refined

const brand = {
  name: "27th Beauty",
  tagline: "Polished to Perfection",
  description: "An editorial-grade destination for premium nail supplies and artisan press-on nails, curated for beauty professionals and enthusiasts who demand precision and luxury.",
  industry: "beauty",
  region: "nigeria",
  currency: "₦"
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1604654894610-df49ff66a7cb?q=80&w=2000&auto=format&fit=crop",
  products: [
    "https://images.unsplash.com/photo-1632345031435-8727f6897d53?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop"
  ],
  gallery: [
    "https://picsum.photos/seed/beauty1/600/800",
    "https://picsum.photos/seed/beauty2/600/400",
    "https://picsum.photos/seed/beauty3/600/700",
    "https://picsum.photos/seed/beauty4/600/500",
    "https://picsum.photos/seed/beauty5/600/600",
    "https://picsum.photos/seed/beauty6/600/800"
  ]
};

const features = [
  { 
    title: "Curated Sourcing", 
    description: "Every product is personally selected and shipped from abroad to ensure global standards.", 
    icon: PackageCheck 
  },
  { 
    title: "Precision Tools", 
    description: "Supplies designed for technicians who prioritize clean lines and flawless finishes.", 
    icon: Scissors 
  },
  { 
    title: "Clean Luxe Aesthetic", 
    description: "A soft feminine approach to high-performance beauty essentials.", 
    icon: Heart 
  }
];

const products = [
  {
    name: "Signature Artisan Press-On Set",
    description: "Hand-painted, salon-quality press-ons designed for durability and a seamless fit.",
    price: "₦15,000"
  },
  {
    name: "Pro-Series Acrylic Monomer",
    description: "High-clarity, non-yellowing formula imported for professional nail technicians.",
    price: "₦85,000"
  },
  {
    name: "Ultra-Fine Liner Brush Duo",
    description: "Synthetic precision brushes for intricate nail art and perfect French tips.",
    price: "₦7,500"
  },
  {
    name: "Luxury Nail Prep Dehydrator",
    description: "The essential foundation for long-lasting enhancements and superior adhesion.",
    price: "₦4,500"
  }
];

const stats = [
  { number: '3,000+', label: 'Items Shipped', icon: PackageCheck },
  { number: '591', label: 'Beauty Insiders', icon: Users },
  { number: '100%', label: 'Quality Grade', icon: BadgeCheck }
];

const testimonials = [
  { name: "Efe Omorogbe", text: "The best press-ons I have ever used in Benin City. The fit is so natural and the quality is unmatched.", role: "MUA" },
  { name: "Nneka Adeyemi", text: "Finally, a supplier that understands what professional nail techs actually need. The monomer is top-tier.", role: "Nail Artist" }
];

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 ${className}`}>
        <ImageOff size={24} className="text-zinc-700" />
      </div>
    );
  }
  return (
    <Image 
      src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} 
    />
  );
}

function SectionDivider() {
  return (
    <div className="py-16 flex items-center gap-8 px-8 max-w-6xl mx-auto">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <span className="text-primary font-mono text-xs tracking-[0.4em] uppercase whitespace-nowrap opacity-70">
        {brand.tagline}
      </span>
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
    </div>
  );
}

export default function Page() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Section reveals
  const heroReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="relative">
      {/* HEADER */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-accent/95 backdrop-blur-xl py-4 shadow-2xl border-b border-white/5' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center text-accent font-black text-xl">27</div>
            <span className="font-heading text-2xl font-bold text-white tracking-tight hidden sm:block">Beauty</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            {['Home', 'Shop', 'Our Story', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} className="text-white/60 hover:text-primary transition-colors text-sm font-medium tracking-wide uppercase">
                {item}
              </a>
            ))}
            <a href="#contact" className="bg-primary text-accent px-6 py-2.5 font-bold text-sm hover:brightness-110 transition rounded-full">
              Get Started
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenu(true)}>
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`fixed inset-0 z-[100] bg-accent transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-16">
            <span className="font-heading text-3xl font-black text-white">27th Beauty</span>
            <button onClick={() => setMobileMenu(false)} className="text-white"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Home', 'Shop', 'Our Story', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} onClick={() => setMobileMenu(false)} className="text-4xl font-heading font-bold text-white hover:text-primary transition-colors">
                {item}
              </a>
            ))}
          </div>
          <div className="mt-auto pt-10 border-t border-white/10">
            <p className="text-white/40 text-sm">Visit our studio in Benin City</p>
          </div>
        </div>
      </div>

      {/* HERO SECTION - HR-B */}
      <section id="home" className="min-h-screen relative flex items-end pb-32 px-6 md:px-16 overflow-hidden">
        <SafeImage src={IMAGES.hero} alt="27th Beauty Hero" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-accent via-accent/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-accent/70 via-accent/20 to-transparent" />
        
        <div className={`relative z-10 max-w-4xl transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} ref={heroReveal.ref}>
          <h1 className="font-heading text-6xl md:text-9xl font-black text-white leading-[0.85] tracking-tighter">
            The New <span className="text-primary italic">Standard</span> of Polished.
          </h1>
          <p className="text-white/70 mt-8 text-xl max-w-2xl leading-relaxed">
            Luxury press-ons and premium supplies curated by Okoko Oghenevwaire Ani for the modern nail professional.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 mt-12">
            <a href="#products" className="bg-primary text-accent px-12 py-5 font-black text-lg hover:brightness-110 transition rounded-full text-center">
              Discover Collection
            </a>
            <a href="#about" className="text-white border-b-2 border-white/20 pb-1 hover:border-primary hover:text-primary transition-all font-medium self-start sm:self-center text-lg">
              The Curator Story →
            </a>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* PRODUCTS SECTION - P-STAGGER */}
      <section id="shop" ref={productsReveal.ref} className="py-28 px-6 bg-accent overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-32">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-5xl md:text-6xl font-heading font-black text-white mb-6">The Shop</h2>
            <p className="text-white/40 text-lg uppercase tracking-widest">High-quality essentials for technicians and beauty lovers.</p>
          </div>
          
          {products.map((p, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12 md:gap-24 transition-all duration-1000 ${productsReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}>
              <div className="w-full md:w-1/2 relative group">
                <div className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl">
                  <SafeImage src={IMAGES.products[i]} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                </div>
                <div className={`absolute -bottom-6 ${i % 2 === 0 ? '-right-6' : '-left-6'} w-1/2 h-1/2 bg-primary/20 rounded-3xl -z-10 blur-3xl`} />
              </div>
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                <span className="font-mono text-primary text-sm font-bold tracking-[0.3em] uppercase mb-4 block">
                  0{i + 1} — Professional Grade
                </span>
                <h3 className="font-heading text-4xl md:text-6xl font-black text-white leading-tight">{p.name}</h3>
                <p className="text-white/50 mt-6 text-xl leading-relaxed">{p.description}</p>
                <div className={`mt-10 flex flex-col gap-6 ${i % 2 === 0 ? 'items-start' : 'md:items-end'}`}>
                  <span className="text-4xl font-black text-primary">{p.price}</span>
                  <a href="#contact" className="bg-white text-accent px-10 py-4 rounded-full font-black text-base hover:bg-primary hover:text-accent transition-all">
                    Order Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES SECTION - F-NUMBERED */}
      <section ref={featuresReveal.ref} className="py-32 px-6 bg-secondary text-accent">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20">
            <h2 className="font-heading text-6xl font-black text-accent mb-6">The 27th Standard</h2>
            <p className="text-accent/60 text-xl max-w-xl leading-relaxed">Why leading technicians choose our curated supplies from Benin City to the world.</p>
          </div>
          <div className="divide-y divide-accent/10 border-t border-accent/10">
            {features.map((f, i) => (
              <div key={i} className={`py-14 flex flex-col md:flex-row items-start gap-12 transition-all duration-700 ${featuresReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: `${i * 150}ms` }}>
                <span className="font-heading text-6xl font-black text-primary/20 shrink-0 w-24">0{i + 1}</span>
                <div className="flex-1">
                  <h3 className="font-heading text-3xl font-bold text-accent mb-4">{f.title}</h3>
                  <p className="text-accent/60 text-lg leading-relaxed max-w-2xl">{f.description}</p>
                </div>
                <div className="w-16 h-16 rounded-full border border-accent/10 flex items-center justify-center shrink-0">
                  <f.icon className="text-primary" size={28} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION - MASONRY */}
      <section id="portfolio" ref={galleryReveal.ref} className="py-28 px-6 bg-accent">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-heading text-5xl font-black text-white mb-4">The Portfolio</h2>
          <p className="text-white/40 mb-16 text-lg tracking-widest uppercase">Visual inspiration from our latest drops.</p>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {IMAGES.gallery.map((src, i) => (
              <div key={i} className={`break-inside-avoid group relative rounded-2xl overflow-hidden transition-all duration-700 ${galleryReveal.isVisible ? 'opacity-100 blur-0 scale-100' : 'opacity-0 blur-sm scale-95'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <SafeImage src={src} alt={`Portfolio item ${i}`} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <Instagram className="text-white" size={32} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION - THE CURATOR (EDITORIAL SPLIT) */}
      <section id="ourstory" ref={aboutReveal.ref} className="py-32 px-6 bg-secondary overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.2fr] gap-20 items-center">
          <div className={`relative transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <div className="aspect-[3/4] relative rounded-3xl overflow-hidden shadow-[30px_30px_0px_theme(colors.primary)]">
               <SafeImage src="https://images.unsplash.com/photo-1594465919760-441fe5908ab0?q=80&w=800&auto=format&fit=crop" alt="The Curator" fill className="object-cover" />
            </div>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${aboutReveal.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <span className="text-primary font-mono text-sm tracking-[0.5em] uppercase mb-4 block">Signature Story</span>
            <h2 className="font-heading text-6xl md:text-7xl font-black text-accent mb-8">The Curator</h2>
            <div className="space-y-6 text-accent/70 text-lg leading-relaxed">
              <p>For Okoko Oghenevwaire Ani, beauty is a precise science. As the visionary behind 27th Beauty, she has dedicated her career to sourcing the finest professional supplies from across the globe.</p>
              <p>Her journey is fueled by a relentless passion for quality and an eye for the delicate details that turn a simple manicure into a masterpiece. From Benin City to beauty counters across the region, 27th Beauty is more than a shop—it is a commitment to reliability, precision, and the art of the detail.</p>
            </div>
            <div className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-accent/10">
              {stats.map((s, i) => (
                <div key={i}>
                  <p className="font-heading text-3xl font-black text-accent">{s.number}</p>
                  <p className="text-accent/40 text-[10px] uppercase tracking-widest mt-1 font-bold">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS - T-SPOTLIGHT */}
      <section ref={testimonialsReveal.ref} className="py-32 px-6 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-5xl md:text-7xl font-black text-accent mb-20 leading-none">Client Love</h2>
          <div className="space-y-12">
            {testimonials.map((t, i) => (
              <div key={i} className={`relative py-14 px-8 rounded-[3rem] border-2 border-accent/10 bg-white/10 backdrop-blur-md transition-all duration-700 ${testimonialsReveal.isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`} style={{ transitionDelay: `${i * 200}ms` }}>
                <p className="text-accent text-2xl md:text-3xl font-heading font-medium italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-10 flex items-center justify-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-accent text-primary flex items-center justify-center font-black text-xl">
                    {t.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-accent text-lg">{t.name}</p>
                    <p className="text-accent/60 text-sm font-mono uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION - C3 */}
      <section id="contact" ref={contactReveal.ref} className="py-32 px-6 bg-accent">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-primary font-mono text-xs tracking-[0.4em] uppercase mb-4 opacity-60">Get In Touch</p>
          <h2 className={`font-heading text-5xl md:text-7xl font-black text-white mb-6 transition-all duration-700 ${contactReveal.isVisible ? 'opacity-100 skew-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>Visit the Studio</h2>
          <p className="text-white/40 mb-16 text-xl leading-relaxed">Let's refine your craft. Reach out for wholesale inquiries or custom press-on consultations.</p>
          
          <div className="text-left">
            <ContactForm />
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-white/10 pt-16">
            <div className="flex flex-col items-center">
              <MapPin className="text-primary mb-4" size={32} />
              <p className="text-white/70 text-sm leading-relaxed max-w-[200px]">{brand.address}</p>
            </div>
            <div className="flex flex-col items-center">
              <Instagram className="text-primary mb-4" size={32} />
              <a href="https://www.instagram.com/27th_beauty_/" className="text-white/70 text-sm hover:text-primary transition-colors">@27th_beauty_</a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 px-6 bg-accent border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary flex items-center justify-center text-accent font-black text-2xl">27</div>
            <div className="text-left">
              <span className="font-heading text-2xl font-bold text-white block">27th Beauty</span>
              <span className="text-white/30 text-[10px] uppercase tracking-[0.3em]">Sharp delivery, nationwide.</span>
            </div>
          </div>
          
          <div className="flex gap-8">
            <a href="https://wa.me/message/4BZ26BABMJQJI1" className="text-white/40 hover:text-primary transition-colors uppercase font-mono text-xs tracking-widest">WhatsApp</a>
            <a href="https://www.instagram.com/27th_beauty_/" className="text-white/40 hover:text-primary transition-colors uppercase font-mono text-xs tracking-widest">Instagram</a>
          </div>

          <p className="text-white/20 text-xs font-mono uppercase tracking-widest">
            © {new Date().getFullYear()} 27th Beauty Studio. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-zinc-900 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50" />
        <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6 border border-primary/40 relative z-10">
          <CheckCheck size={32} className="text-primary" />
        </div>
        <h3 className="font-heading text-3xl font-black text-white mb-3 relative z-10">Request Sent</h3>
        <p className="text-white/60 max-w-sm text-lg relative z-10">Thank you. Our studio manager will contact you shortly to confirm your request.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-zinc-950 p-8 sm:p-12 rounded-[2.5rem] border border-white/5 shadow-3xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="relative z-10">
        <h3 className="font-heading text-3xl font-bold text-white mb-8">Secure Your Perfection</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['name', 'email', 'phone'] as const).map(field => (
            <div key={field} className={field === 'phone' ? 'md:col-span-2' : ''}>
              <input
                type={field === 'email' ? 'email' : 'text'}
                placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                required={field !== 'phone'}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 text-sm outline-none transition-all duration-300 focus:bg-white/10 focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          ))}
          <div className="md:col-span-2">
            <textarea rows={4} placeholder="Your message or supply inquiry"
              value={form.message}
              onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
              required
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-white/30 text-sm outline-none resize-none transition-all duration-300 focus:bg-white/10 focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
        <button type="submit" disabled={loading}
          className="w-full mt-8 bg-primary text-accent py-5 rounded-2xl font-black text-lg hover:brightness-110 hover:shadow-[0_0_30px_rgba(255,20,147,0.3)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex justify-center items-center gap-3 group">
          {loading ? (
            <span className="flex items-center gap-2">
              <Loader2 className="animate-spin" size={24} /> Processing...
            </span>
          ) : (
            <>
              Send Inquiry <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}