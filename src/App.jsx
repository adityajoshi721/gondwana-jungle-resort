import React, { useEffect, useRef, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import BookingBar from "./components/BookingBar.jsx";
import StayPlanner from "./components/StayPlanner.jsx";
import Contact from "./components/Contact.jsx";
import UpdatesSignup from "./components/UpdatesSignup.jsx";
import WelcomeSignup from "./components/WelcomeSignup.jsx";
import GuestStories from "./components/GuestStories.jsx";
import Film from "./components/Film.jsx";
import { email, maps, phone, phoneHref, whatsapp } from "./site.js";

const gallery = [
  { src: "/media/pool-day.webp", alt: "Swimming pool at Gondwana Jungle Resort in the early sun", label: "The pool" },
  { src: "/media/room-1.webp", alt: "Guest room with a double bed, desk and private bathroom", label: "Guest room", category: "Rooms" },
  { src: "/media/resort-lawn.webp", alt: "Two-storey guest building and lawn among trees", label: "The lawn" },
  { src: "/media/jungle-bazaar-evening.webp", alt: "The Jungle Bazaar souvenir shop lit up at dusk", label: "Jungle Bazaar" },
  { src: "/media/room-2.webp", alt: "Guest room with two windows and a seating corner", label: "Seating corner", category: "Rooms" },
  { src: "/media/amphitheatre.webp", alt: "Tadoba Wild Lens amphitheatre and conference building beside the lawn", label: "Tadoba Wild Lens" },
  { src: "/media/room-3.webp", alt: "Double-bed guest room with a warm wood floor", label: "Warm wood floors", category: "Rooms" },
  { src: "/media/dining.webp", alt: "Dining room at Gondwana with wooden tables", label: "Dining room" },
  { src: "/media/room-4.webp", alt: "Bright guest room with wildlife artwork", label: "Wildlife artwork", category: "Rooms" },
  { src: "/media/pool-moonlight.webp", alt: "Blue pool beneath the moon and trees", label: "Pool by moonlight" },
  { src: "/media/room-5.webp", alt: "Wooden headboard with mustard cushions beside a wildlife print", label: "Morning light", category: "Rooms" },
  { src: "/media/room-6.webp", alt: "Guest room with mustard accents and wildlife artwork", label: "Evening light", category: "Rooms" },
  { src: "/media/guests.webp", alt: "Guests gathered outside Gondwana Jungle Resort", label: "Our guests" },
];

const amenities = [
  { src: "/media/pool-night.webp", alt: "Gondwana swimming pool lit blue at night", name: "Forest-view pool", text: "Cool off after a dusty morning on safari.", size: "tall" },
  { src: "/media/dining.webp", alt: "Dining room with wooden tables", name: "Dining", text: "Gather for meals after a day exploring Tadoba." },
  { src: "/media/amphitheatre.webp", alt: "Chairs on the lawn beside the amphitheatre building", name: "Lawns and amphitheatre", text: "Open-air spaces to unwind together, with a conference space." },
  { src: "/media/jungle-bazaar.webp", alt: "Jungle Bazaar interior with wildlife paintings", name: "Jungle Bazaar", text: "Browse souvenirs in our earthen-walled shop." },
  { src: "/media/safari-jeeps.webp", alt: "Open safari jeeps parked at the resort, seen from above", name: "Safari assistance", text: "Ask the team for help planning your forest visit." },
];

const questions = [
  ["What does the ₹6,999 starting rate include?", <>It is the starting price per room, per night for two guests, including meals and taxes. The team confirms the rate for your dates.</>],
  ["Is a Tadoba safari included in the room rate?", <>No. Safari charges are separate. Tell us your travel dates and we will help you plan around your safari.</>],
  ["Which Tadoba safari gate is closest to the resort?", <>Gondwana is in Madanapur, near the Madnapur buffer gate. Gate choice depends on the safari permit you book, so check with us before you reserve. Our <a href="/tadoba-safari-guide.html">safari guide</a> lists the core and buffer gates.</>],
  ["Which days is Tadoba closed?", <>Core gates are closed on Tuesdays and buffer gates on Wednesdays. Core zones also close for the monsoon. Check the <a href="https://mytadoba.mahaforest.gov.in/" target="_blank" rel="noopener noreferrer">official booking site</a> for your dates.</>],
  ["How do I book a room at Gondwana?", <>Send your dates and group size on WhatsApp, by phone or by email. The resort confirms availability and the price, then explains the booking steps.</>],
];

function Brand() {
  return <a className="brand" href="#top" aria-label="Gondwana Jungle Resort, back to top">
    <span className="brand-mark"><img src="/media/tiger-mark.png" alt="" width="117" height="130" /></span>
    <span className="brand-name">Gondwana <small>Jungle Resort, Tadoba</small></span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["Rooms", "#stay"], ["Amenities", "#amenities"], ["Gallery", "#gallery"], ["Reviews", "#reviews"], ["Safari guide", "/tadoba-safari-guide.html"], ["Location", "#location"]];
  return <header className="site-header"><div className="container header-inner">
    <Brand />
    <nav className={`nav-links ${open ? "is-open" : ""}`} id="primary-nav" aria-label="Main navigation">
      {links.map(([name, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>)}
      <a className="nav-phone" href={phoneHref}>{phone}</a>
      <a className="button button-small" href="#contact" onClick={() => setOpen(false)}>Enquire now</a>
    </nav>
    <button className="menu-toggle" type="button" aria-controls="primary-nav" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
      <span aria-hidden="true">{open ? "✕" : "☰"}</span>
    </button>
  </div></header>;
}

function Heading({ eyebrow, title, intro }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{intro && <p>{intro}</p>}</div>;
}

export default function App() {
  const [galleryIndex, setGalleryIndex] = useState(-1);
  const [filter, setFilter] = useState("All");
  const filteredGallery = gallery.filter(item => filter === "All" || (item.category || "Around the resort") === filter);
  // The hero has its own availability form, so quick contact links wait until it is off screen.
  const heroRef = useRef(null);
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting));
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a><div id="top" /><Header />
    <WelcomeSignup />
    <main id="main">
      <section className="hero" ref={heroRef} aria-labelledby="hero-title">
        <div className="hero-visual"><img src="/media/hero-1800.webp" srcSet="/media/hero-900.webp 900w, /media/hero-1800.webp 1800w" sizes="100vw" width="1800" height="1261" alt="Golden sunlight falling through lush green forest" fetchPriority="high" /></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">Your jungle resort near Tadoba Tiger Reserve</h1>
            <p className="hero-tagline">Close to the wild. Closer to yourself.</p>
            <p>A family-run stay in Madanapur, with a forest-view pool, a warm welcome and help planning your safari.</p>
            <p className="hero-rate"><strong>From ₹6,999</strong><span>per room, per night for two guests. Meals and taxes included, safari extra.</span></p>
          </div>
          <BookingBar />
        </div>
      </section>
      <GuestStories />
      <section className="section container about-grid" id="about">
        <div className="about-images"><img src="/media/resort-aerial.webp" alt="Aerial view of Gondwana Jungle Resort, its pool and surrounding trees" width="956" height="1020" loading="lazy" /><img src="/media/resort-lawn.webp" alt="Guest building and lawn at the resort" width="1040" height="468" loading="lazy" /></div>
        <div className="about-copy"><Heading eyebrow="About us" title="A stay that feels close to nature." />
          <p>Gondwana Jungle Resort is a family-run retreat near Tadoba, owned and managed by Vinayak and Anjali Joshi. Their passion for wildlife and hospitality shapes a welcoming place to rest before and after a day in the forest.</p>
          <p>Spend easy hours by the pool, gather over a meal, or ask the team for help planning your safari.</p>
          <a className="text-link" href="#amenities">Discover the resort</a>
        </div>
      </section>
      <section className="section section-sand" id="stay"><div className="container">
        <Heading eyebrow="Rooms and packages" title="Room to slow down." />
        <div className="room-feature">
          <img src="/media/room-3.webp" alt="Double-bed guest room with a warm wood floor" width="1040" height="579" loading="lazy" />
          <div className="room-panel"><h3>Guest rooms</h3><p className="room-price"><strong>₹6,999</strong> onwards, per night for two</p>
            <ul><li>Meals included</li><li>Taxes included</li><li>Safari planned separately, at extra cost</li></ul>
            <a className="button" href="/tadoba-stay.html">Check your dates</a><p className="room-note">Ask us to confirm availability and current rates.</p></div>
        </div>
        <div className="room-strip">{[1, 4, 6].map((number) => <img key={number} src={`/media/room-${number}.webp`} alt={gallery.find((item) => item.src === `/media/room-${number}.webp`).alt} width="1040" height="585" loading="lazy" />)}</div>
        <div className="package-note"><p><strong>Planning a stay and safari?</strong> Tell us your travel dates and group size. The team can share current packages and assist with safari planning.</p><a className="button button-light" href="#contact">Ask for details</a></div>
      </div></section>
      <section className="section container" id="amenities"><Heading eyebrow="Life at Gondwana" title="The good parts of staying in." intro="A little space for every kind of day, whether you are heading out at dawn or taking it slow." />
        <div className="amenity-grid">{amenities.map(({ src, alt, name, text, size }) => <article key={name} className={`amenity ${size || ""}`}><img src={src} alt={alt} loading="lazy" /><div><h3>{name}</h3><p>{text}</p></div></article>)}</div>
        <p className="amenity-more">There is also an agro farm to explore on the property.</p>
      </section>
      <StayPlanner />
      <section className="section section-gallery" id="gallery"><div className="container"><div className="section-top"><Heading eyebrow="Gallery" title="A glimpse of Gondwana." intro="Real photographs from the resort. Select one to view it larger." />
        <div className="gallery-filters" role="group" aria-label="Filter gallery">{["All", "Rooms", "Around the resort"].map(category => <button type="button" key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}</div></div>
        <div className={`gallery-grid ${filter === "All" ? "show-all" : filter === "Rooms" ? "show-rooms" : "show-resort"}`}>{filteredGallery.map((item, index) => <button className="gallery-item" type="button" key={item.src} onClick={() => setGalleryIndex(index)} aria-label={`View photo: ${item.alt}`}><img src={item.src} alt={item.alt} loading="lazy" /><span>{item.label}</span></button>)}</div>
      </div><Lightbox open={galleryIndex >= 0} close={() => setGalleryIndex(-1)} index={Math.max(galleryIndex, 0)} slides={filteredGallery.map(({src, alt}) => ({src, alt}))} /></section>
      <section className="section container tour-grid" id="video">
        <Film src="/media/resort-tour.mp4" poster="/media/resort-tour.webp" label="Resort tour including rooms and Jungle Bazaar" className="film-wide" />
        <div><Heading eyebrow="The resort film" title="Step inside Gondwana." intro="From Jungle Bazaar to the guest rooms, take the tour at your own pace." />
          <a className="text-link" href="https://www.youtube.com/@vjtigerfilms6145" target="_blank" rel="noopener noreferrer">More films on YouTube</a>
          <details className="archive-film"><summary>Watch another glimpse of Gondwana</summary><Film src="/media/resort-glimpse.mp4" poster="/media/resort-glimpse.webp" label="Earlier resort film" /></details></div>
      </section>
      <section className="section section-sand" id="safari"><div className="container guide-grid">
        <Heading eyebrow="Plan your safari" title="Tadoba safari basics." intro="Permits are limited, so settle your safari first and your room around it." />
        <dl className="guide-facts">
          <div><dt>Booking opens</dt><dd>120 days before the safari date</dd></div>
          <div><dt>Core zones closed</dt><dd>Tuesdays, and during the monsoon</dd></div>
          <div><dt>Buffer zones closed</dt><dd>Wednesdays</dd></div>
          <div><dt>Carry</dt><dd>The original photo ID used for booking</dd></div>
        </dl>
        <div className="guide-actions"><a className="button" href="/tadoba-safari-guide.html">Read the Tadoba safari guide</a><a className="text-link" href="https://mytadoba.mahaforest.gov.in/" target="_blank" rel="noopener noreferrer">Official booking site</a></div>
      </div></section>
      <section className="section container location-grid" id="location"><div className="location-copy"><Heading eyebrow="Find us" title="Your gateway to Tadoba." /><address>Gondwana Jungle Resort<br />Madanapur, Chimur, Vihirgaon<br />Maharashtra 442903</address><a className="button" href={maps} target="_blank" rel="noopener noreferrer">Get directions</a></div><iframe title="Google Map showing Gondwana Jungle Resort near Tadoba" src="https://www.google.com/maps?q=Gondwana%20Jungle%20Resort%20Madanapur%20Maharashtra&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></section>
      <section className="section container faq-grid" id="questions"><Heading eyebrow="Good to know" title="Before you travel." /><div className="faq">{questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <section className="section contact-section" id="contact"><div className="container contact-grid"><div><Heading eyebrow="Get in touch" title="Let’s plan your time in the wild." intro="Tell us when you would like to visit and what you have in mind. We’ll help you take the next step." /><dl className="contact-direct"><div><dt>Call</dt><dd><a href={phoneHref}>{phone}</a></dd></div><div><dt>Email</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div><div><dt>WhatsApp</dt><dd><a href={whatsapp} target="_blank" rel="noopener noreferrer">Chat with the front office</a></dd></div></dl></div><Contact /></div></section>
      <UpdatesSignup />
    </main>
    <a className={`floating-enquiry ${pastHero ? "" : "is-waiting"}`} href={whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
    <nav className={`mobile-actions ${pastHero ? "" : "is-waiting"}`} aria-label="Quick contact"><a href={phoneHref}>Call</a><a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a><a className="primary" href="#quick-enquiry">Check dates</a></nav>
    <footer className="footer"><div className="container footer-main">
      <div><Brand /><p>Find your own rhythm near the forest.</p></div>
      <div><h2>Explore</h2><a href="#about">About us</a><a href="#stay">Rooms and packages</a><a href="/tadoba-stay.html">Plan a Tadoba stay</a><a href="/tadoba-safari-guide.html">Tadoba safari guide</a></div>
      <div><h2>Contact</h2><a href={phoneHref}>{phone}</a><a href={`mailto:${email}`}>{email}</a><a href={maps} target="_blank" rel="noopener noreferrer">Madanapur, Chimur, Vihirgaon, Maharashtra 442903</a></div>
      <div><h2>Follow</h2><a href="https://www.instagram.com/gondwana_tadoba/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://www.youtube.com/@vjtigerfilms6145" target="_blank" rel="noopener noreferrer">YouTube</a><a href="#updates">Email updates</a></div>
    </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Gondwana Jungle Resort</span><a href="/privacy.html">Privacy</a></div></footer>
  </>;
}
