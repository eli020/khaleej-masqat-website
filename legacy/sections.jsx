/* Khaleej Masqat — sections. Loaded as Babel; uses globals from visuals.jsx + i18n.jsx. */

const { useState, useEffect, useRef } = React;

const SHORT_MAP_URL = "https://maps.app.goo.gl/B1rMLLumi4wUvfXd6";
/* Live embed: the short share link can't be iframed directly, so we embed a
   Baghdad-centered query map. To pin the exact location: on Google Maps, open
   the pin → Share → Embed a map → copy the iframe src URL and paste it here. */
const MAP_EMBED_URL = "https://maps.google.com/maps?q=Baghdad,Iraq&z=12&output=embed";

/* ============ NAV ============ */
const Nav = ({ dark, onToggleDark }) => {
  const { t, lang, setLang } = useT();
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#top" className="nav-brand">
          <KMLogo size={36} />
          <span>{t.brand}</span>
        </a>
        <ul className="nav-links">
          <li><a href="#products">{t.nav.products}</a></li>
          <li><a href="#categories">{t.nav.categories}</a></li>
          <li><a href="#brands">{t.nav.brands}</a></li>
          <li><a href="#services">{t.nav.services}</a></li>
          <li><a href="#about">{t.nav.about}</a></li>
          <li><a href="#contact">{t.nav.contact}</a></li>
        </ul>
        <div style={{display:'flex',alignItems:'center',gap:14}}>
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="nav-lang"
            aria-label="Toggle language"
          >
            {t.nav.lang}
          </button>
          <button onClick={onToggleDark} aria-label="Toggle dark mode" style={{opacity:0.7,display:'flex',alignItems:'center'}}>
            {dark ? <IconSun /> : <IconMoon />}
          </button>
          <a href="#contact" className="nav-cta">{t.nav.cta}</a>
        </div>
      </div>
    </header>
  );
};

/* ============ HERO ============ */
const Hero = ({ variant }) => {
  const { t } = useT();
  if (variant === "split") {
    return (
      <section className="hero" id="top" style={{textAlign:'start', paddingBottom:'72px'}}>
        <div className="wrap" style={{display:'grid',gridTemplateColumns:'1.1fr 1fr',gap:48,alignItems:'center'}}>
          <div>
            <p className="hero-eyebrow">{t.hero.eyebrow}</p>
            <h1 className="hero-title" style={{textAlign:'start'}}>
              {t.hero.splitTitle1}<br/>{t.hero.splitTitle2} <span className="accent">{t.hero.titleAccent}</span><br/>{t.hero.splitTitle3}
            </h1>
            <p className="hero-sub" style={{textAlign:'start',margin:'0 0 24px'}}>{t.hero.splitSub}</p>
            <div className="hero-ctas" style={{justifyContent:'flex-start',marginBottom:0}}>
              <a href="#products" className="btn-primary">{t.hero.ctaPrimary}</a>
              <a href="#contact" className="link-arrow">{t.hero.ctaSecondary}</a>
            </div>
          </div>
          <HeroIllustration />
        </div>
      </section>
    );
  }
  if (variant === "fullbleed") {
    return (
      <section className="hero" id="top" style={{
        background: 'linear-gradient(180deg, #001F4D 0%, #0A2C5C 60%, #0071E3 100%)',
        color: '#fff', paddingBottom: 96
      }}>
        <p className="hero-eyebrow" style={{color:'#60A5FA'}}>{t.hero.fbEyebrow}</p>
        <h1 className="hero-title" style={{color:'#fff'}}>{t.hero.fbTitle1}<br/><span style={{color:'#60A5FA'}}>{t.hero.fbTitle2}</span></h1>
        <p className="hero-sub" style={{color:'#C7C7CC'}}>{t.hero.fbSub}</p>
        <div className="hero-ctas">
          <a href="#products" className="btn-primary" style={{background:'#fff',color:'var(--blue)'}}>{t.hero.fbCtaPrimary}</a>
          <a href="#contact" className="link-arrow" style={{color:'#fff'}}>{t.hero.ctaSecondary}</a>
        </div>
        <div className="hero-stage" style={{filter:'drop-shadow(0 30px 60px rgba(0,0,0,0.4))'}}>
          <HeroIllustration />
        </div>
      </section>
    );
  }
  return (
    <section className="hero" id="top">
      <p className="hero-eyebrow">{t.hero.eyebrow}</p>
      <h1 className="hero-title">{t.hero.title1}<span className="accent">{t.hero.titleAccent}</span>{t.hero.title2}</h1>
      <p className="hero-sub">{t.hero.sub}</p>
      <div className="hero-ctas">
        <a href="#products" className="btn-primary">{t.hero.ctaPrimary}</a>
        <a href="#contact" className="link-arrow">{t.hero.ctaSecondary}</a>
      </div>
      <div className="hero-stage">
        <HeroIllustration />
      </div>
    </section>
  );
};

/* ============ FEATURE TILES ============ */
const FeatureTiles = () => {
  const { t } = useT();
  return (
    <section className="section" style={{paddingTop:0}}>
      <div className="tiles">
        <div className="tile dark-tile">
          <p className="tile-eyebrow">{t.tiles.t1Eyebrow}</p>
          <h3 className="tile-title">{t.tiles.t1Title1}<br/>{t.tiles.t1Title2}</h3>
          <p className="tile-sub">{t.tiles.t1Sub}</p>
          <div className="tile-ctas">
            <a href="#products" className="btn-secondary" style={{color:'#60A5FA'}}>{t.tiles.t1Cta1} ›</a>
            <a href="#products" className="btn-secondary" style={{color:'#fff'}}>{t.tiles.t1Cta2} ›</a>
          </div>
          <div className="tile-art"><ProductDrillTile /></div>
        </div>
        <div className="tile blue-tile">
          <p className="tile-eyebrow">{t.tiles.t2Eyebrow}</p>
          <h3 className="tile-title">{t.tiles.t2Title1}<br/>{t.tiles.t2Title2}</h3>
          <p className="tile-sub">{t.tiles.t2Sub}</p>
          <div className="tile-ctas">
            <a href="#contact" className="btn-secondary" style={{color:'#fff'}}>{t.tiles.t2Cta} ›</a>
          </div>
          <div className="tile-art"><ProductKits /></div>
        </div>
      </div>
    </section>
  );
};

/* ============ CATEGORIES ============ */
const CAT_ICONS = [
  <IconWrench />, <IconDrill />, <IconRuler />, <IconSaw />, <IconBolt />,
  <IconHelmet />, <IconPipe />
];

/* Photo URL per category — null = render line icon instead. */
const CAT_PHOTOS = [
  "assets/products/adjustable-wrench.png",   // Hand Tools
  "assets/products/hand-drill.png",          // Power Tools
  "assets/products/laser-level.png",         // Measuring & Layout
  "assets/products/abrasives.png",           // Cutting & Abrasives
  "assets/products/fasteners.png",           // Fasteners & Hardware
  "assets/products/safety-ppe.png",          // Safety & PPE
  "assets/products/plumbing.png",            // Plumbing
];

const Categories = () => {
  const { t } = useT();
  return (
    <section className="section alt" id="categories">
      <div className="section-head">
        <p className="section-eyebrow">{t.cats.eyebrow}</p>
        <h2 className="section-title">{t.cats.title}</h2>
        <p className="section-sub">{t.cats.sub}</p>
      </div>
      <div className="cat-grid">
        {t.cats.list.map((c, i) => (
          <a key={i} href="#products" className="cat-card">
            <div className="cat-visual">
              {CAT_PHOTOS[i]
                ? <img src={CAT_PHOTOS[i]} alt={c.name} loading="lazy" />
                : <div className="cat-icon-large">{CAT_ICONS[i]}</div>}
            </div>
            <div className="cat-body">
              <h3 className="cat-name">{c.name}</h3>
              <p className="cat-count">{c.count}</p>
              <span className="cat-link">{t.cats.browse}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

/* ============ PRODUCT LINEUP ============ */
const PRODUCT_ARTS = [
  <ProductHero />, <ProductDrill />, <ProductHammer />,
  <ProductWrenchSet />, <ProductScrewdriver />, <ProductMeasure />
];

const Lineup = () => {
  const { t } = useT();
  return (
    <section className="section" id="products">
      <div className="section-head">
        <p className="section-eyebrow">{t.lineup.eyebrow}</p>
        <h2 className="section-title">{t.lineup.title}</h2>
        <p className="section-sub">{t.lineup.sub}</p>
      </div>
      <div className="lineup">
        {t.lineup.items.map((p, i) => (
          <div key={i} className="product">
            <div className="product-photo">{PRODUCT_ARTS[i]}</div>
            <p className="product-brand">{p.brand}</p>
            <h3 className="product-name">{p.name}</h3>
            <p className="product-desc">{p.desc}</p>
            <div className="product-footer">
              <span className="product-price">{p.price || t.lineup.quoteOnRequest}</span>
              <a href="#contact" className="product-quote">{t.lineup.enquire} ›</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ============ BRANDS ============ */
const BRANDS = ["Stanley", "Bosch", "DeWalt", "Makita", "Wera", "Knipex", "Milwaukee", "Hilti", "Karcher", "Snap-on", "Fluke", "3M"];
const Brands = () => {
  const { t } = useT();
  return (
    <section className="section alt" id="brands">
      <div className="section-head">
        <p className="section-eyebrow">{t.brands.eyebrow}</p>
        <h2 className="section-title">{t.brands.title1}<br/>{t.brands.title2}</h2>
      </div>
      <div className="brands">
        {BRANDS.map((b, i) => <div key={i} className="brand-chip">{b}</div>)}
      </div>
    </section>
  );
};

/* ============ SERVICES ============ */
const Services = () => {
  const { t } = useT();
  return (
    <section className="section" id="services">
      <div className="split">
        <div className="split-text">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2>{t.services.title}</h2>
          <p>{t.services.body}</p>
          <ul className="service-list">
            {t.services.items.map((it, i) => <li key={i}>{it}</li>)}
          </ul>
        </div>
        <div className="split-visual">
          <img src="assets/products/toolbox.png" alt="Open blue toolbox with hammer, wrench, screwdriver and level" loading="lazy" className="split-visual-img" />
        </div>
      </div>
    </section>
  );
};

/* ============ STATS ============ */
const Stats = () => {
  const { t } = useT();
  return (
    <section className="section dark" id="about">
      <div className="section-head">
        <p className="section-eyebrow" style={{color:'#60A5FA'}}>{t.stats.eyebrow}</p>
        <h2 className="section-title" style={{color:'#fff'}}>{t.stats.title}</h2>
        <p className="section-sub" style={{color:'#C7C7CC'}}>{t.stats.sub}</p>
      </div>
      <div className="stats">
        {t.stats.items.map((s, i) => (
          <div key={i}>
            <p className="stat-num">{s.num}</p>
            <p className="stat-label" style={{color:'#B6B6BC'}}>{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ============ CONTACT ============ */
const Contact = () => {
  const { t } = useT();
  const [form, setForm] = useState({ name: '', email: '', phone: '', topic: t.contact.topics[0], message: '' });
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', phone: '', topic: t.contact.topics[0], message: '' });
  };
  return (
    <section className="section alt" id="contact">
      <div className="section-head">
        <p className="section-eyebrow">{t.contact.eyebrow}</p>
        <h2 className="section-title">{t.contact.title}</h2>
        <p className="section-sub">{t.contact.sub}</p>
      </div>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>{t.contact.reachUs}</h3>
          <div className="contact-row">
            <div className="contact-row-icon"><IconPhone /></div>
            <div>
              <p className="contact-row-label">{t.contact.phone}</p>
              <p className="contact-row-value">
                <a href={`tel:${t.contact.phoneValue.replace(/\s/g, '')}`} style={{color:'inherit'}}>{t.contact.phoneValue}</a>
              </p>
              <p className="contact-row-value">
                <a href={`tel:${t.contact.phoneValue2.replace(/\s/g, '')}`} style={{color:'inherit'}}>{t.contact.phoneValue2}</a>
              </p>
              <p className="contact-row-value muted">{t.contact.phoneMuted}</p>
            </div>
          </div>
          <div className="contact-row">
            <div className="contact-row-icon"><IconMail /></div>
            <div>
              <p className="contact-row-label">{t.contact.email}</p>
              <p className="contact-row-value">
                <a href={`mailto:${t.contact.emailValue}`} style={{color:'inherit'}}>{t.contact.emailValue}</a>
              </p>
              <p className="contact-row-value muted">{t.contact.emailMuted}</p>
            </div>
          </div>
          <div className="contact-row">
            <div className="contact-row-icon"><IconPin /></div>
            <div>
              <p className="contact-row-label">{t.contact.showroom}</p>
              <p className="contact-row-value">{t.contact.showroomValue}</p>
              <p className="contact-row-value muted">{t.contact.showroomMuted}</p>
            </div>
          </div>
          <div className="contact-row">
            <div className="contact-row-icon"><IconClock /></div>
            <div>
              <p className="contact-row-label">{t.contact.hours}</p>
              <p className="contact-row-value">{t.contact.hoursValue}</p>
              <p className="contact-row-value muted">{t.contact.hoursMuted}</p>
            </div>
          </div>
        </div>
        <div className="contact-card">
          <h3>{t.contact.requestQuote}</h3>
          <form onSubmit={submit}>
            <div className="form-field">
              <label>{t.contact.name}</label>
              <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={t.contact.namePh} />
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:14}} className="form-2col">
              <div className="form-field">
                <label>{t.contact.email}</label>
                <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder={t.contact.emailPh} />
              </div>
              <div className="form-field">
                <label>{t.contact.phone}</label>
                <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder={t.contact.phonePh} />
              </div>
            </div>
            <div className="form-field">
              <label>{t.contact.interested}</label>
              <select value={form.topic} onChange={e => setForm({...form, topic: e.target.value})}>
                {t.contact.topics.map((opt, i) => <option key={i} value={opt}>{opt}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label>{t.contact.help}</label>
              <textarea required value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder={t.contact.helpPh} />
            </div>
            <button type="submit" className="form-submit">{t.contact.submit}</button>
            {sent && <div className="form-success">{t.contact.success}</div>}
          </form>
        </div>
      </div>
    </section>
  );
};

/* ============ LIVE MAP ============ */
const LocationMap = () => {
  const { t } = useT();
  return (
    <section className="section" id="location" style={{padding:0}}>
      <div className="map-band">
        <div className="map-band-head">
          <div>
            <p className="section-eyebrow">{t.map.eyebrow}</p>
            <h2 className="section-title" style={{marginBottom:8}}>{t.map.title}</h2>
            <p className="section-sub" style={{maxWidth:560}}>{t.map.sub}</p>
          </div>
          <a className="btn-primary" href={SHORT_MAP_URL} target="_blank" rel="noopener noreferrer" style={{whiteSpace:'nowrap'}}>{t.map.cta}</a>
        </div>
        <div className="map-live">
          <iframe
            src={MAP_EMBED_URL}
            title="Khaleej Masqat — Baghdad, Iraq"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
};

/* ============ FOOTER ============ */
const Footer = () => {
  const { t } = useT();
  const shopHrefs = ["#categories", "#categories", "#categories", "#categories"];
  const companyHrefs = ["#about", "#brands", "#services", "#contact"];
  const supportHrefs = ["#contact", "#contact", "#contact", "#contact"];
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <div className="nav-brand"><KMLogo size={40} /><span style={{fontSize:16}}>{t.brand}</span></div>
            <p className="footer-brand-tag">{t.footer.tagline}</p>
          </div>
          <div className="footer-col">
            <h5>{t.footer.shop}</h5>
            <ul>
              {t.footer.shopLinks.map((l, i) => <li key={i}><a href={shopHrefs[i]}>{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h5>{t.footer.company}</h5>
            <ul>
              {t.footer.companyLinks.map((l, i) => <li key={i}><a href={companyHrefs[i]}>{l}</a></li>)}
            </ul>
          </div>
          <div className="footer-col">
            <h5>{t.footer.support}</h5>
            <ul>
              {t.footer.supportLinks.map((l, i) => <li key={i}><a href={supportHrefs[i]}>{l}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.city}</span>
        </div>
      </div>
    </footer>
  );
};

Object.assign(window, { Nav, Hero, FeatureTiles, Categories, Lineup, Brands, Services, Stats, Contact, LocationMap, Footer });
