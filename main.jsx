import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, CalendarDays, CheckCircle2, Clock3, Heart, Leaf, MapPin,
  Menu, PackageOpen, ShieldCheck, X
} from 'lucide-react';
import './styles.css';

const opportunities = [
  { place: 'Cedar Bakery', food: 'Fresh bread & pastries', qty: '18 portions', time: 'Ready until 7:30 PM', tag: 'Today', color: 'peach' },
  { place: 'Green Table', food: 'Vegetarian lunch boxes', qty: '12 portions', time: 'Pickup at 6:00 PM', tag: 'Today', color: 'mint' },
  { place: 'Beirut Market', food: 'Seasonal fruit crates', qty: '6 crates', time: 'Pickup tomorrow', tag: 'Tomorrow', color: 'lilac' },
];

function Header({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const links = [['Home', 'home'], ['How it works', 'how'], ['Impact', 'impact'], ['About', 'about']];
  const go = (nextPage) => {
    setPage(nextPage);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header>
      <button className="brand brand-button" onClick={() => go('home')} aria-label="Go to SharePlate home">
        <span><Leaf size={20} /></span>shareplate
      </button>
      <nav className={open ? 'open' : ''} aria-label="Main navigation">
        {links.map(([label, id]) => (
          <button className={page === id ? 'active' : ''} key={id} onClick={() => go(id)} aria-current={page === id ? 'page' : undefined}>
            {label}
          </button>
        ))}
        <button className="nav-cta" onClick={() => go('contact')}>Get involved <ArrowRight size={15} /></button>
      </nav>
      <button className="menu" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Home({ setPage }) {
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">Food that reaches people, not landfills</p>
        <h1>Good food deserves <em>a second table.</em></h1>
        <p className="lead">SharePlate makes it simple for local businesses to share surplus food with the community - safely, quickly, and with care.</p>
        <div className="actions">
          <button className="primary" onClick={() => setPage('contact')}>Share food <ArrowRight size={17} /></button>
          <button className="text-button" onClick={() => setPage('how')}>See how it works <ArrowRight size={17} /></button>
        </div>
        <div className="trust"><div className="avatars"><i>R</i><i>J</i><i>M</i><i>+</i></div><span><strong>120+ local partners</strong><br />already sharing more</span></div>
      </div>
      <div className="hero-art" aria-label="Illustration showing shared food">
        <div className="sun" /><div className="blob" />
        <div className="food-card card-one"><span>🥬</span><b>Fresh & local</b><small>Picked up today</small></div>
        <div className="food-card card-two"><span>🍞</span><b>Nothing wasted</b><small>Every plate matters</small></div>
        <div className="hero-plate">🥗</div><div className="spark">✦</div>
      </div>
    </section>
    <section className="impact-strip" aria-label="Project sample impact statistics">
      <div><strong>8,450</strong><span>meals shared</span></div>
      <div><strong>3,200 kg</strong><span>food rescued</span></div>
      <div><strong>42</strong><span>community partners</span></div>
      <p>Small actions.<br /><em>Real change.</em></p>
    </section>
    <section className="section intro"><p className="eyebrow">Made for neighbors</p><h2>Simple sharing. <em>Stronger communities.</em></h2><p>Whether you have a few extra loaves or a full catering tray, SharePlate connects it to people who can use it - in just a few taps.</p></section>
    <section className="cards">
      {[['01', 'Post your surplus', 'Tell us what food is available and when it can be collected.', PackageOpen], ['02', 'We match nearby', 'A verified community partner gets notified right away.', MapPin], ['03', 'Make an impact', 'Your surplus becomes a meal, not waste.', Heart]].map(([n, t, d, Icon]) => (
        <article key={n}><span className="number">{n}</span><Icon /><h3>{t}</h3><p>{d}</p></article>
      ))}
    </section>
  </>;
}

function How() {
  return <main className="page"><p className="eyebrow">How it works</p><h1>From extra food to <em>shared meals.</em></h1><p className="lead">A safe, practical flow designed for food businesses and community organizations.</p><div className="steps">{[['Post', 'Add the food, quantity, collection time, and allergen information.'], ['Match', 'A nearby verified charity or community partner receives the offer.'], ['Collect', 'They confirm pickup and collect food while it is fresh.'], ['Celebrate', 'See the positive impact created by your donation.']].map(([t, d], i) => <div className="step" key={t}><span>{i + 1}</span><h3>{t}</h3><p>{d}</p></div>)}</div><div className="notice"><ShieldCheck /><div><h3>Safe by design</h3><p>Partners use clear collection windows and food information so every handoff is reliable.</p></div></div></main>;
}

function Impact() {
  return <main className="page"><p className="eyebrow">Local impact</p><h1>Every donation is a <em>good decision.</em></h1><div className="demo-note">Demo statistics shown for the CSCI390 project prototype.</div><div className="impact-grid"><div className="quote"><span>“</span><p>When we share our surplus, we support our neighborhood and reduce waste at the same time.</p><b>- Cedar Bakery, partner since 2025</b></div><div className="stat-card"><Leaf /><strong>3,200 kg</strong><p>of good food kept out of landfill</p></div><div className="stat-card"><Heart /><strong>8,450</strong><p>meals made possible for neighbors</p></div></div><h2 className="nearby-title">Available near you</h2><div className="opportunities">{opportunities.map(o => <article className={'opportunity ' + o.color} key={o.place}><span className="tag">{o.tag}</span><h3>{o.place}</h3><p>{o.food}</p><div><span>{o.qty}</span><span><Clock3 size={14} />{o.time}</span></div><button>View details <ArrowRight size={15} /></button></article>)}</div></main>;
}

function About() {
  return <main className="page about"><p className="eyebrow">About SharePlate</p><h1>Built around a simple <em>belief.</em></h1><p className="lead">Good food should feed people, not bins. SharePlate is a student-built community platform that makes local food sharing feel easy and human.</p><div className="about-grid"><div><h2>Our mission</h2><p>We bring restaurants, bakeries, markets, and community organizations together to give surplus food a meaningful destination.</p></div><div><h2>Created by Habib</h2><p>This project was designed and developed for CSCI390: Web Programming, with a focus on accessible, responsive, people-first digital experiences.</p></div></div></main>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  return <main className="page contact"><p className="eyebrow">Get involved</p><h1>Let's put good food <em>to good use.</em></h1><div className="contact-grid"><div><h2>Start sharing today</h2><p>Whether you are a business with surplus food or an organization serving your community, we would love to hear from you.</p><p className="contact-detail"><MapPin /> Beirut, Lebanon</p><p className="contact-detail"><CalendarDays /> Available every day</p></div><form onSubmit={e => { e.preventDefault(); setSent(true); }} aria-label="SharePlate contact form">{sent ? <div className="success"><CheckCircle2 /><h3>Thanks for reaching out!</h3><p>We'll be in touch soon.</p><button type="button" className="text-button" onClick={() => setSent(false)}>Send another message</button></div> : <><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" required type="email" placeholder="you@example.com" /></label><label>I want to<select name="interest"><option>Share surplus food</option><option>Become a community partner</option><option>Learn more</option></select></label><label>Message<textarea name="message" required placeholder="Tell us a little more..." /></label><button type="submit" className="primary">Send message <ArrowRight size={17} /></button></>}</form></div></main>;
}

function App() {
  const [page, setPage] = useState('home');
  const routes = { home: <Home setPage={setPage} />, how: <How />, impact: <Impact />, about: <About />, contact: <Contact /> };
  return <><Header page={page} setPage={setPage} />{routes[page]}<footer><span className="brand"><span><Leaf size={18} /></span>shareplate</span><p>Good food. Shared locally.</p><small>© 2026 SharePlate · Created by Habib</small></footer></>;
}

createRoot(document.getElementById('root')).render(<App />);
