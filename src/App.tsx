import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Award, Check, ChevronDown, Heart, Leaf, Mail, Menu, MessageCircle, PackageCheck, Plus, RefreshCw, Search, ShieldCheck, ShoppingBag, Star, TrendingUp, Truck, X, Zap } from 'lucide-react';
import { AppleMark, Brand, Dialog, Reveal } from './components/UI';
import { CartContent, LaptopQuiz, ProductCard, ProductDetails, SearchPanel } from './components/Shop';
import { Information, informationTitles, type InformationKind } from './components/Information';
import { budgetFilter, faqs, loadCart, loadSaved, money, products, type CartItem, type Configuration, type Product, type ProductFilter } from './data';
import { store } from './config';

type Overlay = 'product' | 'cart' | 'search' | 'quiz' | InformationKind | null;

const standards = [
  { Icon: ShieldCheck, number: '01', title: '40 checks. Zero guesswork.', text: 'Screen to storage, battery to backlight. Expertly tested, so you can just get going.' },
  { Icon: RefreshCw, number: '02', title: 'A whole year of reassurance.', text: 'A 12-month hardware warranty comes with every laptop. Peace of mind is not an extra.' },
  { Icon: PackageCheck, number: '03', title: 'Love it. Or send it back.', text: 'Take 7 days to make yourself at home. Not the right fit? We will help make it right.' },
  { Icon: Leaf, number: '04', title: 'Less waste. More possibility.', text: 'Keep great technology in use and out of the waste stream. A small choice with a longer view.' },
];

const testimonials = [
  { title: 'Second-hand? You would never know.', quote: 'I expected a compromise. What I got was a beautiful MacBook that does everything I need, for a lot less than I expected to spend.', name: 'Sophie M.', role: 'Design student', initials: 'SM', color: 'peach' },
  { title: 'The smartest upgrade I have made.', quote: 'From the clear condition guide to opening the box, it all felt considered. My ThinkPad was ready for work before my coffee was.', name: 'James K.', role: 'Small business owner', initials: 'JK', color: 'sage' },
  { title: 'Good for my work. And my wallet.', quote: 'Fast, light, and exactly as described. Knowing it comes with a proper warranty made choosing refurbished a very easy yes.', name: 'Alex R.', role: 'Freelance creative', initials: 'AR', color: 'lavender' },
];

const heroStats = [
  { Icon: Award, value: '40+', label: 'Quality checks' },
  { Icon: ShieldCheck, value: '12 mo', label: 'Warranty' },
  { Icon: Truck, value: 'Free', label: 'Shipping' },
  { Icon: TrendingUp, value: '500+', label: 'Happy customers' },
];

const feature = products[0];
const featureSaving = feature.originalPrice - feature.price;

/** Announcement banner messages that cycle automatically every 4 s */
const announcements = [
  '🎉 Free shipping on all orders across India — no minimum order!',
  '🛡️ Every laptop comes with a 12-month hardware warranty, included.',
  '✅ 40-point quality check on every laptop before it reaches you.',
  '↩️ 7-day returns — not the right fit? We make it right.',
];

export default function App() {
  const reducedMotion = useReducedMotion();
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [filter, setFilter] = useState<ProductFilter>('All laptops');
  const [sort, setSort] = useState('recommended');
  const [saved, setSaved] = useState<string[]>(loadSaved);
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [toast, setToast] = useState('');
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const bagCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowWhatsApp(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    try { localStorage.setItem('lactus-bag', JSON.stringify(cart)); } catch { /* bag also works without storage */ }
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem('lactus-saved', JSON.stringify(saved)); } catch { /* shortlist available during visit */ }
  }, [saved]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!mobileMenu) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenu(false);
        document.querySelector<HTMLButtonElement>('.menu-button')?.focus();
      }
    };
    const onResize = () => { if (window.innerWidth >= 900) setMobileMenu(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenu]);

  /** Auto-cycle announcement banner every 4 s */
  useEffect(() => {
    if (!announcementVisible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [announcementVisible, reducedMotion]);

  const visibleProducts = useMemo(() => {
    const filtered = products.filter((product) =>
      filter === 'All laptops' ||
      (filter === budgetFilter ? product.price < 40000 : filter === 'Saved' ? saved.includes(product.id) : product.category === filter)
    );
    return [...filtered].sort((a, b) =>
      sort === 'price-low' ? a.price - b.price : sort === 'price-high' ? b.price - a.price : 0
    );
  }, [filter, sort, saved]);

  function openDialog(value: Overlay) {
    if (mobileMenu) document.querySelector<HTMLButtonElement>('.menu-button')?.focus();
    setMobileMenu(false);
    setOverlay(value);
  }
  function openProduct(product: Product) { setSelectedProduct(product); openDialog('product'); }
  function shop(nextFilter: ProductFilter = 'All laptops') {
    setFilter(nextFilter);
    setMobileMenu(false);
    setOverlay(null);
    window.setTimeout(() => document.getElementById('laptops')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' }), 50);
  }
  function toggleSave(product: Product) {
    const alreadySaved = saved.includes(product.id);
    setSaved((current) => alreadySaved ? current.filter((id) => id !== product.id) : [...current, product.id]);
    setToast(alreadySaved ? 'Removed from your shortlist.' : 'A good one, saved to your shortlist.');
  }
  function addToBag(product: Product, configuration: Configuration) {
    const id = `${product.id}-${configuration.condition}-${configuration.memory}-${configuration.storage}`;
    if (cart.some((item) => item.id === id && item.quantity >= 5)) {
      setToast('You can add up to five of each laptop configuration.');
      setOverlay('cart');
      return;
    }
    setCart((current) => {
      const existing = current.find((item) => item.id === id);
      if (existing) return current.map((item) => item.id === id ? { ...item, quantity: Math.min(item.quantity + 1, 5) } : item);
      return [...current, { id, productId: product.id, ...configuration, quantity: 1 }];
    });
    setOverlay('cart');
  }

  const overlayTitle =
    overlay === 'product' ? selectedProduct.name :
    overlay === 'cart' ? 'Your shopping bag' :
    overlay === 'search' ? 'Search laptops' :
    overlay === 'quiz' ? 'Find your laptop' :
    overlay ? informationTitles[overlay] : '';

  const whatsappBase = store.founder.whatsapp
    ? `https://wa.me/${store.founder.whatsapp}`
    : '';
  const whatsappHello = whatsappBase
    ? `${whatsappBase}?text=${encodeURIComponent('Hi! I am interested in a renewed laptop from Lactus.')}`
    : '';

  return <MotionConfig reducedMotion="user">
    <div id="site-content">
      <a href="#main" className="skip-link">Skip to content</a>

      {/* ── Announcement banner ─────────────────────────────────────────── */}
      <AnimatePresence>
        {announcementVisible && (
          <motion.div
            className="announcement-bar"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="announcement-inner">
              <AnimatePresence mode="wait">
                <motion.span
                  key={announcementIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="announcement-text"
                >
                  {announcements[announcementIndex]}
                </motion.span>
              </AnimatePresence>
              <button
                className="announcement-close"
                aria-label="Close announcement"
                onClick={() => setAnnouncementVisible(false)}
              >
                <X size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Sticky header ───────────────────────────────────────────────── */}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav-container">
          <a className="brand-link" href="#main" aria-label={`${store.name} home`} onClick={() => setMobileMenu(false)}><Brand /></a>
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#laptops" onClick={() => setFilter('All laptops')}>Shop laptops</a>
            <a href="#standard">The {store.name} standard</a>
            <a href="#story">Our story</a>
            <a href="#reviews">Good words</a>
          </nav>
          <div className="nav-actions">
            <button className="icon-button nav-search" aria-label="Search laptops" onClick={() => openDialog('search')}><Search size={20} strokeWidth={1.6} /></button>
            <button className="bag-button" onClick={() => openDialog('cart')} aria-label={`Open bag, ${bagCount} item${bagCount === 1 ? '' : 's'}`}>
              <ShoppingBag size={19} strokeWidth={1.5} />
              <span>Bag</span>
              <span className={`bag-count ${bagCount > 0 ? 'bag-count--active' : ''}`}>{bagCount}</span>
            </button>
            <button className="icon-button menu-button" aria-label={mobileMenu ? 'Close menu' : 'Open menu'} aria-expanded={mobileMenu} aria-controls="mobile-navigation" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <a href="#laptops" onClick={() => { setMobileMenu(false); setFilter('All laptops'); }}>Shop laptops <ArrowUpRight size={18} /></a>
              <a href="#standard" onClick={() => setMobileMenu(false)}>The {store.name} standard <ArrowUpRight size={18} /></a>
              <a href="#story" onClick={() => setMobileMenu(false)}>Our story <ArrowUpRight size={18} /></a>
              <a href="#reviews" onClick={() => setMobileMenu(false)}>Good words <ArrowUpRight size={18} /></a>
              <button onClick={() => openDialog('quiz')}>Find my perfect fit <ArrowUpRight size={18} /></button>
              {whatsappHello && (
                <a href={whatsappHello} target="_blank" rel="noreferrer noopener" className="mobile-whatsapp">
                  <MessageCircle size={18} />Chat on WhatsApp
                </a>
              )}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main" tabIndex={-1}>

        {/* ── Hero ────────────────────────────────────────────────────────── */}
        <section className="hero" aria-labelledby="hero-title">
          <motion.img
            className="hero-image"
            src="/images/lactus-hero.jpg"
            alt="A beautifully renewed silver laptop on warm stone, with a soft green display"
            width="1376" height="768" fetchPriority="high"
            initial={reducedMotion ? false : { scale: 1.045 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          />
          <div className="hero-shade" />
          <div className="section-container hero-container">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: reducedMotion ? 0 : 0.12, delayChildren: 0.1 } } }}>
              <motion.p className="eyebrow hero-eyebrow" variants={{ hidden: { opacity: 0, y: reducedMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }}>
                <span className="tiny-spark" /> NEW POSSIBILITIES. NOT NEW LAPTOPS.
              </motion.p>
              <motion.h1 id="hero-title" variants={{ hidden: { opacity: 0, y: reducedMotion ? 0 : 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
                <span className="hero-brand">{store.name.toLowerCase()}<span>.</span></span>
                <span className="hero-headline">Second life.<br /><span>First choice.</span></span>
              </motion.h1>
              <motion.p className="hero-description" variants={{ hidden: { opacity: 0, y: reducedMotion ? 0 : 15 }, visible: { opacity: 1, y: 0 } }}>
                Exceptional laptops, expertly renewed.<br />All the possibility. A little less price tag.
              </motion.p>
              <motion.div className="hero-actions" variants={{ hidden: { opacity: 0, y: reducedMotion ? 0 : 12 }, visible: { opacity: 1, y: 0 } }}>
                <a href="#laptops" className="button button-lime">Find your laptop <ArrowUpRight size={19} /></a>
                <a href="#standard" className="hero-secondary">Why renewed? <ArrowDown size={15} /></a>
              </motion.div>
              <motion.p className="hero-founder" variants={{ hidden: { opacity: 0, y: reducedMotion ? 0 : 10 }, visible: { opacity: 1, y: 0 } }}>
                Founded and run by <strong>{store.founder.name}</strong> &middot; every order confirmed personally
              </motion.p>
            </motion.div>
          </div>

          {/* Hero stats bar */}
          <motion.div
            className="hero-stats"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.7 }}
          >
            {heroStats.map(({ Icon, value, label }) => (
              <div key={label} className="hero-stat">
                <Icon size={18} strokeWidth={1.5} />
                <span><strong>{value}</strong><small>{label}</small></span>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ── Brand strip ─────────────────────────────────────────────────── */}
        <section className="brand-strip" aria-label="Premium laptop brands, thoughtfully renewed">
          <div className="section-container brand-strip-inner">
            <p>Iconic brands.<br /><strong>A smarter way to buy.</strong></p>
            <div className="brand-logos">
              <span className="partner-apple" aria-label="Apple"><AppleMark /><span>Apple</span></span>
              <span className="partner-dell">DELL</span>
              <span className="partner-lenovo">Lenovo<span>.</span></span>
              <span className="partner-intel">intel<span>.</span></span>
              <span className="partner-microsoft"><span className="microsoft-symbol"><i /><i /><i /><i /></span>Microsoft</span>
            </div>
          </div>
        </section>

        {/* ── Shop ────────────────────────────────────────────────────────── */}
        <section id="laptops" className="shop-section section-space">
          <div className="section-container">
            <Reveal className="section-topline">
              <div>
                <p className="eyebrow">FIND YOUR EVERYDAY EXTRAORDINARY</p>
                <h2>Good as new. Better for you.</h2>
                <p className="section-description">Your next great laptop, without the not-so-great price. Specifications listed are the original manufacturer figures.</p>
              </div>
              <button className="text-link match-link" onClick={() => openDialog('quiz')}>Not sure? Find your fit <ArrowUpRight size={17} /></button>
            </Reveal>
            <Reveal className="collection-toolbar" delay={0.06}>
              <div className="collection-filters" role="group" aria-label="Filter laptops">
                {(['All laptops', 'Apple', 'Windows', budgetFilter, ...(saved.length || filter === 'Saved' ? ['Saved' as ProductFilter] : [])] as ProductFilter[]).map((value) => (
                  <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)} aria-pressed={filter === value}>
                    {value === 'Saved' && <Heart size={13} />}{value}{value === 'Saved' ? ` (${saved.length})` : ''}
                  </button>
                ))}
              </div>
              <label className="sort-control">
                <span>Sort by:</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort laptops">
                  <option value="recommended">Recommended</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
                <ChevronDown size={14} />
              </label>
            </Reveal>
            <div className="product-grid" aria-live="polite" aria-label={`${visibleProducts.length} laptops found`}>
              <AnimatePresence mode="popLayout">
                {visibleProducts.map((product, index) => (
                  <motion.div key={product.id} layout initial={reducedMotion ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} viewport={{ once: true }} transition={{ duration: 0.45, delay: index * 0.06 }}>
                    <ProductCard product={product} saved={saved.includes(product.id)} onSave={() => toggleSave(product)} onOpen={() => openProduct(product)} />
                  </motion.div>
                ))}
              </AnimatePresence>
              {!visibleProducts.length && (
                <div className="collection-empty">
                  <Heart size={28} /><h3>A little room for your favourites.</h3>
                  <p>Save a laptop with the heart icon, and you will find it here.</p>
                  <button className="text-link" onClick={() => setFilter('All laptops')}>See the collection <ArrowUpRight size={16} /></button>
                </div>
              )}
            </div>
            <Reveal className="collection-note">
              <ShieldCheck size={16} /><p>Every laptop. Expertly checked. Backed for a year.</p>
              <span className="collection-price-note">Prices in {store.region.currency}. Struck-through prices show each model's original launch or listed price.</span>
            </Reveal>
          </div>
        </section>

        {/* ── Promise bar ─────────────────────────────────────────────────── */}
        <section className="promise-bar" aria-label="Our promises to you">
          <div className="section-container promise-bar-inner">
            {[
              { Icon: ShieldCheck, title: '12-month warranty', text: 'Hardware protection from day one.' },
              { Icon: Truck, title: 'Free shipping', text: 'Delivered across India, on us.' },
              { Icon: PackageCheck, title: '7-day returns', text: 'Not right? We make it easy.' },
              { Icon: Zap, title: 'Ready to use', text: 'Fresh OS, cleaned, updated.' },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="promise-item">
                <Icon size={22} strokeWidth={1.4} />
                <div><strong>{title}</strong><span>{text}</span></div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Standard ────────────────────────────────────────────────────── */}
        <section id="standard" className="standard-section section-space">
          <div className="section-container standard-layout">
            <Reveal className="standard-intro">
              <p className="eyebrow">THE {store.name.toUpperCase()} STANDARD</p>
              <h2>Pre-loved.<br />Re-perfected.</h2>
              <p>Second-hand should describe a laptop's story. Never its quality.</p>
              <button className="text-link" onClick={() => openDialog('quality')}>A closer look at our process <ArrowUpRight size={17} /></button>
              <div className="standard-seal" aria-hidden="true"><RefreshCw size={38} strokeWidth={1} /><span>A SECOND LIFE.<br />A HIGHER STANDARD.</span></div>
            </Reveal>
            <div className="standards-grid">
              {standards.map(({ Icon, number, title, text }, index) => (
                <Reveal className="standard-feature" key={number} delay={index * 0.08}>
                  <div className="feature-top"><Icon size={27} strokeWidth={1.35} /><span>{number}</span></div>
                  <h3>{title}</h3><p>{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Story ───────────────────────────────────────────────────────── */}
        <section id="story" className="story-section section-space">
          <div className="section-container story-layout">
            <Reveal className="story-visual">
              <img src="/images/second-life-workspace.jpg" alt="A renewed laptop in a sunlit workspace with natural oak, olive branches, and a morning coffee" width="896" height="1200" loading="lazy" />
            </Reveal>
            <Reveal className="story-copy" delay={0.12}>
              <p className="eyebrow">LESS NEW. MORE YOU.</p>
              <h2>Big things start<br />with a <span className="serif-text">second life.</span></h2>
              <p className="story-description">A fresh idea. A new business. Your next degree. You don't need a brand-new laptop to begin something brilliant.</p>
              <div className="story-benefits">
                <div><Check size={17} /><p><strong>Keep the quality. Lose the markup.</strong><span>Premium performance, at a refreshingly sensible price.</span></p></div>
                <div><Check size={17} /><p><strong>A lighter footprint. A brighter future.</strong><span>Give great tech a longer life, not a place in landfill.</span></p></div>
                <div><Check size={17} /><p><strong>Made ready for whatever is next.</strong><span>Clean, updated, and yours to make your own.</span></p></div>
              </div>
              <div className="founder-card">
                <span className="founder-avatar" aria-hidden="true">{store.founder.initials}</span>
                <div>
                  <p className="founder-label">{store.founder.role.toUpperCase()}</p>
                  <strong>{store.founder.name}</strong>
                  <p className="founder-quote">"Every laptop here is one I would use myself. That is the whole standard."</p>
                  <div className="founder-actions">
                    <button className="text-link founder-link" onClick={() => openDialog('support')}><Mail size={14} /> Talk to me directly</button>
                    {whatsappHello && <a className="text-link founder-link" href={whatsappHello} target="_blank" rel="noreferrer noopener"><MessageCircle size={14} /> WhatsApp me</a>}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Reviews ─────────────────────────────────────────────────────── */}
        <section id="reviews" className="reviews-section section-space">
          <div className="section-container">
            <Reveal className="section-topline reviews-topline">
              <div>
                <p className="eyebrow">A GOOD CHOICE FEELS EVEN BETTER</p>
                <h2>A little less spend.<br />A whole lot of happy.</h2>
              </div>
              <div className="reviews-aside">
                <div className="stars" aria-label="Five stars">{[1, 2, 3, 4, 5].map((v) => <Star key={v} size={18} fill="currentColor" strokeWidth={0} />)}</div>
                <p>New chapters. Good company.</p>
              </div>
            </Reveal>
            <div className="testimonials-grid">
              {testimonials.map((testimonial, index) => (
                <Reveal className="testimonial" key={testimonial.name} delay={index * 0.1}>
                  <span className="quote-mark" aria-hidden="true">&ldquo;</span>
                  <h3>{testimonial.title}</h3>
                  <blockquote>{testimonial.quote}</blockquote>
                  <div className="reviewer">
                    <span className={`reviewer-avatar ${testimonial.color}`}>{testimonial.initials}</span>
                    <div><strong>{testimonial.name}</strong><span>{testimonial.role}</span></div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="reviews-disclaimer">Illustrative stories of a smarter second life.</p>
          </div>
        </section>

        {/* ── Pricing feature ─────────────────────────────────────────────── */}
        <section className="pricing-section" aria-labelledby="pricing-title">
          <div className="section-container pricing-layout">
            <Reveal className="pricing-copy">
              <p className="eyebrow">YOUR BUDGET HAS GOOD TASTE</p>
              <h2 id="pricing-title">Big performance.<br />A smaller price tag.</h2>
              <p>Everything you need. Nothing you don't.<br />That includes the brand-new price.</p>
              <p className="pricing-founder">Run by <strong>{store.founder.name}</strong>, confirmed personally, delivered with a 12-month warranty.</p>
            </Reveal>
            <Reveal className="pricing-offer" delay={0.12}>
              <p className="pricing-model">{feature.name.toUpperCase()} <span>/</span> {feature.chipShort.toUpperCase()} <span>/</span> EXCELLENT CONDITION</p>
              <div className="price-comparison">
                <s aria-label={`Original price ${money(feature.originalPrice)}`}>{money(feature.originalPrice)}</s>
                <strong>{money(feature.price)}<span>{store.region.currency}</span></strong>
              </div>
              <p className="pricing-savings">A fresh start, with {money(featureSaving)} left for the good stuff.</p>
              <button className="button button-lime" onClick={() => openProduct(feature)}>Make it yours <ArrowUpRight size={18} /></button>
              <p className="pricing-fineprint">{feature.memory[0]}GB / {feature.storage[0]}GB. {feature.priceReference}.</p>
            </Reveal>
          </div>
        </section>

        {/* ── FAQ ─────────────────────────────────────────────────────────── */}
        <section id="faq" className="faq-section section-space">
          <div className="section-container faq-layout">
            <Reveal className="faq-intro">
              <p className="eyebrow">A LITTLE CLARITY GOES A LONG WAY</p>
              <h2>Good questions.<br />Straight answers.</h2>
              <p>Still have something on your mind?<br />We are always happy to help.</p>
              <button className="text-link" onClick={() => openDialog('support')}>Ask us anything <ArrowUpRight size={17} /></button>
            </Reveal>
            <Reveal className="faq-list" delay={0.08}>
              {faqs.map((faq, index) => (
                <div className={`faq-item ${openFaq === index ? 'is-open' : ''}`} key={faq.question}>
                  <h3>
                    <button aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} id={`faq-question-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                      {faq.question}<span><Plus size={19} /></span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {openFaq === index && (
                      <motion.div id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.28 }} className="faq-answer">
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* ── Final CTA ───────────────────────────────────────────────────── */}
        <section className="final-cta" aria-labelledby="cta-title">
          <div className="cta-ambient" aria-hidden="true">
            <motion.svg viewBox="0 0 480 480" animate={reducedMotion ? {} : { rotate: [0, 14, 0], scale: [1, 1.035, 1] }} transition={{ duration: 20, ease: 'easeInOut', repeat: Infinity }}>
              <circle cx="240" cy="240" r="170" /><circle cx="240" cy="240" r="220" /><path d="M180 84l62-26-27 63M300 396l-62 26 27-63" />
            </motion.svg>
          </div>
          <Reveal className="section-container final-cta-content">
            <p className="eyebrow">GREAT TECH. A BETTER CHOICE.</p>
            <h2 id="cta-title">Your next chapter.<br />Brilliantly renewed.</h2>
            <p>The laptop you want. The choice you can feel good about.</p>
            <div className="cta-actions">
              <button className="button button-dark" onClick={() => shop()}>Find your laptop <ArrowUpRight size={18} /></button>
              {whatsappHello && (
                <a className="button button-whatsapp" href={whatsappHello} target="_blank" rel="noreferrer noopener">
                  <MessageCircle size={18} /> Chat on WhatsApp
                </a>
              )}
            </div>
          </Reveal>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────────── */}
      <footer className="site-footer">
        <div className="section-container">
          <div className="footer-main">
            <div className="footer-brand">
              <a href="#main" aria-label={`${store.name} home`}><Brand /></a>
              <p>Second life. First choice.<br />Thoughtfully renewed laptops for what is next.</p>
              <p className="footer-founder">Founded by <strong>{store.founder.name}</strong></p>
              <div className="footer-contact">
                <button className="text-link" onClick={() => openDialog('support')}>Say hello <ArrowUpRight size={15} /></button>
                {whatsappBase && <a className="text-link" href={whatsappBase} target="_blank" rel="noreferrer noopener"><MessageCircle size={14} /> WhatsApp</a>}
              </div>
            </div>
            <div className="footer-column">
              <h3>Find your laptop</h3>
              <button onClick={() => shop()}>All laptops</button>
              <button onClick={() => shop('Apple')}>Apple</button>
              <button onClick={() => shop('Windows')}>Windows</button>
              <button onClick={() => shop(budgetFilter)}>{budgetFilter}</button>
            </div>
            <div className="footer-column">
              <h3>A little about us</h3>
              <a href="#standard">The {store.name} standard</a>
              <a href="#story">Our story</a>
              <a href="#reviews">Good words</a>
              <button onClick={() => openDialog('quality')}>Our 40-point check</button>
            </div>
            <div className="footer-column">
              <h3>Here to help</h3>
              <a href="#faq">FAQs</a>
              <button onClick={() => openDialog('shipping')}>Shipping &amp; returns</button>
              <button onClick={() => openDialog('warranty')}>Your warranty</button>
              <button onClick={() => openDialog('support')}>Get in touch</button>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} {store.name}. A fresh take on second-hand.</p>
            <div>
              <button onClick={() => openDialog('privacy')}>Privacy</button>
              <button onClick={() => openDialog('terms')}>Terms</button>
              <span>{store.region.label} <span className="footer-currency">/</span> {store.region.currency}</span>
            </div>
          </div>
        </div>
      </footer>
    </div>

    {/* ── Dialogs & overlays ──────────────────────────────────────────── */}
    <AnimatePresence mode="wait">
      {overlay && (
        <Dialog key={overlay} title={overlayTitle} onClose={() => setOverlay(null)} drawer={overlay === 'cart'} wide={overlay === 'product'}>
          {overlay === 'product' ? <ProductDetails key={selectedProduct.id} product={selectedProduct} onAdd={addToBag} /> :
           overlay === 'cart' ? <CartContent cart={cart} onQuantity={(id, delta) => setCart((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Math.min(5, item.quantity + delta)) } : item))} onRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))} onShop={() => shop()} /> :
           overlay === 'search' ? <SearchPanel saved={saved} onOpen={openProduct} /> :
           overlay === 'quiz' ? <LaptopQuiz onOpen={openProduct} /> :
           <Information kind={overlay} />}
        </Dialog>
      )}
    </AnimatePresence>

    {/* ── Toast notification ──────────────────────────────────────────── */}
    <AnimatePresence>
      {toast && (
        <motion.div className="toast" role="status" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
          <Check size={16} />{toast}
        </motion.div>
      )}
    </AnimatePresence>

    {/* ── Floating WhatsApp FAB ───────────────────────────────────────── */}
    {whatsappHello && (
      <AnimatePresence>
        {showWhatsApp && (
          <motion.a
            className="whatsapp-fab"
            href={whatsappHello}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Chat with us on WhatsApp"
            initial={{ opacity: 0, scale: 0.7, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <MessageCircle size={26} fill="currentColor" strokeWidth={0} />
            <span>Chat</span>
          </motion.a>
        )}
      </AnimatePresence>
    )}
  </MotionConfig>;
}
