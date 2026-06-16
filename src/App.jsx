import { createElement, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  Facebook,
  Headphones,
  Instagram,
  Linkedin,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  WalletCards,
  X,
  Youtube,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, SplitText);

const WHATSAPP_NUMBER = "213550000000";

const destinations = [
  { name: "Djanet", note: "Aventure au coeur du Sahara", image: "hero", position: "center" },
  { name: "Ghardaïa", note: "Culture et architecture du M'zab", image: "hero", position: "70% center" },
  { name: "Béjaïa", note: "Mer, montagne et nature", image: "coast", position: "center" },
  { name: "Constantine", note: "La ville des ponts et de l'histoire", image: "istanbul", position: "70% center" },
  { name: "Oran", note: "Escapades urbaines et bord de mer", image: "coast", position: "20% center" },
  { name: "Timimoun", note: "Oasis et désert rouge", image: "hero", position: "30% center" },
];

const offers = [
  {
    title: "L'essentiel de Djanet",
    location: "Djanet, Illizi",
    duration: "4 jours / 3 nuits",
    departure: "Départ d'Alger",
    price: "48 900 DA",
    image: "hero",
    badge: "Petit groupe",
    includes: ["Vol intérieur", "Bivouac premium", "Guide local"],
  },
  {
    title: "Béjaïa & Jijel",
    location: "Côte Est",
    duration: "5 jours / 4 nuits",
    departure: "Alger / Constantine",
    price: "36 500 DA",
    image: "coast",
    badge: "Été 2026",
    includes: ["Hôtel 4 étoiles", "Transport", "Excursions"],
  },
  {
    title: "Istanbul signature",
    location: "Istanbul, Türkiye",
    duration: "7 jours / 6 nuits",
    departure: "Départ d'Alger",
    price: "189 000 DA",
    image: "istanbul",
    badge: "Vol inclus",
    includes: ["Vol direct", "Hôtel", "Transferts"],
  },
];

const international = [
  { name: "Istanbul", text: "Culture, shopping et Bosphore", image: "istanbul" },
  { name: "Antalya", text: "Vacances balnéaires tout compris", image: "coast" },
  { name: "Dubai", text: "City break entre modernité et désert", image: "hero" },
  { name: "Tunis", text: "Une escapade proche et accessible", image: "coast" },
];

const testimonials = [
  {
    quote: "Organisation sérieuse, équipe disponible et voyage très bien préparé. Djanet restera un souvenir magnifique.",
    name: "Lina B.",
    trip: "Circuit Djanet",
  },
  {
    quote: "Le séjour à Istanbul était clair du premier échange jusqu'au retour. Un vrai accompagnement, sans surprise.",
    name: "Amine K.",
    trip: "Istanbul signature",
  },
  {
    quote: "Une équipe à l'écoute qui a adapté le séjour à notre famille. Les enfants ont adoré Béjaïa et Jijel.",
    name: "Sarah M.",
    trip: "Séjour Côte Est",
  },
];

const imageClass = {
  hero: "image-hero",
  coast: "image-coast",
  istanbul: "image-istanbul",
};

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function EnkiMark({ size = 38 }) {
  return (
    <svg
      className="enki-mark"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path className="enki-mark-field" d="M7 25.2C7 14.7 14.6 7 25.1 7c7.2 0 12.7 3.4 16 8.6L34.6 20c-2.1-3.2-5.1-5-9.4-5-5.4 0-9.3 3-10.3 7.5h17.7v6.3H14.9c1.2 4.4 5.2 7.2 10.8 7.2 4.7 0 8.1-1.7 11.3-5l4.7 5.2C37.3 40.8 32 43 25.1 43 14.5 43 7 35.6 7 25.2Z" />
      <path className="enki-mark-flight" d="M25.8 26.1 41.5 11.5 35 30.8l-3.6-5.1-5.6.4Z" />
      <circle className="enki-mark-sun" cx="39.2" cy="9.3" r="2.5" />
    </svg>
  );
}

function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="#accueil" aria-label="Enki Voyages, accueil">
      <span className="logo-mark"><EnkiMark /></span>
      <span className="logo-type"><strong>enki</strong><small>voyages</small></span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Logo />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-navigation"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="main-navigation" className={`main-nav ${open ? "is-open" : ""}`} aria-label="Navigation principale">
          <a className="active" href="#accueil" onClick={close}>Accueil</a>
          <a href="#destinations" onClick={close}>Destinations</a>
          <a href="#offres" onClick={close}>Circuits</a>
          <a href="#international" onClick={close}>À l'étranger</a>
          <a href="#agence" onClick={close}>L'agence</a>
          <a href="#contact" onClick={close}>Contact</a>
          <a className="mobile-whatsapp" href={whatsappUrl("Bonjour, je souhaite organiser un voyage.")}>
            <MessageCircle size={18} /> WhatsApp
          </a>
        </nav>
        <div className="nav-actions">
          <a className="icon-link" href={whatsappUrl("Bonjour, je souhaite organiser un voyage.")} aria-label="Nous contacter sur WhatsApp">
            <MessageCircle size={20} />
          </a>
          <a className="button button-primary button-small" href="#contact">Demander un devis</a>
        </div>
      </div>
    </header>
  );
}

function InquiryForm() {
  const [form, setForm] = useState({
    destination: "Djanet",
    departure: "Alger",
    date: "",
    travelers: "2 voyageurs",
    type: "Circuit organisé",
  });

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = (event) => {
    event.preventDefault();
    const message = `Bonjour, je souhaite un devis.\nDestination : ${form.destination}\nDépart : ${form.departure}\nDate : ${form.date || "à définir"}\nVoyageurs : ${form.travelers}\nType : ${form.type}`;
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <form className="inquiry-card" onSubmit={submit}>
      <div className="service-tabs" aria-label="Types de services">
        <button type="button" className="active"><Compass size={16} /> Circuits</button>
        <button type="button"><Plane size={16} /> Séjours</button>
        <button type="button"><Sparkles size={16} /> Offres</button>
      </div>
      <div className="inquiry-fields">
        <label>
          <span><MapPin size={15} /> Destination</span>
          <select name="destination" value={form.destination} onChange={update}>
            <option>Djanet</option><option>Béjaïa</option><option>Oran</option><option>Istanbul</option><option>Antalya</option>
          </select>
        </label>
        <label>
          <span><Plane size={15} /> Ville de départ</span>
          <select name="departure" value={form.departure} onChange={update}>
            <option>Alger</option><option>Oran</option><option>Constantine</option><option>Annaba</option>
          </select>
        </label>
        <label>
          <span><CalendarDays size={15} /> Date souhaitée</span>
          <input name="date" type="date" value={form.date} onChange={update} />
        </label>
        <label>
          <span><Users size={15} /> Voyageurs</span>
          <select name="travelers" value={form.travelers} onChange={update}>
            <option>1 voyageur</option><option>2 voyageurs</option><option>3 voyageurs</option><option>4+ voyageurs</option>
          </select>
        </label>
        <label>
          <span><ChevronDown size={15} /> Type de voyage</span>
          <select name="type" value={form.type} onChange={update}>
            <option>Circuit organisé</option><option>Séjour en famille</option><option>Voyage de noces</option><option>Voyage sur mesure</option>
          </select>
        </label>
        <button className="search-button" type="submit" aria-label="Recevoir une proposition sur WhatsApp">
          <Search size={22} /><span>Trouver mon voyage</span>
        </button>
      </div>
    </form>
  );
}

function SectionHeading({ eyebrow, title, text, action }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action && <a className="text-link" href={action.href}>{action.label}<ArrowRight size={17} /></a>}
    </div>
  );
}

function DestinationCard({ item, featured = false }) {
  return (
    <article
      className={`destination-card ${featured ? "featured" : ""} ${imageClass[item.image]}`}
      style={{ backgroundPosition: item.position }}
    >
      <div className="card-overlay">
        <span className="availability"><span /> Circuit disponible</span>
        <div>
          <p>Algérie</p>
          <h3>{item.name}</h3>
          <span>{item.note}</span>
        </div>
        <a href="#offres" aria-label={`Découvrir ${item.name}`}><ArrowRight size={18} /></a>
      </div>
    </article>
  );
}

function OfferCard({ offer }) {
  return (
    <article className="offer-card">
      <div className={`offer-image ${imageClass[offer.image]}`}>
        <span className="offer-badge">{offer.badge}</span>
        <button type="button" aria-label={`Ajouter ${offer.title} aux favoris`}>♡</button>
      </div>
      <div className="offer-body">
        <p className="offer-location"><MapPin size={15} /> {offer.location}</p>
        <h3>{offer.title}</h3>
        <div className="offer-meta">
          <span><Clock3 size={15} /> {offer.duration}</span>
          <span><Plane size={15} /> {offer.departure}</span>
        </div>
        <ul>
          {offer.includes.map((item) => <li key={item}><Check size={14} />{item}</li>)}
        </ul>
        <div className="offer-footer">
          <div><small>À partir de</small><strong>{offer.price}</strong><span>/ personne</span></div>
          <a href={whatsappUrl(`Bonjour, je souhaite plus d'informations sur l'offre ${offer.title}.`)} aria-label={`Demander l'offre ${offer.title}`}>
            <ArrowRight size={19} />
          </a>
        </div>
      </div>
    </article>
  );
}

function FooterNewsletter() {
  const [email, setEmail] = useState("");

  const submit = (event) => {
    event.preventDefault();
    window.location.href = `mailto:bonjour@enkivoyages.dz?subject=${encodeURIComponent("Inscription aux inspirations Enki Voyages")}&body=${encodeURIComponent(`Bonjour, je souhaite recevoir vos prochaines offres à cette adresse : ${email}`)}`;
  };

  return (
    <div className="footer-newsletter">
      <p>Recevez nos prochains départs et nos offres saisonnières.</p>
      <form onSubmit={submit}>
        <label className="sr-only" htmlFor="footer-email">Votre adresse email</label>
        <input id="footer-email" type="email" placeholder="Votre adresse email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <button type="submit">S'inscrire <ArrowRight size={16} /></button>
      </form>
      <small>Votre application email s'ouvrira pour confirmer l'inscription.</small>
      <div className="footer-socials">
        <a href="#" aria-label="Facebook"><Facebook size={16} /></a>
        <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
        <a href="#" aria-label="LinkedIn"><Linkedin size={16} /></a>
        <a href="#" aria-label="YouTube"><Youtube size={16} /></a>
      </div>
    </div>
  );
}

function App() {
  const appRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const splits = [];
    const context = gsap.context(() => {
      const heroSplit = new SplitText(".hero h1", {
        type: "words,chars",
        wordsClass: "split-word",
        charsClass: "split-char",
        aria: "none",
      });
      splits.push(heroSplit);

      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro
        .from(".nav-wrap", { y: -45, opacity: 0, scale: 0.94, duration: 0.9 })
        .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.55 }, "-=0.45")
        .from(heroSplit.chars, {
          yPercent: 115,
          rotateX: -75,
          opacity: 0,
          stagger: 0.018,
          duration: 0.85,
          transformOrigin: "50% 100%",
        }, "-=0.35")
        .from(".hero-content > p", { y: 24, opacity: 0, duration: 0.65 }, "-=0.48")
        .from(".hero-actions > *", { y: 18, opacity: 0, stagger: 0.1, duration: 0.5 }, "-=0.4")
        .from(".inquiry-card", { y: 35, opacity: 0, scale: 0.97, duration: 0.7 }, "-=0.2");

      gsap.to(".hero-background", {
        yPercent: 13,
        scale: 1.09,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 0.8 },
      });

      ScrollTrigger.create({
        start: 90,
        end: "max",
        toggleClass: { targets: ".site-header", className: "is-scrolled" },
      });

      gsap.utils.toArray(".section-heading h2, .agency-copy h2, .contact-card h2").forEach((heading) => {
        const split = new SplitText(heading, { type: "lines", linesClass: "split-line", aria: "none" });
        splits.push(split);
        gsap.fromTo(
          split.lines,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              end: "bottom 18%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      [
        [".benefit", ".benefits-grid"],
        [".destination-card", ".destination-grid"],
        [".offer-card", ".offers-grid"],
        [".international-card", ".international-grid"],
        [".agency-points article", ".agency-points"],
        [".review-card", ".reviews-grid"],
      ].forEach(([items, trigger]) => {
        gsap.fromTo(
          items,
          { y: 42, opacity: 0, scale: 0.975 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger,
              start: "top 83%",
              end: "bottom 16%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.fromTo(
        ".promo-banner",
        { clipPath: "inset(12% 10% 12% 10% round 48px)", scale: 0.96, opacity: 0.7 },
        {
          clipPath: "inset(0% 0% 0% 0% round 32px)",
          scale: 1,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".promo-banner",
            start: "top 82%",
            end: "bottom 18%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.to(".promo-stamp", {
        rotation: 17,
        y: -14,
        ease: "none",
        scrollTrigger: { trigger: ".promo-banner", start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.to(".agency-visual", {
        backgroundPosition: "center 62%",
        ease: "none",
        scrollTrigger: { trigger: ".agency-section", start: "top bottom", end: "bottom top", scrub: 1 },
      });

      gsap.to(".footer-wave-back", { xPercent: -8, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".footer-wave-front", { xPercent: 6, duration: 5, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.fromTo(
        ".footer-wordmark span",
        { yPercent: 75, opacity: 0, rotate: 3 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".footer-panel",
            start: "top 78%",
            end: "bottom 18%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }, appRef);

    return () => {
      splits.forEach((split) => split.revert());
      context.revert();
    };
  }, []);

  return (
    <div className="app-shell" ref={appRef}>
      <Header />
      <main>
        <section className="hero" id="accueil">
          <div className="hero-background" />
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="container hero-content">
            <span className="hero-kicker"><span /> Agence locale, horizons sans limites</span>
            <h1 aria-label="Découvrez l'Algérie autrement.">Découvrez l'Algérie<br /><em>autrement.</em></h1>
            <p>Circuits organisés, séjours et accompagnement personnalisé pour voyager en Algérie et à l'international, en toute confiance.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#offres">Voir les offres <ArrowRight size={18} /></a>
              <a className="button button-glass" href={whatsappUrl("Bonjour, je souhaite demander un devis.")}><MessageCircle size={18} /> Parler à un conseiller</a>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true"><span>01</span><i /><small>DJANET · ALGÉRIE</small></div>
          <div className="hero-arch" aria-hidden="true">
            <svg viewBox="0 0 1440 130" preserveAspectRatio="none">
              <path d="M0,96 C238,132 405,32 676,62 C938,91 1124,149 1440,66 L1440,130 L0,130 Z" />
            </svg>
          </div>
        </section>

        <div className="container inquiry-overlap"><InquiryForm /></div>

        <section className="benefits" aria-label="Nos engagements">
          <div className="container benefits-grid">
            {[
              [Compass, "Destinations sélectionnées", "Des voyages pensés pour les voyageurs algériens."],
              [ShieldCheck, "Réservation simple", "Une offre claire, puis un accompagnement jusqu'au départ."],
              [Headphones, "Assistance rapide", "Une équipe disponible avant, pendant et après le voyage."],
              [WalletCards, "Prix transparents", "Dates, inclusions et conditions expliquées simplement."],
            ].map(([Icon, title, text]) => (
              <article className="benefit" key={title}>
                <span>{createElement(Icon, { size: 23 })}</span><div><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="section destinations-section" id="destinations">
          <div className="container">
            <SectionHeading
              eyebrow="ÉCHAPPÉES ALGÉRIENNES"
              title={<>Un pays, mille <em>émotions.</em></>}
              text="Du silence du Sahara aux criques méditerranéennes, explorez une Algérie intense, généreuse et inattendue."
              action={{ href: "#offres", label: "Toutes les destinations" }}
            />
            <div className="destination-grid">
              {destinations.map((item, index) => <DestinationCard item={item} featured={index === 0} key={item.name} />)}
            </div>
          </div>
        </section>

        <section className="section offers-section" id="offres">
          <div className="container">
            <SectionHeading
              eyebrow="PROCHAINS DÉPARTS"
              title={<>Des voyages conçus<br />dans les <em>moindres détails.</em></>}
              text="Transport, hébergement, visites et assistance : chaque formule est expliquée clairement avant votre réservation."
              action={{ href: "#contact", label: "Voir toutes les offres" }}
            />
            <div className="offers-grid">{offers.map((offer) => <OfferCard offer={offer} key={offer.title} />)}</div>
          </div>
        </section>

        <section className="promo-section">
          <div className="container">
            <div className="promo-banner image-hero">
              <div className="promo-content">
                <span className="eyebrow eyebrow-light">SAHARA · AUTOMNE 2026</span>
                <h2>Le désert n'attend<br />que <em>vous.</em></h2>
                <p>Vivez Djanet entre dunes, art rupestre, bivouac et nuits étoilées. Places limitées pour les prochains départs.</p>
                <a className="button button-white" href={whatsappUrl("Bonjour, je souhaite connaître les prochains départs pour Djanet.")}>Voir les circuits <ArrowRight size={18} /></a>
              </div>
              <div className="promo-stamp"><span>À PARTIR DE</span><strong>48 900</strong><small>DA / PERSONNE</small></div>
            </div>
          </div>
        </section>

        <section className="section international-section" id="international">
          <div className="container">
            <SectionHeading
              eyebrow="AU-DELÀ DES FRONTIÈRES"
              title={<>Voyages au départ<br /><em>d'Algérie.</em></>}
              text="Des destinations appréciées, des vols pratiques et un accompagnement local de la demande au retour."
            />
            <div className="international-grid">
              {international.map((item, index) => (
                <article className={`international-card ${imageClass[item.image]} ${index === 0 ? "wide" : ""}`} key={item.name}>
                  <div>
                    <span>Départ d'Alger</span><h3>{item.name}</h3><p>{item.text}</p>
                    <a href={whatsappUrl(`Bonjour, je souhaite recevoir les offres pour ${item.name}.`)}>Voir les offres <ArrowRight size={16} /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="agency-section" id="agence">
          <div className="container agency-grid">
            <div className="agency-visual image-coast">
              <div className="agency-note"><strong>Voyagez serein.</strong><span>Un conseiller vous suit du premier message jusqu'à votre retour.</span></div>
            </div>
            <div className="agency-copy">
              <span className="eyebrow">POURQUOI NOUS CHOISIR</span>
              <h2>Une agence proche.<br />Un voyage <em>bien pensé.</em></h2>
              <p>Nous prenons le temps de comprendre votre budget, votre rythme et vos envies pour proposer un voyage réaliste, clair et adapté.</p>
              <div className="agency-points">
                <article><span>01</span><div><h3>Conseil personnalisé</h3><p>Une vraie conversation pour choisir la bonne destination et la bonne formule.</p></div></article>
                <article><span>02</span><div><h3>Partenaires sélectionnés</h3><p>Hébergements, guides et transporteurs choisis avec soin.</p></div></article>
                <article><span>03</span><div><h3>Support direct</h3><p>Téléphone et WhatsApp pour obtenir une réponse rapidement.</p></div></article>
              </div>
              <a className="text-link" href="#contact">Découvrir notre approche <ArrowRight size={17} /></a>
            </div>
          </div>
        </section>

        <section className="section reviews-section">
          <div className="container">
            <SectionHeading eyebrow="ILS ONT VOYAGÉ AVEC NOUS" title={<>Des souvenirs partagés,<br />une confiance <em>méritée.</em></>} />
            <div className="reviews-grid">
              {testimonials.map((item) => (
                <blockquote className="review-card" key={item.name}>
                  <div className="stars" aria-label="5 étoiles">{[1,2,3,4,5].map((star) => <Star size={16} fill="currentColor" key={star} />)}</div>
                  <p>“{item.quote}”</p>
                  <footer><span>{item.name.slice(0,1)}</span><div><strong>{item.name}</strong><small>{item.trip}</small></div></footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-card">
            <div>
              <span className="eyebrow eyebrow-light">VOTRE PROCHAIN VOYAGE</span>
              <h2>Et si on commençait<br />à le <em>préparer ?</em></h2>
              <p>Envoyez-nous votre destination, vos dates et le nombre de voyageurs. Notre équipe vous répond avec une proposition adaptée.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-whatsapp" href={whatsappUrl("Bonjour, je souhaite préparer mon prochain voyage.")}><MessageCircle size={19} /> Contact WhatsApp</a>
              <a className="button button-outline-light" href="tel:+213550000000"><Phone size={18} /> Appeler l'agence</a>
              <small>Réponse habituelle en moins de 30 minutes pendant les heures d'ouverture.</small>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path className="footer-wave-back" d="M-180,92 C80,16 245,142 520,70 C760,8 910,132 1180,66 C1370,20 1510,70 1620,96 L1620,160 L-180,160 Z" />
            <path className="footer-wave-front" d="M-160,112 C90,48 300,142 558,91 C780,47 1004,145 1240,88 C1430,42 1550,80 1600,112 L1600,160 L-160,160 Z" />
          </svg>
        </div>
        <div className="container footer-panel">
          <div className="footer-top">
            <FooterNewsletter />
            <div className="footer-links">
              <div><h3>Explorer</h3><a href="#destinations">Destinations</a><a href="#offres">Circuits</a><a href="#international">À l'étranger</a><a href="#agence">Notre agence</a></div>
              <div><h3>Services</h3><a href="#offres">Voyages organisés</a><a href="#offres">Séjours sur mesure</a><a href="#contact">Vols & hôtels</a><a href="#contact">Assistance voyage</a></div>
              <div><h3>Contact</h3><a href="tel:+213550000000">+213 550 00 00 00</a><a href="mailto:bonjour@enkivoyages.dz">bonjour@enkivoyages.dz</a><a href={whatsappUrl("Bonjour")}>WhatsApp</a><p>Alger · Algérie</p></div>
            </div>
          </div>
          <div className="footer-wordmark" aria-label="Enki Voyages">
            <span className="footer-word-enki">enki</span>
            <span className="footer-word-voyages">voyages</span>
            <i><EnkiMark size={38} /></i>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Enki Voyages. Tous droits réservés.</span>
            <p>Des horizons proches. Des souvenirs immenses.</p>
            <div><a href="#">Mentions légales</a><a href="#">Confidentialité</a></div>
          </div>
        </div>
      </footer>
      <a className="floating-whatsapp" href={whatsappUrl("Bonjour, je souhaite organiser un voyage.")} aria-label="Contacter Enki Voyages sur WhatsApp"><MessageCircle size={24} /></a>
    </div>
  );
}

export default App;
