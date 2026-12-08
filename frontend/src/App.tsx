import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight,
  Dumbbell, Instagram, Menu, MoveUpRight, Play, Sparkles, X, Zap,
} from 'lucide-react';
import { faqs, photo, plans, programs, trainers } from './data';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api';
const navItems = [['About', '/about'], ['Programs', '/programs'], ['Trainers', '/trainers'], ['Membership', '/membership'], ['Contact', '/contact']];

function useReveal(route: string) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return <header className="site-header">
    <Link className="brand" to="/" aria-label="Northstar home"><span className="brand-mark"><Dumbbell size={17} strokeWidth={2.5} /></span><span>NORTHSTAR<span className="brand-small">FITNESS CLUB</span></span></Link>
    <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
      {navItems.map(([label, path]) => <NavLink key={path} to={path} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>)}
      <Link to="/membership" className="nav-cta">Start your journey <ArrowUpRight size={15} /></Link>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div className="footer-main">
      <div><Link className="brand footer-brand" to="/"><span className="brand-mark"><Dumbbell size={17} /></span><span>NORTHSTAR<span className="brand-small">FITNESS CLUB</span></span></Link><p className="footer-note">A better kind of strong.<br />Made for real life, right here.</p><a className="social-link" href="https://www.instagram.com/" target="_blank" rel="noreferrer">Follow our journey <Instagram size={15} /></a></div>
      <div className="footer-links"><span className="eyebrow">EXPLORE</span>{navItems.map(([label, path]) => <Link key={path} to={path}>{label}</Link>)}</div>
      <div className="footer-links"><span className="eyebrow">COME SAY HI</span><a href="https://maps.google.com/?q=125+Studio+Lane+Portland+OR" target="_blank" rel="noreferrer">125 Studio Lane<br />Portland, OR 97205</a><a href="tel:+15035550128">(503) 555-0128</a><a href="mailto:hello@northstar.fit">hello@northstar.fit</a></div>
      <div className="footer-signoff"><span className="eyebrow">YOUR NEXT CHAPTER</span><p>Stronger starts<br /><em>right here.</em></p><Link to="/membership" className="round-link" aria-label="Explore membership"><ArrowUpRight /></Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Northstar Fitness Club</span><span>Built for every body.</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return show ? <button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowDown className="up-arrow" size={17} /></button> : null;
}

function App() {
  const location = useLocation();
  useReveal(location.pathname);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/programs" element={<Programs />} />
    <Route path="/trainers" element={<Trainers />} />
    <Route path="/membership" element={<Membership />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="*" element={<NotFound />} />
  </Routes></main><Footer /><BackToTop /></>;
}

function SectionHeading({ label, title, copy, light = false }: { label: string; title: ReactNode; copy?: string; light?: boolean }) {
  return <div className={`section-heading reveal ${light ? 'light-text' : ''}`}><span className="eyebrow"><span className="eyebrow-dot" />{label}</span><div className="heading-row"><h2>{title}</h2>{copy && <p>{copy}</p>}</div></div>;
}

function Hero() {
  return <section className="hero" id="top">
    <img className="hero-image" src={photo('photo-1534438327276-14e5300c3a48', 2000)} alt="Members training together in a bright, modern gym" />
    <div className="hero-shade" />
    <div className="hero-content"><span className="hero-kicker"><span className="live-dot" /> A DIFFERENT KIND OF GYM</span><h1>BUILD YOUR<br /><em>STRONGER</em> SELF.</h1><p>A place to find your people, move with purpose, and feel good in your own skin. Wherever you’re starting, you belong here.</p><div className="hero-actions"><Link className="button button-accent" to="/membership">Find your membership <ArrowUpRight size={17} /></Link><Link className="button button-outline" to="/programs"><Play size={14} fill="currentColor" /> Explore our programs</Link></div></div>
    <div className="hero-side-note">GOOD ENERGY. REAL PEOPLE. <span>PORTLAND, OR</span></div>
    <div className="hero-bottom"><span>SCROLL TO FEEL THE DIFFERENCE <ArrowDown size={15} /></span><span className="hero-index">01 <i /> 04</span></div>
  </section>;
}

function AnimatedNumber({ value }: { value: number }) {
  const numberRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = numberRef.current;
    if (!element) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        element.textContent = `${value.toLocaleString()}+`;
        return;
      }
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(value * eased).toLocaleString()}+`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={numberRef}>0+</span>;
}

function Stats() {
  const items = [[1500, 'good humans'], [25, 'expert coaches'], [50, 'weekly classes'], [10, 'years together']] as const;
  return <section className="stats-strip"><div className="stats-intro">A little more than<br />just a gym.</div>{items.map(([number, text]) => <div className="stat" key={text}><strong><AnimatedNumber value={number} /></strong><span>{text}</span></div>)}</section>;
}

function ProgramCards({ limit }: { limit?: number }) {
  return <div className="program-grid">{programs.slice(0, limit).map((program, i) => <Link className={`program-card reveal ${i === 0 ? 'program-card-large' : ''}`} to="/programs" key={program.title}>
    <img src={photo(program.image, 850)} alt="" loading="lazy" /><div className="card-shade" /><span className="program-number">0{i + 1}</span><div className="program-info"><span className="eyebrow">{program.category}</span><h3>{program.title}</h3><span className="program-meta">{program.duration} <i /> {program.level}</span></div><span className="card-arrow"><ArrowUpRight size={17} /></span>
  </Link>)}</div>;
}

function AboutPreview() {
  return <section className="about-preview section-pad"><div className="about-image-wrap reveal"><img src={photo('photo-1517836357463-d25dfeac3438', 1100)} alt="A member enjoying a focused strength training session" loading="lazy" /><span className="image-caption">A SPACE TO SHOW UP AS YOU ARE.</span><div className="image-stamp"><span>MOVE WELL.</span><b>LIVE</b><span>FEEL GOOD.</span></div></div><div className="about-copy reveal"><span className="eyebrow"><span className="eyebrow-dot" />THE NORTHSTAR FEELING</span><h2>Strong looks<br /><em>different</em> on<br />everyone.</h2><p>We built Northstar around a simple idea: fitness should add to your life, not take it over. No intimidation. No quick fixes. Just great coaching, room to grow, and people who are glad you showed up.</p><Link className="text-link" to="/about">Get to know us <ArrowRight size={16} /></Link><div className="about-mini-stat"><strong>10<span>+</span></strong><span>years helping Portland<br />feel a little stronger</span></div></div></section>;
}

function WhyUs() {
  const reasons = [
    ['01', 'Coaching that gets you', 'Real humans, thoughtful guidance, and no clipboard judgement. Our coaches remember your name and what you’re working towards.'],
    ['02', 'A space that feels like yours', 'Beautifully equipped, never intimidating. Move at your pace and make the room your own.'],
    ['03', 'Progress made to last', 'No 30-day transformations. Just smarter sessions, good habits, and small wins that add up to something big.'],
  ];
  return <section className="why-section section-pad"><SectionHeading label="WHY NORTHSTAR" title={<>A better kind<br />of <em>strong.</em></>} copy="Good training should meet you where you are — and help you see what's possible from here." /><div className="why-layout"><div className="why-photo reveal"><img src={photo('photo-1534438327276-14e5300c3a48', 900)} alt="Northstar's welcoming strength training floor" loading="lazy" /><span className="photo-tag">YOUR SPACE. YOUR PACE.</span></div><div className="reason-list">{reasons.map(([number, title, body]) => <article className="reason reveal" key={number}><span className="reason-number">{number}</span><div><h3>{title}</h3><p>{body}</p></div><ArrowUpRight size={17} /></article>)}</div></div></section>;
}

function TrainerPreview() {
  return <section className="trainer-section section-pad"><SectionHeading label="GOOD PEOPLE, GREAT COACHES" title={<>Your team,<br /><em>in your corner.</em></>} copy="No drill sergeants. Just really good people who know their stuff, love what they do, and want you to win." /><div className="trainer-grid">{trainers.slice(0, 3).map((trainer, i) => <Link className="trainer-card reveal" to="/trainers" key={trainer.name}><div className="trainer-image"><img src={photo(trainer.image, 750)} alt={trainer.name} loading="lazy" /><span className="trainer-index">0{i + 1}</span><span className="trainer-open"><ArrowUpRight size={18} /></span></div><div className="trainer-meta"><div><h3>{trainer.name}</h3><p>{trainer.role}</p></div><span>{trainer.experience}</span></div></Link>)}</div><Link className="text-link trainer-link" to="/trainers">Meet all our coaches <ArrowRight size={16} /></Link></section>;
}

function Pricing({ compact = false }: { compact?: boolean }) {
  const [yearly, setYearly] = useState(false);
  return <section className={`pricing-section section-pad ${compact ? 'pricing-compact' : ''}`}><SectionHeading label="MEMBERSHIP, MADE SIMPLE" title={<>Find your<br /><em>kind of strong.</em></>} copy="No hidden fees, no joining fee, no weird stuff. Just a plan that fits your life." /><div className="pricing-controls"><span>MONTHLY</span><button aria-label="Toggle yearly pricing" aria-pressed={yearly} className={`switch ${yearly ? 'on' : ''}`} onClick={() => setYearly(!yearly)}><span /></button><span>YEARLY <i>BEST VALUE</i></span></div><div className="pricing-grid">{plans.map((plan, i) => <article className={`price-card reveal ${plan.featured ? 'featured' : ''}`} key={plan.name}>{plan.featured && <span className="popular-tag">THE PEOPLE’S FAVOURITE</span>}<span className="price-number">0{i + 1}</span><h3>{plan.name}</h3><p className="plan-description">{plan.description}</p><div className="price"><strong>${yearly ? plan.yearly : plan.monthly}</strong><span>/ month<br />{yearly ? 'billed yearly' : 'billed monthly'}</span></div><ul>{plan.benefits.map((benefit) => <li key={benefit}><Check size={15} />{benefit}</li>)}</ul><Link className={plan.featured ? 'button button-accent full-button' : 'button button-dark full-button'} to={`/contact?plan=${encodeURIComponent(plan.name)}`}>Choose {plan.name} <ArrowUpRight size={16} /></Link></article>)}</div><p className="pricing-footnote">All memberships include a no-pressure first visit. <Link to="/contact">Questions? We’re here.</Link></p></section>;
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const quotes = [
    { quote: 'I used to think gyms weren’t for me. Northstar changed that completely. Now it’s the best part of my week.', name: 'Taylor M.', detail: 'Member since 2022', initials: 'TM' },
    { quote: 'The coaches meet you exactly where you are. I feel stronger, more confident, and genuinely look forward to coming in.', name: 'Morgan R.', detail: 'Member since 2021', initials: 'MR' },
    { quote: 'It’s the first place I’ve found that cares about how you feel as much as how much you can lift. That makes all the difference.', name: 'Alex J.', detail: 'Member since 2023', initials: 'AJ' },
  ];
  return <section className="testimonial-section section-pad"><div className="testimonial-left reveal"><span className="eyebrow"><span className="eyebrow-dot" />GOOD WORDS FROM GOOD PEOPLE</span><span className="quote-mark">“</span><blockquote>{quotes[active].quote}</blockquote><div className="quote-author"><span className="avatar">{quotes[active].initials}</span><span><b>{quotes[active].name}</b><small>{quotes[active].detail}</small></span></div><div className="quote-controls"><button aria-label="Previous testimonial" onClick={() => setActive((active + quotes.length - 1) % quotes.length)}><ChevronLeft /></button><span>0{active + 1} <i /> 0{quotes.length}</span><button aria-label="Next testimonial" onClick={() => setActive((active + 1) % quotes.length)}><ChevronRight /></button></div></div><div className="testimonial-image reveal"><img src={photo('photo-1535713875002-d1d0cf377fde', 850)} alt={`Northstar member ${quotes[active].name}`} loading="lazy" /><div className="member-since"><Sparkles size={16} /><span>STRONGER, TOGETHER</span></div></div></section>;
}

function Gallery() {
  const images = ['photo-1534438327276-14e5300c3a48', 'photo-1544367567-0f2fcb009e0b', 'photo-1583454110551-21f2fa2afe61', 'photo-1517836357463-d25dfeac3438'];
  const [selected, setSelected] = useState<number | null>(null);
  return <section className="gallery-section section-pad"><SectionHeading label="LIFE AT NORTHSTAR" title={<>Good energy,<br /><em>all around.</em></>} copy="Take a little look around. The playlist’s even better in person." /><div className="gallery-grid">{images.map((image, i) => <button className={`gallery-tile gallery-tile-${i + 1} reveal`} key={image} onClick={() => setSelected(i)} aria-label={`Open gallery image ${i + 1}`}><img src={photo(image, 900)} alt={['Training floor at Northstar', 'Members in a yoga class', 'Strength training space', 'Member working out'][i]} loading="lazy" /><span><MoveUpRight size={18} /></span></button>)}</div>{selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close gallery"><X /></button><button className="lightbox-nav prev" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); setSelected((selected + images.length - 1) % images.length); }}><ChevronLeft /></button><img src={photo(images[selected], 1600)} alt="Northstar gym gallery" onClick={(event) => event.stopPropagation()} /><button className="lightbox-nav next" aria-label="Next image" onClick={(event) => { event.stopPropagation(); setSelected((selected + 1) % images.length); }}><ChevronRight /></button></div>}</section>;
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return <section className="faq-section section-pad"><div className="faq-intro reveal"><span className="eyebrow"><span className="eyebrow-dot" />A FEW THINGS YOU MIGHT BE WONDERING</span><h2>Good questions.<br /><em>Honest answers.</em></h2><p>Still curious? We’re real people and we’re always happy to chat.</p><Link className="text-link" to="/contact">Talk to our team <ArrowRight size={16} /></Link></div><div className="faq-list">{faqs.map((faq, i) => <article className={`faq-item reveal ${open === i ? 'faq-open' : ''}`} key={faq.question}><button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}><span>0{i + 1}</span><strong>{faq.question}</strong><ChevronDown size={18} /></button>{open === i && <p>{faq.answer}</p>}</article>)}</div></section>;
}

function VisitSection() {
  return <section className="visit-section"><div className="visit-image"><img src={photo('photo-1534438327276-14e5300c3a48', 1500)} alt="Visit the Northstar Fitness Club in Portland" loading="lazy" /></div><div className="visit-content reveal"><span className="eyebrow"><span className="eyebrow-dot" />YOUR NEW FAVOURITE PLACE</span><h2>Come on in.<br /><em>We saved you<br />a spot.</em></h2><p>125 Studio Lane<br />Portland, OR 97205</p><div className="visit-hours"><span>MON–FRI <b>5:30 AM — 10 PM</b></span><span>SAT–SUN <b>7 AM — 8 PM</b></span></div><Link className="button button-accent" to="/contact">Plan your first visit <ArrowUpRight size={17} /></Link></div></section>;
}

function Home() {
  return <><Hero /><Stats /><section className="program-section section-pad"><SectionHeading label="FIND YOUR FLOW" title={<>Move in a way<br />that <em>moves you.</em></>} copy="Big energy or slow and steady. There’s a spot on the schedule with your name on it." /><ProgramCards limit={4} /><Link className="text-link" to="/programs">Explore all programs <ArrowRight size={16} /></Link></section><AboutPreview /><WhyUs /><TrainerPreview /><Pricing compact /><Testimonials /><Gallery /><FAQ /><VisitSection /></>;
}

function PageHero({ label, title, copy, image }: { label: string; title: ReactNode; copy: string; image: string }) {
  return <section className="page-hero" id="top"><img src={photo(image, 1800)} alt="" /><div className="page-hero-overlay" /><div className="page-hero-content"><span className="eyebrow"><span className="eyebrow-dot" />{label}</span><h1>{title}</h1><p>{copy}</p></div><span className="page-hero-index">NORTHSTAR / {label}</span></section>;
}

function About() {
  return <><PageHero label="OUR STORY" title={<>Built for the<br /><em>long run.</em></>} copy="A neighborhood club with a big heart, a thoughtful approach, and room for every kind of strong." image="photo-1517836357463-d25dfeac3438" /><Stats /><section className="story-section section-pad"><div className="story-lead reveal"><span className="eyebrow"><span className="eyebrow-dot" />A NOTE FROM OUR FOUNDERS</span><h2>Fitness is a<br /><em>feeling.</em></h2></div><div className="story-body reveal"><p className="story-large">We opened Northstar because we wanted a gym that felt less like a test you had to pass, and more like a place you could just be.</p><p>That was ten years ago. Since then, we’ve grown into a community of people who show up for all sorts of reasons: for their energy, their confidence, their headspace, and each other.</p><p>Our mission is still the same: help people feel more at home in their bodies. We believe great coaching should be kind, progress should be personal, and the strongest thing you can do is keep showing up.</p><span className="signature">The Northstar team <ArrowDownRight size={22} /></span></div></section><section className="philosophy-section"><div className="philosophy-image"><img src={photo('photo-1544367567-0f2fcb009e0b', 1100)} alt="Mindful movement class at Northstar" loading="lazy" /></div><div className="philosophy-copy reveal"><span className="eyebrow"><span className="eyebrow-dot" />OUR PHILOSOPHY</span><h2>Less pressure.<br /><em>More possibility.</em></h2><p>We don’t believe in earning your rest or punishing yourself into progress. We do believe in good form, joyful movement, and celebrating the little wins along the way.</p><ul><li><Check />Every body is welcome here</li><li><Check />Progress is personal, always</li><li><Check />Good people make good habits</li></ul></div></section><section className="facility-section section-pad"><SectionHeading label="ROOM TO FIND YOUR THING" title={<>Made for the way<br />you <em>want to move.</em></>} copy="Thoughtfully designed spaces, proper equipment, and everything you need to make a little time for yourself." /><div className="facility-grid"><div className="facility-large"><img src={photo('photo-1534438327276-14e5300c3a48', 1200)} alt="The Northstar open training floor" loading="lazy" /><span>01 — THE TRAINING FLOOR</span></div><div><img src={photo('photo-1518611012118-696072aa579a', 750)} alt="Quiet space for mobility and yoga" loading="lazy" /><span>02 — THE STUDIO</span></div><div><img src={photo('photo-1517836357463-d25dfeac3438', 750)} alt="Northstar member training" loading="lazy" /><span>03 — YOUR RESET SPACE</span></div></div></section><VisitSection /></>;
}

function Programs() {
  return <><PageHero label="FIND YOUR FLOW" title={<>Movement for<br /><em>your kind of life.</em></>} copy="Different goals, different energy, same great people. Find the session that feels right for you." image="photo-1583454110551-21f2fa2afe61" /><section className="all-programs section-pad"><div className="program-filter-note"><span>8 WAYS TO MOVE</span><span>ALL LEVELS WELCOME <Sparkles size={14} /></span></div><ProgramCards /></section><div className="program-bottom-cta"><div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>We’ll help you<br /><em>find your thing.</em></h2></div><Link className="button button-accent" to="/contact">Talk with a coach <ArrowUpRight size={17} /></Link></div></>;
}

function Trainers() {
  const [active, setActive] = useState<string | null>(null);
  return <><PageHero label="YOUR PEOPLE" title={<>Good coaches.<br /><em>Even better humans.</em></>} copy="A little knowledge, a lot of care, and a genuine interest in helping you feel your best." image="photo-1571019613454-1cb2f99b2d8b" /><section className="all-trainers section-pad"><div className="trainer-directory">{trainers.map((trainer, i) => <article className={`directory-card reveal ${active === trainer.name ? 'directory-active' : ''}`} key={trainer.name}><button className="directory-image" onClick={() => setActive(active === trainer.name ? null : trainer.name)} aria-expanded={active === trainer.name} aria-label={`${active === trainer.name ? 'Close' : 'View'} ${trainer.name}'s profile`}><img src={photo(trainer.image, 900)} alt={trainer.name} loading="lazy" /><span className="trainer-index">0{i + 1}</span><span className="trainer-open"><ArrowUpRight size={18} /></span></button><div className="directory-details"><div className="trainer-meta"><div><h3>{trainer.name}</h3><p>{trainer.role}</p></div><span>{trainer.experience}</span></div><div className="trainer-specialty">{trainer.specialty}</div>{active === trainer.name && <div className="trainer-bio"><p>{trainer.bio}</p><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label={`${trainer.name} on Instagram`}><Instagram size={16} /> Follow coach</a></div>}</div></article>)}</div></section><div className="coach-cta"><Zap /><p>Good coaching starts with a good conversation.</p><Link className="text-link" to="/contact">Meet a coach <ArrowRight size={16} /></Link></div></>;
}

function Membership() {
  return <><PageHero label="MEMBERSHIP" title={<>A little room<br /><em>to grow.</em></>} copy="Straightforward memberships, thoughtful coaching, and a community that feels like yours from day one." image="photo-1534438327276-14e5300c3a48" /><Pricing /><section className="membership-note section-pad"><div><span className="eyebrow"><span className="eyebrow-dot" />NO PRESSURE. EVER.</span><h2>Try us on<br /><em>for size.</em></h2><p>We’d rather you feel the Northstar difference before making a decision. Your first visit is on us.</p></div><Link className="button button-accent" to="/contact">Book a complimentary visit <ArrowUpRight size={17} /></Link></section><FAQ /></>;
}

function Contact() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [notice, setNotice] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(() => new URLSearchParams(window.location.search).get('plan') ?? '');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setStatus('loading');
    setNotice('');
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const detail = await response.json().catch(() => null);
        throw new Error(Array.isArray(detail?.message) ? detail.message.join(' ') : detail?.message ?? 'We couldn’t send that just now.');
      }
      const result = await response.json();
      setStatus('success');
      setNotice(result.notice);
      form.reset();
      setSelectedPlan('');
    } catch (error) {
      setStatus('error');
      setNotice(error instanceof Error ? `${error.message} Please try again or email hello@northstar.fit.` : 'Something went wrong. Please try again.');
    }
  }
  return <><PageHero label="SAY HELLO" title={<>Your first step<br /><em>starts here.</em></>} copy="Questions, a curious feeling, or just want to see the place? We’d love to hear from you." image="photo-1571019613454-1cb2f99b2d8b" /><section className="contact-layout section-pad"><div className="contact-details reveal"><span className="eyebrow"><span className="eyebrow-dot" />WE’RE EASY TO FIND</span><h2>Real people.<br /><em>Real answers.</em></h2><p>Come by for a look, give us a call, or send a note. No hard sell — promise.</p><div className="contact-detail"><span>COME VISIT</span><a href="https://maps.google.com/?q=125+Studio+Lane+Portland+OR" target="_blank" rel="noreferrer">125 Studio Lane<br />Portland, OR 97205 <ArrowUpRight size={14} /></a></div><div className="contact-detail"><span>CALL OR EMAIL</span><a href="tel:+15035550128">(503) 555-0128</a><a href="mailto:hello@northstar.fit">hello@northstar.fit</a></div><div className="contact-detail"><span>OPENING HOURS</span><p>MON–FRI <b>5:30 AM — 10 PM</b></p><p>SAT–SUN <b>7 AM — 8 PM</b></p></div><a className="map-placeholder" href="https://maps.google.com/?q=125+Studio+Lane+Portland+OR" target="_blank" rel="noreferrer"><span className="map-pin"><ArrowUpRight size={18} /></span><span>Find us in Northwest Portland</span><small>OPEN IN GOOGLE MAPS ↗</small><div className="map-lines" /></a></div><div className="contact-form-wrap reveal"><span className="eyebrow">DROP US A NOTE</span><h3>What’s on your mind?</h3>{status === 'success' && <div className="form-message success" role="status"><Check size={18} /><span>Thanks for reaching out. We can’t wait to meet you.<small>{notice}</small></span></div>}{status === 'error' && <div className="form-message error" role="alert">{notice}</div>}<form onSubmit={submit}><div className="form-row"><label>YOUR NAME<input required name="name" minLength={2} maxLength={100} placeholder="Jamie Smith" autoComplete="name" /></label><label>EMAIL ADDRESS<input required name="email" type="email" maxLength={254} placeholder="jamie@email.com" autoComplete="email" /></label></div><div className="form-row"><label>PHONE <span>(OPTIONAL)</span><input name="phone" type="tel" maxLength={30} placeholder="(503) 555-0000" autoComplete="tel" /></label><label>WHAT’S THIS ABOUT?<select required name="subject" defaultValue={selectedPlan ? `Membership — ${selectedPlan}` : ''}><option value="" disabled>Choose a topic</option><option>Membership enquiry</option>{plans.map((plan) => <option key={plan.name}>Membership — {plan.name}</option>)}<option>Programs & classes</option><option>First visit</option><option>Something else</option></select></label></div><label>YOUR MESSAGE<textarea required name="message" minLength={10} maxLength={2000} rows={5} placeholder="Tell us a little about what you’re looking for..." /></label><button className="button button-accent submit-button" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending your note…' : 'Send your note'} <ArrowUpRight size={17} /></button><p className="form-privacy">We’ll only use your details to get back to you. No spam, ever.</p></form></div></section><section className="contact-map-banner"><div><span className="eyebrow">NORTHWEST PORTLAND</span><h2>Right around<br /><em>the corner.</em></h2></div><a className="button button-outline" href="https://maps.google.com/?q=125+Studio+Lane+Portland+OR" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={17} /></a></section></>;
}

function NotFound() {
  return <section className="not-found"><span className="eyebrow">WRONG TURN, RIGHT PLACE</span><h1>Let’s get you<br /><em>back on track.</em></h1><Link to="/" className="button button-accent"><ArrowLeft size={17} /> Back to home</Link></section>;
}

export default App;
