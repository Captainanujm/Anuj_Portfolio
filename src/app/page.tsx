'use client';

import { useEffect, useRef, useState, useCallback, Suspense, lazy } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github, Linkedin, ExternalLink, Mail, Phone, Code2,
  ArrowDown, ChevronRight, ArrowUpRight, Sparkles, MapPin, Calendar,
  Terminal, Layers, Cpu, Zap
} from 'lucide-react';
import dynamic from 'next/dynamic';

gsap.registerPlugin(ScrollTrigger);

/* ─── Lazy-load 3D components (no SSR) ── */
const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), { ssr: false });
const ParticleField = dynamic(() => import('@/components/3d/ParticleField'), { ssr: false });
const SkillsOrbit = dynamic(() => import('@/components/3d/SkillsOrbit'), { ssr: false });
const FloatingGeometry = dynamic(() => import('@/components/3d/FloatingGeometry'), { ssr: false });

/* ─── Char-split text component ── */
function SplitText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`split-text ${className}`} aria-label={text}>
      {text.split('').map((ch, i) => (
        <span key={i} className="split-char inline-block" style={{ display: ch === ' ' ? 'inline' : 'inline-block' }}>
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

/* ─── Smooth scroll hook ── */
function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);
}
const LoadingScreen = dynamic(() => import('@/components/LoadingScreen'), { ssr: false });

/* ─── DATA ─────────────────────────────────────────────────── */
const R = {
  name: 'Anuj Mishra',
  title: 'Full Stack Developer',
  phone: '+91-9336216692',
  email: 'captainanuj2004@gmail.com',
  github: 'https://github.com/Captainanujm',
  linkedin: 'https://www.linkedin.com/in/anuj-mishra-85029724b/',
  leetcode: 'https://leetcode.com/u/_captain_anuj_/',
  summary:
    'Final-year CS student and full-stack engineer with 2 internships and 3 production-deployed applications. Experienced across the MERN stack, Next.js, TypeScript, and AI integrations.',
  allTech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Redis', 'Docker', 'Tailwind', 'GSAP', 'Framer Motion', '.NET', 'Angular', 'PostgreSQL', 'Git', 'Vercel', 'Three.js'],
  skills: [
    { cat: 'Languages', items: ['JavaScript', 'TypeScript', 'C#', 'Java', 'C++', 'SQL'], pct: 90, icon: <Terminal size={18} /> },
    { cat: 'Frontend', items: ['React.js', 'Next.js 15', 'Angular 17+', 'Tailwind CSS', 'Three.js'], pct: 95, icon: <Layers size={18} /> },
    { cat: 'Backend', items: ['Node.js', 'Express.js', '.NET 10 Web API'], pct: 85, icon: <Cpu size={18} /> },
    { cat: 'Databases', items: ['MongoDB Atlas', 'MySQL', 'Redis'], pct: 80, icon: <Zap size={18} /> },
    { cat: 'DevOps', items: ['Docker', 'CI/CD', 'GitHub Actions', 'Vercel'], pct: 75, icon: <Terminal size={18} /> },
    { cat: 'AI & APIs', items: ['Google Gemini', 'Tesseract.js', 'JWT', 'SendGrid'], pct: 70, icon: <Sparkles size={18} /> },
  ],
  experience: [
    {
      role: 'Freelance Full Stack Developer',
      company: 'Self-Employed',
      period: 'Oct 2025 – Jan 2026',
      bullets: [
        'Built Occular — a production B2B SaaS for pharma distributors with Next.js 15, React 19, MongoDB, Redis.',
        'Architected JWT auth, SendGrid pipelines, Leaflet maps, Framer Motion UI, CI/CD on Vercel.',
      ],
      color: '#10b981',
    },
    {
      role: 'Software Engineering Intern',
      company: 'Mittal Alliance',
      period: 'Aug – Sept 2025',
      bullets: [
        'Shipped responsive production web apps with React.js across all major browsers.',
        'Improved Time-to-Interactive by ~25% via lazy loading, code splitting, memoization.',
      ],
      color: '#06b6d4',
    },
    {
      role: 'Software Developer Intern',
      company: 'Xcellent Tutorial',
      period: 'May – July 2025',
      bullets: [
        'Built modular MERN components with JWT auth, RBAC, secure APIs serving 500+ users.',
        'Delivered 6+ CRUD modules across Agile sprints with CI/CD on Render.',
      ],
      color: '#8b5cf6',
    },
  ],
  projects: [
    {
      name: 'Occular',
      desc: 'Full-Stack B2B Pharmaceutical SaaS Platform serving real pharma distributors with inventory, invoicing, and analytics.',
      tech: ['Next.js 15', 'React 19', 'Express', 'MongoDB', 'Redis'],
      gh: 'https://github.com/Captainanujm/Occular',
      live: 'https://www.occular.me',
      color: '#10b981',
      num: '01',
    },
    {
      name: 'HealthScan AI',
      desc: 'AI-powered medical report analyzer using OCR and Google Gemini to extract and explain health data instantly.',
      tech: ['Next.js', 'TypeScript', 'Tesseract.js', 'Gemini API'],
      gh: 'https://github.com/Captainanujm/HealthScan_AI',
      color: '#8b5cf6',
      num: '02',
    },
    {
      name: 'Pass Manager',
      desc: 'Full-stack secure password manager with encrypted vault, auto-generation, and cross-device sync.',
      tech: ['React.js', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      gh: 'https://github.com/Captainanujm/Pass_Manager',
      color: '#06b6d4',
      num: '03',
    },
  ],
  achievements: [
    { text: 'Full Stack Web Dev — Udemy Cert', num: '1' },
    { text: 'DSA Problems Solved', num: '200+' },
    { text: 'LeetCode 100-Day Badge 2025', num: '100' },
    { text: 'GeeksforGeeks Streak', num: '160' },
  ],
  education: {
    degree: 'B.Tech — Computer Science',
    school: 'United College of Engineering and Research, Prayagraj',
    period: '2022 – 2026',
    gpa: '8.0 / 10',
  },
};

/* ─── SCROLL PROGRESS BAR ───────────────────────────────────── */
function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
      <div className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-purple-500 transition-all duration-150 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
        style={{ width: `${progress}%` }} />
    </div>
  );
}

/* ─── CUSTOM CURSOR ─────────────────────────────────────────── */
function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    let mx = 0, my = 0, rx = 0, ry = 0;
    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY; };

    const animate = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      if (dotRef.current) { dotRef.current.style.left = mx - 4 + 'px'; dotRef.current.style.top = my - 4 + 'px'; }
      if (ringRef.current) { ringRef.current.style.left = rx - 20 + 'px'; ringRef.current.style.top = ry - 20 + 'px'; }
      requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', move);
    animate();

    const grow = () => { if (ringRef.current) { ringRef.current.style.width = '56px'; ringRef.current.style.height = '56px'; ringRef.current.style.borderColor = 'rgba(16,185,129,0.6)'; ringRef.current.style.background = 'rgba(16,185,129,0.05)'; } };
    const shrink = () => { if (ringRef.current) { ringRef.current.style.width = '40px'; ringRef.current.style.height = '40px'; ringRef.current.style.borderColor = 'rgba(16,185,129,0.3)'; ringRef.current.style.background = 'transparent'; } };

    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, .interactive').forEach(el => {
        el.removeEventListener('mouseenter', grow);
        el.removeEventListener('mouseleave', shrink);
        el.addEventListener('mouseenter', grow);
        el.addEventListener('mouseleave', shrink);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    document.querySelectorAll('a, button, .interactive').forEach(el => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    return () => {
      document.removeEventListener('mousemove', move);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}

/* ─── TEXT SCRAMBLE ──────────────────────────────────────────── */
function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%';

  const scramble = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    let iteration = 0;
    const interval = setInterval(() => {
      el.innerText = text.split('').map((char, i) => {
        if (i < iteration) return text[i];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 2;
    }, 30);
  }, [text, chars]);

  return (
    <span ref={ref} className={`interactive ${className}`} onMouseEnter={scramble}>
      {text}
    </span>
  );
}

/* ─── MARQUEE ───────────────────────────────────────────────── */
function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="overflow-hidden py-8 relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030303] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030303] to-transparent z-10" />
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 text-sm text-white/10 font-medium tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/30" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ─── TILT CARD ─────────────────────────────────────────────── */
function TiltCard({ children, className = '', glowColor = 'rgba(16,185,129,0.06)' }: {
  children: React.ReactNode; className?: string; glowColor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouse = useCallback((e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(400px circle at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, ${glowColor}, transparent 60%)`;
    }
  }, [glowColor]);

  const handleLeave = useCallback(() => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    if (glowRef.current) glowRef.current.style.opacity = '0';
  }, []);

  return (
    <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} className={`tilt-card relative ${className}`}>
      <div ref={glowRef} className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 pointer-events-none z-0" />
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

/* ─── COUNTER ───────────────────────────────────────────────── */
function Counter({ target }: { target: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const num = parseInt(target.replace(/\D/g, ''));
  const hasPlus = target.includes('+');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        gsap.fromTo(el, { innerText: '0' }, {
          innerText: num,
          duration: 2.5,
          ease: 'power2.out',
          snap: { innerText: 1 },
          onUpdate() {
            el.innerText = Math.round(parseFloat(el.innerText)).toString() + (hasPlus ? '+' : '');
          },
        });
        obs.disconnect();
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [num, hasPlus]);

  return <span ref={ref}>0</span>;
}

/* ─── MAGNETIC BUTTON ───────────────────────────────────────── */
function MagneticBtn({ children, href, className = '' }: {
  children: React.ReactNode; href: string; className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMouse = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate(0, 0)';
  };

  const isExternal = href.startsWith('http') || href.startsWith('mailto');

  return (
    <a ref={ref} href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onMouseMove={handleMouse} onMouseLeave={handleLeave}
      className={`interactive inline-block transition-transform duration-300 ease-out ${className}`}>
      {children}
    </a>
  );
}

/* ─── MOUSE SPOTLIGHT ───────────────────────────────────────── */
function MouseSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (ref.current) {
        ref.current.style.background = `radial-gradient(800px circle at ${e.clientX}px ${e.clientY}px, rgba(16,185,129,0.03), transparent 40%)`;
      }
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return <div ref={ref} className="fixed inset-0 z-[2] pointer-events-none transition-all duration-300" />;
}

/* ─── SECTION HEADER ────────────────────────────────────────── */
function SectionHeader({ num, label, title }: { num: string; label: string; title: string }) {
  return (
    <div className="reveal mb-16">
      <div className="flex items-center gap-4 mb-4">
        <span className="text-[11px] font-mono font-bold text-emerald-500/60 tracking-wider">{num}</span>
        <div className="h-px w-12 bg-gradient-to-r from-emerald-500/30 to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/45 font-semibold">{label}</span>
      </div>
      <h2 className="section-split-title text-5xl sm:text-6xl lg:text-7xl font-black tracking-tighter leading-[0.9]">
        <SplitText text={title} />
      </h2>
    </div>
  );
}

/* ─── MAIN PAGE ─────────────────────────────────────────────── */
export default function Page() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [activeNav, setActiveNav] = useState('hero');
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* ─── Lenis smooth scroll ── */
  useLenis();

  useEffect(() => {
    if (!loaded) return;

    const ctx = gsap.context(() => {

      // ═══════════════════════════════════════════════════════
      // 1. HERO ENTRANCE — Cinematic timeline
      // ═══════════════════════════════════════════════════════
      const heroTl = gsap.timeline({ delay: 0.2 });
      heroTl
        .from('.hero-subtitle', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' })
        .from('.hero-name-first', { y: 80, opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=0.6')
        .from('.hero-name-last', { y: 80, opacity: 0, duration: 1.2, ease: 'power4.out' }, '-=0.9')
        .from('.hero-desc', { y: 30, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
        .from('.hero-cta', { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from('.hero-scroll-indicator', { y: 20, opacity: 0, duration: 0.8, ease: 'power2.out' }, '-=0.3');

      // ═══════════════════════════════════════════════════════
      // 2. PINNED HERO — 3D scene transforms as user scrolls through
      // ═══════════════════════════════════════════════════════
      const heroPinTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: '+=60%',
          scrub: 1,
          pin: false, // Don't actually pin to avoid layout issues, but scrub the transforms
        },
      });
      heroPinTl
        .to('.hero-text-layer', { y: -250, opacity: 0.2, scale: 0.95, ease: 'none' }, 0)
        .to('.hero-3d-layer', { y: -150, scale: 0.7, opacity: 0, ease: 'none' }, 0)
        .to('.hero-buttons-layer', { y: -180, opacity: 0, ease: 'none' }, 0)
        .to('.hero-scroll-indicator', { opacity: 0, y: -40, ease: 'none' }, 0);

      // ═══════════════════════════════════════════════════════
      // 3. CHAR-SPLIT SECTION HEADERS — Characters animate in on scroll
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.section-split-title').forEach((container) => {
        const chars = container.querySelectorAll('.split-char');
        gsap.fromTo(chars, {
          y: 80, opacity: 0, rotateX: -90,
        }, {
          y: 0, opacity: 1, rotateX: 0,
          stagger: 0.03, duration: 1, ease: 'power4.out',
          scrollTrigger: {
            trigger: container,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // ═══════════════════════════════════════════════════════
      // 4. SECTION REVEALS — 3D perspective reveals with timeline
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
        });
        tl.fromTo(el, {
          y: 100, opacity: 0, rotateX: 8, scale: 0.96,
        }, {
          y: 0, opacity: 1, rotateX: 0, scale: 1,
          duration: 1.4, ease: 'power3.out', transformOrigin: 'center top',
        });
      });

      // ═══════════════════════════════════════════════════════
      // 5. STAGGER GROUPS — Cascading 3D reveals
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.stagger-group').forEach((g) => {
        const items = g.querySelectorAll('.stagger-item');
        gsap.fromTo(items, {
          y: 80, opacity: 0, rotateX: 5, scale: 0.95,
        }, {
          y: 0, opacity: 1, rotateX: 0, scale: 1,
          duration: 1, stagger: 0.12, ease: 'power2.out',
          transformOrigin: 'center top',
          scrollTrigger: { trigger: g, start: 'top 82%' },
        });
      });

      // ═══════════════════════════════════════════════════════
      // 6. HORIZONTAL SCROLL PROJECTS — Pin section and scroll horizontally
      // ═══════════════════════════════════════════════════════
      const projectsTrack = document.querySelector('.projects-track') as HTMLElement;
      if (projectsTrack) {
        const totalWidth = projectsTrack.scrollWidth - window.innerWidth + 200;
        gsap.to(projectsTrack, {
          x: -totalWidth,
          ease: 'none',
          scrollTrigger: {
            trigger: '#projects',
            start: 'top top',
            end: () => `+=${totalWidth}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      // ═══════════════════════════════════════════════════════
      // 7. EXPERIENCE TIMELINE — Scrub-linked stagger
      // ═══════════════════════════════════════════════════════
      const expCards = gsap.utils.toArray<HTMLElement>('.exp-card');
      expCards.forEach((card, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'top 40%',
            scrub: 0.8,
          },
        });
        tl.fromTo(card, {
          x: i % 2 === 0 ? -80 : 80,
          y: 60,
          opacity: 0,
          scale: 0.92,
          rotateY: i % 2 === 0 ? 5 : -5,
        }, {
          x: 0, y: 0, opacity: 1, scale: 1, rotateY: 0,
          duration: 1,
          ease: 'power3.out',
        });
      });

      // ═══════════════════════════════════════════════════════
      // 8. SKILL BARS — Animated fill with counting
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.skill-bar-fill').forEach((bar) => {
        gsap.from(bar, {
          scaleX: 0, duration: 1.8, ease: 'power3.out',
          scrollTrigger: { trigger: bar, start: 'top 90%' },
        });
      });

      // ═══════════════════════════════════════════════════════
      // 9. MULTI-LAYER PARALLAX — Different speed layers
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.parallax-bg').forEach((bg) => {
        gsap.fromTo(bg, { y: '-15%' }, {
          y: '15%', ease: 'none',
          scrollTrigger: { trigger: bg.parentElement!, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        });
      });
      gsap.utils.toArray<HTMLElement>('.parallax-orb-slow').forEach((orb) => {
        gsap.fromTo(orb, { y: 60 }, {
          y: -60, ease: 'none',
          scrollTrigger: { trigger: orb.parentElement!, start: 'top bottom', end: 'bottom top', scrub: 1.5 },
        });
      });
      gsap.utils.toArray<HTMLElement>('.parallax-orb-fast').forEach((orb) => {
        gsap.fromTo(orb, { y: 120 }, {
          y: -120, ease: 'none',
          scrollTrigger: { trigger: orb.parentElement!, start: 'top bottom', end: 'bottom top', scrub: 0.3 },
        });
      });
      gsap.utils.toArray<HTMLElement>('.parallax-orb-medium').forEach((orb) => {
        gsap.fromTo(orb, { y: 80 }, {
          y: -80, ease: 'none',
          scrollTrigger: { trigger: orb.parentElement!, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        });
      });

      // ═══════════════════════════════════════════════════════
      // 10. 3D SECTION DEPTH — Perspective transform on scroll
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.depth-section').forEach((section) => {
        gsap.fromTo(section, {
          rotateX: 4, transformPerspective: 1200, transformOrigin: 'center top', scale: 0.96,
        }, {
          rotateX: 0, scale: 1, ease: 'none',
          scrollTrigger: { trigger: section, start: 'top 95%', end: 'top 30%', scrub: 0.5 },
        });
      });

      // ═══════════════════════════════════════════════════════
      // 11. LINE REVEALS & TITLE PARALLAX
      // ═══════════════════════════════════════════════════════
      gsap.utils.toArray<HTMLElement>('.line-reveal').forEach((el) => {
        gsap.from(el, { width: 0, duration: 1.5, ease: 'power3.inOut', scrollTrigger: { trigger: el, start: 'top 90%' } });
      });
      gsap.utils.toArray<HTMLElement>('.section-title-parallax').forEach((title) => {
        gsap.fromTo(title, { y: 30 }, {
          y: -30, ease: 'none',
          scrollTrigger: { trigger: title.parentElement!, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        });
      });

    }, mainRef);

    // Active section tracking
    const sections = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActiveNav(entry.target.id);
      });
    }, { threshold: 0.3 });
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => { ctx.revert(); observer.disconnect(); };
  }, [loaded]);

  return (
    <>
      {/* Loading Screen */}
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}

      <div ref={mainRef} className={`${loaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-500`}>
        <CustomCursor />
        <MouseSpotlight />
        <ScrollProgress />
        <ParticleField />
        <FloatingGeometry />
        <div className="noise" />

        {/* ── NAV ──────────────────────────────────────────── */}
        <nav className="fixed top-0 left-0 right-0 z-50 nav-blur">
          <div className="section-container flex items-center justify-between h-16">
            <a href="#hero" className="interactive text-lg font-black tracking-wider gradient-text">
              &lt;AM/&gt;
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {[
                { label: 'About', id: 'about' },
                { label: 'Skills', id: 'skills' },
                { label: 'Work', id: 'experience' },
                { label: 'Projects', id: 'projects' },
                { label: 'Contact', id: 'contact' },
              ].map((s) => (
                <a key={s.id} href={`#${s.id}`}
                  className={`interactive nav-link relative px-4 py-2 text-[11px] uppercase tracking-[0.12em] transition-all rounded-lg ${
                    activeNav === s.id ? 'text-white bg-white/[0.06]' : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
                  }`}>
                  {s.label}
                  {activeNav === s.id && (
                    <motion.div layoutId="nav-indicator" className="absolute -bottom-px left-2 right-2 h-[2px] bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full" />
                  )}
                </a>
              ))}
              <a href={R.github} target="_blank" rel="noopener noreferrer"
                className="interactive ml-4 p-2.5 rounded-xl hover:bg-white/5 text-white/40 hover:text-white transition-all">
                <Github size={16} />
              </a>
            </div>

            {/* Mobile menu button */}
            <button onClick={() => setMenuOpen(!menuOpen)} className="interactive md:hidden p-2 text-white/40">
              <div className="space-y-1.5">
                <motion.div animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }} className="w-6 h-0.5 bg-current" />
                <motion.div animate={{ opacity: menuOpen ? 0 : 1 }} className="w-6 h-0.5 bg-current" />
                <motion.div animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }} className="w-6 h-0.5 bg-current" />
              </div>
            </button>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-white/[0.04] bg-[#030303]/95 backdrop-blur-2xl"
              >
                <div className="section-container py-6 space-y-1">
                  {[
                    { label: 'About', id: 'about' },
                    { label: 'Skills', id: 'skills' },
                    { label: 'Work', id: 'experience' },
                    { label: 'Projects', id: 'projects' },
                    { label: 'Contact', id: 'contact' },
                  ].map((s) => (
                    <a key={s.id} href={`#${s.id}`} onClick={() => setMenuOpen(false)}
                      className={`block px-4 py-3 text-sm rounded-lg transition-all ${
                        activeNav === s.id ? 'text-white bg-white/[0.04]' : 'text-white/50 hover:text-white/70'
                      }`}>
                      {s.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* ── HERO ──────────────────────────────────────────── */}
        <section id="hero" className="min-h-screen flex flex-col justify-center relative z-10 overflow-hidden" style={{ perspective: '1200px' }}>
          {/* 3D Scene behind everything — parallax layer */}
          <div className="hero-3d-layer absolute inset-0 z-0">
            <HeroScene />
          </div>

          <div className="section-container relative z-10">
            <div className="hero-text-layer max-w-4xl" style={{ perspective: '800px' }}>
              <div className="mb-4">
                <p className="hero-subtitle text-[11px] uppercase tracking-[0.5em] text-emerald-500/60 font-mono flex items-center gap-3">
                  <Sparkles size={13} className="animate-pulse" />
                  <span className="inline-block w-8 h-px bg-emerald-500/40" />
                  Full Stack Developer
                </p>
              </div>
              <div>
                <h1 className="hero-name-first text-7xl sm:text-[8rem] md:text-[11rem] font-black leading-[0.85] tracking-tighter">
                  {R.name.split(' ')[0]}
                </h1>
              </div>
              <div className="pb-4">
                <h1 className="hero-name-last text-7xl sm:text-[8rem] md:text-[11rem] font-black leading-[0.85] tracking-tighter text-emerald-400">
                  {R.name.split(' ')[1]}
                </h1>
              </div>
              <p className="hero-desc max-w-xl text-white/60 text-[15px] leading-[1.9] mt-8 mb-10">
                {R.summary}
              </p>
              <div className="hero-buttons-layer flex items-center gap-4 flex-wrap">
                <MagneticBtn href={`mailto:${R.email}`}
                  className="hero-cta glow-btn group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-[#030303] text-sm font-bold hover:bg-emerald-400 hover:text-[#030303] transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                  <Mail size={16} /> Say Hello
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </MagneticBtn>
                <MagneticBtn href={R.github}
                  className="hero-cta glow-btn inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 text-white/60 text-sm font-medium hover:border-emerald-500/30 hover:text-white transition-all duration-300">
                  <Github size={16} /> GitHub
                </MagneticBtn>
                <MagneticBtn href={R.linkedin}
                  className="hero-cta glow-btn inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/10 text-white/60 text-sm font-medium hover:border-cyan-500/30 hover:text-white transition-all duration-300">
                  <Linkedin size={16} /> LinkedIn
                </MagneticBtn>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.a href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
            className="hero-scroll-indicator interactive absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-[9px] uppercase tracking-[0.25em]">
            <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-emerald-500/30 to-transparent" />
            <ArrowDown size={14} />
          </motion.a>

          {/* Depth parallax grid */}
          <div className="absolute inset-0 pointer-events-none z-0 opacity-30" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }} />

          {/* Parallax depth orbs — hero */}
          <div className="parallax-orb-slow absolute top-[20%] right-[10%] w-[300px] h-[300px] rounded-full bg-emerald-500/[0.03] blur-[80px] pointer-events-none" />
          <div className="parallax-orb-fast absolute bottom-[15%] left-[5%] w-[200px] h-[200px] rounded-full bg-violet-500/[0.04] blur-[60px] pointer-events-none" />
          <div className="parallax-orb-medium absolute top-[60%] right-[30%] w-[150px] h-[150px] rounded-full bg-cyan-500/[0.03] blur-[50px] pointer-events-none" />
        </section>

        {/* ── MARQUEE ──────────────────────────────────────── */}
        <div className="border-y border-white/[0.03] relative z-10">
          <Marquee items={R.allTech} />
        </div>

        {/* ── ABOUT ────────────────────────────────────────── */}
        <section id="about" className="py-40 relative z-10 parallax-section depth-section">
          <div className="parallax-bg absolute inset-0 pointer-events-none">
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-emerald-500/[0.02] rounded-full blur-[120px]" />
          </div>
          {/* Parallax depth orbs */}
          <div className="parallax-orb-slow absolute top-[10%] left-[5%] w-[250px] h-[250px] rounded-full bg-emerald-500/[0.04] blur-[80px] pointer-events-none" />
          <div className="parallax-orb-fast absolute bottom-[20%] right-[8%] w-[180px] h-[180px] rounded-full bg-cyan-500/[0.03] blur-[60px] pointer-events-none" />
          <div className="parallax-orb-medium absolute top-[50%] left-[60%] w-[120px] h-[120px] rounded-full bg-violet-500/[0.03] blur-[50px] pointer-events-none" />
          <div className="section-container relative">
            <div className="section-title-parallax">
              <SectionHeader num="01" label="About" title="Background" />
            </div>
            <div className="grid md:grid-cols-5 gap-14">
              <div className="md:col-span-3 reveal">
                <p className="text-white/60 text-base leading-[2.0] mb-8">
                  {R.summary} I thrive on turning complex problems into elegant, user-friendly solutions that make a real impact.
                  Currently seeking a software engineering role where I can build scalable systems and ship products that matter.
                </p>
                <div className="flex items-center gap-8 text-white/40 text-xs">
                  <span className="flex items-center gap-2"><MapPin size={13} /> Prayagraj, India</span>
                  <span className="flex items-center gap-2"><Calendar size={13} /> Available Now</span>
                </div>
                <div className="line-reveal h-px bg-gradient-to-r from-emerald-500/20 to-transparent mt-10" />
              </div>
              <div className="md:col-span-2 reveal">
                <TiltCard className="glass p-8 rounded-2xl">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-emerald-500/60 font-semibold mb-5 font-mono flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500/40 animate-pulse" />
                    Education
                  </p>
                  <p className="text-base font-bold text-white">{R.education.degree}</p>
                  <p className="text-[13px] text-white/45 mt-2">{R.education.school}</p>
                  <div className="flex items-center gap-4 mt-5">
                    <span className="text-[10px] text-white/30 font-mono">{R.education.period}</span>
                    <span className="tag">GPA: {R.education.gpa}</span>
                  </div>
                </TiltCard>
              </div>
            </div>
          </div>
        </section>

        {/* ── SKILLS ──────────────────────────────────────── */}
        <section id="skills" className="py-40 relative z-10 parallax-section depth-section">
          <div className="parallax-bg absolute inset-0 pointer-events-none">
            <div className="absolute bottom-20 left-0 w-[600px] h-[600px] bg-cyan-500/[0.02] rounded-full blur-[120px]" />
          </div>
          {/* Parallax depth orbs */}
          <div className="parallax-orb-fast absolute top-[15%] right-[10%] w-[220px] h-[220px] rounded-full bg-cyan-500/[0.04] blur-[70px] pointer-events-none" />
          <div className="parallax-orb-slow absolute bottom-[10%] left-[15%] w-[280px] h-[280px] rounded-full bg-emerald-500/[0.03] blur-[90px] pointer-events-none" />
          <div className="parallax-orb-medium absolute top-[45%] right-[40%] w-[160px] h-[160px] rounded-full bg-violet-500/[0.03] blur-[60px] pointer-events-none" />
          <div className="section-container relative">
            <div className="section-title-parallax">
              <SectionHeader num="02" label="Skills" title="Tech Stack" />
            </div>

            {/* 3D Skills Orbit */}
            <div className="reveal mb-16">
              <SkillsOrbit />
            </div>

            {/* Skill cards grid */}
            <div className="stagger-group grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {R.skills.map((g) => (
                <TiltCard key={g.cat} className="stagger-item glass p-7 rounded-2xl group hover:border-white/[0.1] transition-all duration-500">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <span className="text-emerald-500/40 group-hover:text-emerald-500/80 transition-colors">{g.icon}</span>
                      <h3 className="text-xs font-semibold text-white/60 uppercase tracking-wider group-hover:text-white/80 transition-colors">{g.cat}</h3>
                    </div>
                    <span className="text-[11px] text-emerald-500/50 font-mono font-bold">{g.pct}%</span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {g.items.map((s) => <span key={s} className="tag">{s}</span>)}
                  </div>
                  <div className="skill-bar">
                    <div className="skill-bar-fill" style={{ width: `${g.pct}%` }} />
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ──────────────────────────────────── */}
        <section id="experience" className="py-40 relative z-10 parallax-section depth-section">
          <div className="parallax-bg absolute inset-0 pointer-events-none">
            <div className="absolute top-40 right-20 w-[400px] h-[400px] bg-violet-500/[0.02] rounded-full blur-[100px]" />
          </div>
          {/* Parallax depth orbs */}
          <div className="parallax-orb-slow absolute top-[20%] right-[5%] w-[200px] h-[200px] rounded-full bg-violet-500/[0.04] blur-[70px] pointer-events-none" />
          <div className="parallax-orb-fast absolute bottom-[30%] left-[8%] w-[180px] h-[180px] rounded-full bg-emerald-500/[0.03] blur-[60px] pointer-events-none" />
          <div className="parallax-orb-medium absolute top-[60%] right-[35%] w-[140px] h-[140px] rounded-full bg-cyan-500/[0.03] blur-[50px] pointer-events-none" />
          <div className="section-container relative">
            <div className="section-title-parallax">
              <SectionHeader num="03" label="Experience" title="Where I've Worked" />
            </div>
            <div className="stagger-group relative">
              {/* Timeline line */}
              <div className="absolute left-[15px] top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500/30 via-cyan-500/20 via-violet-500/20 to-transparent hidden md:block" />
              <div className="space-y-6">
                {R.experience.map((e, i) => (
                  <TiltCard key={i} className="exp-card stagger-item glass p-8 rounded-2xl md:ml-14 relative group" glowColor={`${e.color}12`}>
                    {/* Timeline dot */}
                    <div className="absolute left-[-35px] top-10 hidden md:flex items-center justify-center">
                      <div className="w-[11px] h-[11px] rounded-full border-2 group-hover:scale-125 transition-transform" style={{ borderColor: e.color, backgroundColor: `${e.color}30` }} />
                      <div className="absolute w-[25px] h-[25px] rounded-full animate-ping opacity-20" style={{ backgroundColor: e.color }} />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">{e.role}</h3>
                        <p className="text-xs text-white/40 mt-1">{e.company}</p>
                      </div>
                      <span className="tag whitespace-nowrap">{e.period}</span>
                    </div>
                    <ul className="space-y-3">
                      {e.bullets.map((b, j) => (
                        <li key={j} className="flex gap-3 text-[13px] text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                          <ChevronRight size={12} className="mt-1 flex-shrink-0" style={{ color: `${e.color}60` }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    {/* Accent line */}
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `linear-gradient(90deg, ${e.color}40, transparent)` }} />
                  </TiltCard>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ──────────────────────────────────────── */}
        <section id="projects" className="py-40 relative z-10 parallax-section depth-section">
          <div className="parallax-bg absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-emerald-500/[0.015] rounded-full blur-[150px]" />
          </div>
          {/* Parallax depth orbs */}
          <div className="parallax-orb-fast absolute top-[10%] left-[5%] w-[250px] h-[250px] rounded-full bg-emerald-500/[0.04] blur-[80px] pointer-events-none" />
          <div className="parallax-orb-slow absolute bottom-[15%] right-[10%] w-[300px] h-[300px] rounded-full bg-cyan-500/[0.03] blur-[100px] pointer-events-none" />
          <div className="parallax-orb-medium absolute top-[50%] left-[60%] w-[180px] h-[180px] rounded-full bg-violet-500/[0.04] blur-[70px] pointer-events-none" />
          
          <div className="section-container relative mb-12">
            <div className="section-title-parallax">
              <SectionHeader num="04" label="Projects" title="Featured Work" />
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="projects-track flex gap-8 px-[10vw] w-max">
              {R.projects.map((p) => (
                <TiltCard key={p.name} className="glass rounded-2xl overflow-hidden group relative w-[80vw] md:w-[60vw] max-w-4xl flex-shrink-0" glowColor={`${p.color}12`}>
                  <div className="p-10 sm:p-12 relative">
                    {/* Number watermark */}
                    <span className="absolute top-4 right-8 text-[120px] font-black leading-none pointer-events-none select-none"
                      style={{ color: `${p.color}06` }}>
                      {p.num}
                    </span>

                    {/* Accent line */}
                    <div className="w-12 h-1 rounded-full mb-8 transition-all duration-700 group-hover:w-24"
                      style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color}40)` }} />

                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
                      <div className="flex-1">
                        <h3 className="text-3xl font-black text-white mb-3 flex items-center gap-4">
                          {p.name}
                          <a href={p.gh} target="_blank" rel="noopener noreferrer"
                            className="interactive text-white/10 hover:text-white transition-colors">
                            <ArrowUpRight size={22} />
                          </a>
                        </h3>
                        <p className="text-sm text-white/45 mb-6 max-w-xl leading-[1.8]">{p.desc}</p>
                        <div className="flex flex-wrap gap-2 mb-8">
                          {p.tech.map((t) => <span key={t} className="tag">{t}</span>)}
                        </div>
                        <div className="flex gap-4">
                          <MagneticBtn href={p.gh}
                            className="glow-btn flex items-center gap-2 px-6 py-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-white/60 text-xs font-medium border border-white/[0.06] transition-all">
                            <Github size={14} /> Source Code
                          </MagneticBtn>
                          {p.live && (
                            <MagneticBtn href={p.live}
                              className="glow-btn flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold border transition-all hover:shadow-lg"
                              >
                              <span className="flex items-center gap-2" style={{ color: p.color }}>
                                <ExternalLink size={14} /> Live Demo
                              </span>
                            </MagneticBtn>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Bottom glow line */}
                  <div className="h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: `linear-gradient(90deg, transparent, ${p.color}30, transparent)` }} />
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── ACHIEVEMENTS ──────────────────────────────────── */}
        <section className="py-40 relative z-10 depth-section">
          {/* Parallax depth orbs */}
          <div className="parallax-orb-medium absolute top-[30%] left-[10%] w-[200px] h-[200px] rounded-full bg-emerald-500/[0.03] blur-[70px] pointer-events-none" />
          <div className="parallax-orb-fast absolute bottom-[20%] right-[15%] w-[150px] h-[150px] rounded-full bg-cyan-500/[0.04] blur-[60px] pointer-events-none" />
          <div className="section-container relative">
            <div className="section-title-parallax">
              <SectionHeader num="05" label="Achievements" title="Milestones" />
            </div>
            <div className="stagger-group grid grid-cols-2 lg:grid-cols-4 gap-5">
              {R.achievements.map((a, i) => (
                <TiltCard key={i} className="stagger-item glass p-10 rounded-2xl text-center group">
                  <p className="text-5xl sm:text-6xl font-black gradient-text mb-4">
                    <Counter target={a.num} />
                  </p>
                  <p className="text-[11px] text-white/35 leading-snug uppercase tracking-wider group-hover:text-white/60 transition-colors">{a.text}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT CTA ──────────────────────────────────── */}
        <section id="contact" className="py-40 relative z-10 parallax-section depth-section">
          <div className="parallax-bg absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/[0.02] rounded-full blur-[120px]" />
          </div>
          {/* Parallax depth orbs */}
          <div className="parallax-orb-slow absolute top-[15%] right-[20%] w-[250px] h-[250px] rounded-full bg-violet-500/[0.04] blur-[80px] pointer-events-none" />
          <div className="parallax-orb-fast absolute bottom-[25%] left-[10%] w-[200px] h-[200px] rounded-full bg-emerald-500/[0.03] blur-[70px] pointer-events-none" />
          <div className="section-container relative">
            <div className="reveal text-center max-w-3xl mx-auto mb-16">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-[11px] font-mono font-bold text-emerald-500/60 tracking-wider">06</span>
                <div className="h-px w-12 bg-gradient-to-r from-emerald-500/30 to-transparent" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-semibold">Contact</span>
              </div>
              <h2 className="text-5xl sm:text-7xl font-black mb-6 tracking-tighter">
                Let&apos;s Build<br />
                <span className="gradient-text">Something Great</span>
              </h2>
              <p className="text-white/45 text-sm">Open to full-time roles, freelance opportunities, and collaborations.</p>
            </div>
            <div className="stagger-group flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
              {[
                { icon: <Mail size={18} />, label: 'Email', value: R.email, href: `mailto:${R.email}` },
                { icon: <Phone size={18} />, label: 'Phone', value: R.phone, href: `tel:${R.phone}` },
                { icon: <Github size={18} />, label: 'GitHub', value: 'Captainanujm', href: R.github },
                { icon: <Linkedin size={18} />, label: 'LinkedIn', value: 'Anuj Mishra', href: R.linkedin },
                { icon: <Code2 size={18} />, label: 'LeetCode', value: '_captain_anuj_', href: R.leetcode },
              ].map((c) => (
                <MagneticBtn key={c.label} href={c.href}
                  className="stagger-item glass px-7 py-5 rounded-2xl flex items-center gap-5 group hover:border-white/[0.1] transition-all duration-300">
                  <span className="text-white/25 group-hover:text-emerald-500 transition-colors duration-300">{c.icon}</span>
                  <div className="text-left min-w-0">
                    <p className="text-[9px] uppercase tracking-[0.15em] text-white/25 font-semibold">{c.label}</p>
                    <p className="text-[13px] text-white/55 group-hover:text-white transition-colors truncate">{c.value}</p>
                  </div>
                </MagneticBtn>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────────── */}
        <footer className="py-12 border-t border-white/[0.03] relative z-10">
          <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-white/30 font-mono">© 2025 Anuj Mishra — All rights reserved</p>
            <p className="text-[10px] text-white/30">
              Crafted with <span className="gradient-text font-bold">Three.js</span>, <span className="gradient-text font-bold">GSAP</span>, & <span className="gradient-text font-bold">Next.js</span>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
