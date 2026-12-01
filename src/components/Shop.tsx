import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCircle2, Copy, ExternalLink, GraduationCap, Heart, Laptop, Mail, MessageCircle, Minus, Plus, Search, ShieldCheck, ShoppingBag, Smartphone, Sparkles, Trash2 } from 'lucide-react';
import { mailtoOrder, money, store, upiIntent, whatsappOrder } from '../config';
import { budgetFilter, conditionDescriptions, configuredPrice, products, type CartItem, type Condition, type Configuration, type Product } from '../data';

export function ProductCard({ product, saved, onSave, onOpen }: { product: Product; saved: boolean; onSave: () => void; onOpen: () => void }) {
  const savingPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  return <article className="product-card">
    <div className="product-visual">
      <button className="product-image-button" onClick={onOpen} aria-label={`Explore ${product.name}`}><span className="product-badge">{product.badge}</span><img src={product.image} alt={`${product.name}, professionally renewed, open in a studio`} width="1200" height="896" loading="lazy" /></button>
      <button className={`save-button ${saved ? 'is-saved' : ''}`} aria-label={`${saved ? 'Unsave' : 'Save'} ${product.name}`} aria-pressed={saved} onClick={onSave}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button>
      <span className="product-saving-badge" aria-label={`Save ${savingPercent}%`}>−{savingPercent}%</span>
    </div>
    <div className="product-info">
      <p className="product-condition"><span /> Excellent condition</p>
      <h3><button onClick={onOpen}>{product.name}</button></h3>
      <p className="product-spec-line">{product.chipShort} <span>&middot;</span> {product.memory[0]}GB RAM <span>&middot;</span> {product.storage[0]}GB SSD</p>
      <div className="product-bottom"><div className="product-price"><strong>{money(product.price)}</strong><s title={product.priceReference}>{money(product.originalPrice)}</s></div><button className="product-explore" onClick={onOpen} aria-label={`Configure ${product.name}`}><ArrowUpRight size={21} /></button></div>
    </div>
  </article>;
}

export function ProductDetails({ product, onAdd }: { product: Product; onAdd: (product: Product, configuration: Configuration) => void }) {
  const [condition, setCondition] = useState<Condition>('Excellent');
  const [memory, setMemory] = useState(product.memory[0]);
  const [storage, setStorage] = useState(product.storage[0]);
  const [copied, setCopied] = useState(false);
  const configuration = { condition, memory, storage };
  const price = configuredPrice(product, configuration);

  async function copyModel() {
    try { await navigator.clipboard.writeText(`${product.name} ${product.model}`); setCopied(true); } catch { setCopied(false); }
  }

  return <div className="product-detail">
    <div className="detail-visual"><span className="eyebrow">A VERY GOOD SECOND CHAPTER</span><img src={product.image} alt={product.name} width="1200" height="896" /><span className="detail-image-note">Studio imagery. Cosmetic finish varies by grade.</span></div>
    <div className="detail-content">
      <p className="eyebrow">{product.brand.toUpperCase()} / {store.name.toUpperCase()} RENEWED</p>
      <h2>{product.name}</h2>
      <p className="detail-model">{product.model} <span>&middot;</span> {product.year}</p>
      <p className="detail-description">{product.description}</p>
      <dl className="spec-grid">
        {product.specs.map((spec) => <div className="spec-row" key={spec.label}><dt>{spec.label}</dt><dd>{spec.value}</dd></div>)}
      </dl>
      <a className="source-link" href={product.source.url} target="_blank" rel="noreferrer noopener">Verified against {product.source.label} <ExternalLink size={13} /></a>
      <fieldset className="condition-fieldset">
        <legend>Make it your kind of perfect</legend>
        <div className="condition-options">{(['Good', 'Excellent', 'Like new'] as Condition[]).map((grade) => <button key={grade} className={condition === grade ? 'selected' : ''} onClick={() => setCondition(grade)} aria-pressed={condition === grade}>{grade}{condition === grade && <Check size={13} />}</button>)}</div>
        <p className="condition-note" aria-live="polite">{conditionDescriptions[condition]}</p>
      </fieldset>
      <div className="configuration-row">
        <label>Memory<select value={memory} onChange={(event) => setMemory(Number(event.target.value))}>{product.memory.map((value) => <option key={value} value={value}>{value}GB RAM{value > product.memory[0] ? ` (+${money(4000)})` : ''}</option>)}</select></label>
        <label>Storage<select value={storage} onChange={(event) => setStorage(Number(event.target.value))}>{product.storage.map((value) => <option key={value} value={value}>{value}GB SSD{value > product.storage[0] ? ` (+${money(2500)})` : ''}</option>)}</select></label>
      </div>
      <div className="detail-price-row"><strong aria-live="polite">{money(price)}<span> {store.region.currency}</span></strong><span><ShieldCheck size={16} /> 12-month warranty</span></div>
      <button className="button button-lime button-full" onClick={() => onAdd(product, configuration)}>Add to bag <ShoppingBag size={18} /></button>
      <p className="detail-shipping">{store.region.shippingNote}. 7 days to fall in love.</p>
      <button className="detail-copy text-link" onClick={copyModel}>{copied ? 'Model copied.' : `Copy model: ${product.model}`} <Copy size={13} /></button>
    </div>
  </div>;
}

export function SearchPanel({ saved, onOpen }: { saved: string[]; onOpen: (product: Product) => void }) {
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    // A budget phrase such as "under 40000" or "₹35,000" filters by price.
    const budget = normalized.match(/(?:under|below|less than|rs\.?|₹|inr)\s*₹?\s*([0-9][0-9,]*)/);
    return products.filter((product) => {
      if (savedOnly && !saved.includes(product.id)) return false;
      if (budget) return product.price < Number(budget[1].replace(/,/g, ''));
      const text = `${product.name} ${product.brand} ${product.category} ${product.chipShort} ${product.model} ${product.year} ${product.description}`.toLowerCase();
      return normalized.split(/\s+/).every((word) => text.includes(word));
    });
  }, [query, saved, savedOnly]);
  return <div className="search-content"><p className="eyebrow">LET'S FIND YOUR NEXT CHAPTER</p><h2>A little search. A great find.</h2><div className="search-field"><Search size={20} /><input data-autofocus type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Try MacBook, Windows, or under ${money(40000)}`} aria-label="Search the laptop collection" /></div><div className="search-tabs"><button className={!savedOnly ? 'active' : ''} onClick={() => setSavedOnly(false)}>The collection</button><button className={savedOnly ? 'active' : ''} onClick={() => setSavedOnly(true)}><Heart size={14} /> Your shortlist ({saved.length})</button></div><div className="search-results" aria-live="polite">{results.map((product) => <button className="search-result" key={product.id} onClick={() => onOpen(product)}><img src={product.image} alt="" width="120" height="90" /><span><strong>{product.name}</strong><small>{product.memory[0]}GB RAM &middot; {product.storage[0]}GB SSD</small></span><span className="search-result-price">{money(product.price)}<ArrowUpRight size={17} /></span></button>)}{!results.length && <div className="empty-results"><Laptop size={32} /><h3>{savedOnly ? 'Your shortlist is a blank canvas.' : 'No laptops found. Yet.'}</h3><p>{savedOnly ? 'Tap the heart on a laptop to keep it here.' : `Try a brand name, Windows, or a budget like under ${money(40000)}.`}</p><button className="text-link" onClick={() => { setQuery(''); setSavedOnly(false); }}>Explore all laptops <ArrowRight size={16} /></button></div>}</div></div>;
}

export function LaptopQuiz({ onOpen }: { onOpen: (product: Product) => void }) {
  const [step, setStep] = useState(0);
  const [purpose, setPurpose] = useState('');
  const [budget, setBudget] = useState('');
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const heading = document.querySelector<HTMLElement>('.quiz-content h2');
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }, 300);
    return () => window.clearTimeout(timer);
  }, [step]);
  const recommendation = budget === 'tight' ? products[1] : purpose === 'creative' ? products[0] : purpose === 'work' ? products[2] : products[0];
  const reasons: Record<string, string> = {
    'macbook-air-m1': 'Light in your bag, silent under pressure, and the M1 chip still outperforms many newer Windows laptops for everyday work and editing.',
    'thinkpad-x1': 'The most laptop for your money here. 16GB of memory, a 16:10 business display, and a keyboard built for long days.',
    'dell-xps-13': 'A 500-nit InfinityEdge display in a 1.2 kg chassis, with Thunderbolt 4 on both sides for docks and external monitors.',
  };
  return <div className="quiz-content"><p className="eyebrow">THE {store.name.toUpperCase()} LAPTOP FINDER</p><div className="quiz-progress" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label="Laptop finder progress">{[0, 1, 2].map((index) => <span key={index} className={index <= step ? 'complete' : ''} />)}</div><AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.2 }}>
    {step === 0 && <><h2>What is your next big thing?</h2><p className="dialog-intro">A little about your day helps us find your perfect fit.</p><div className="quiz-options">{[{ id: 'study', title: 'Study & everyday life', text: 'Notes, streaming, and a few too many tabs.', Icon: GraduationCap }, { id: 'work', title: 'Work & getting things done', text: 'Meetings, spreadsheets, and making moves.', Icon: Laptop }, { id: 'creative', title: 'Creative projects', text: 'Designing, editing, and bringing ideas to life.', Icon: Sparkles }].map(({ id, title, text, Icon }) => <button key={id} className={`quiz-option ${purpose === id ? 'selected' : ''}`} aria-pressed={purpose === id} onClick={() => setPurpose(id)}><Icon size={23} /><span><strong>{title}</strong><small>{text}</small></span><span className="radio-indicator">{purpose === id && <span />}</span></button>)}</div><button className="button button-dark button-full" disabled={!purpose} onClick={() => setStep(1)}>A little more about you <ArrowRight size={17} /></button></>}
    {step === 1 && <><h2>What feels right for your budget?</h2><p className="dialog-intro">Good value looks a little different to everyone.</p><div className="quiz-options">{[{ id: 'tight', title: `Under ${money(40000)}`, text: 'Everyday essentials. Extraordinary value.' }, { id: 'mid', title: `${money(40000)} – ${money(50000)}`, text: 'The sweet spot for power and portability.' }, { id: 'flexible', title: 'I am flexible', text: 'Find the right fit. We can take it from there.' }].map(({ id, title, text }) => <button key={id} className={`quiz-option ${budget === id ? 'selected' : ''}`} aria-pressed={budget === id} onClick={() => setBudget(id)}><span><strong>{title}</strong><small>{text}</small></span><span className="radio-indicator">{budget === id && <span />}</span></button>)}</div><button className="button button-lime button-full" disabled={!budget} onClick={() => setStep(2)}>Find my match <ArrowUpRight size={18} /></button><button className="quiz-back text-link" onClick={() => setStep(0)}><ArrowLeft size={15} /> Back</button></>}
    {step === 2 && <><h2>We think you two will get along.</h2><div className="quiz-recommendation"><img src={recommendation.image} alt={recommendation.name} width="1200" height="896" /><div><h3>{recommendation.name}</h3><strong>{money(recommendation.price)}</strong></div><p>{reasons[recommendation.id]}</p></div><button className="button button-lime button-full" onClick={() => onOpen(recommendation)}>Meet your match <ArrowUpRight size={18} /></button><button className="quiz-back text-link" onClick={() => { setStep(0); setPurpose(''); setBudget(''); }}>Start again <ArrowRight size={14} /></button></>}
  </motion.div></AnimatePresence></div>;
}

export function CartContent({ cart, onQuantity, onRemove, onShop }: {
  cart: CartItem[];
  onQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onShop: () => void;
}) {
  const [stage, setStage] = useState<'bag' | 'checkout' | 'pay' | 'confirmation'>('bag');
  const [order, setOrder] = useState({ id: '', name: '', total: 0, lines: [] as string[], phone: '' });
  const [formError, setFormError] = useState('');
  const [copied, setCopied] = useState('');
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + configuredPrice(products.find((entry) => entry.id === item.productId)!, item) * item.quantity, 0);
  const { upiId, paymentLink } = store.payment;
  const { whatsapp, name: founderName } = store.founder;

  useEffect(() => {
    if (stage === 'bag') return;
    const timer = window.setTimeout(() => {
      const selector = stage === 'checkout' ? '.checkout-form input[name="name"]' : stage === 'pay' ? '.pay-stage h2' : '.cart-confirmation h2';
      const target = document.querySelector<HTMLElement>(selector);
      if (target) { if (stage !== 'checkout') target.tabIndex = -1; target.focus({ preventScroll: true }); }
      document.querySelector('.cart-scroll')?.scrollTo({ top: 0 });
    }, 120);
    return () => window.clearTimeout(timer);
  }, [stage]);

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get('name') || '').trim();
    const address = String(values.get('address') || '').trim();
    const city = String(values.get('city') || '').trim();
    const pin = String(values.get('pin') || '').trim();
    const phone = String(values.get('phone') || '').replace(/\D/g, '');
    if (name.length < 2 || address.length < 5 || !city || !/^[0-9]{6}$/.test(pin)) {
      setFormError('Please add your full name, a complete delivery address, and a 6-digit PIN code.');
      return;
    }
    if (phone.length < 10) { setFormError('Please add a 10-digit mobile number so we can confirm delivery.'); return; }
    const lines = cart.map((item) => {
      const product = products.find((entry) => entry.id === item.productId)!;
      return `${product.name} (${product.model}) — ${item.condition}, ${item.memory}GB / ${item.storage}GB × ${item.quantity} — ${money(configuredPrice(product, item) * item.quantity)}`;
    });
    const id = `LAC-${Date.now().toString(36).slice(-6).toUpperCase()}`;
    setOrder({ id, name: name.split(' ')[0], total, lines, phone });
    try {
      // Only the order selections are kept locally. No personal details are stored.
      localStorage.setItem('lactus-order-preview', JSON.stringify({ id, total, items: cart, created: new Date().toISOString() }));
    } catch { /* Ordering still works when browser storage is unavailable. */ }
    setFormError('');
    setStage('pay');
  }

  async function copyValue(value: string, key: string) {
    try { await navigator.clipboard.writeText(value); setCopied(key); } catch { setCopied(''); }
  }

  if (stage === 'confirmation') return <div className="cart-confirmation"><span className="confirmation-icon"><CheckCircle2 size={35} /></span><p className="eyebrow">YOUR NEXT CHAPTER IS BOOKED</p><h2>Thanks, {order.name}. Order noted.</h2><p>{founderName} has your order reference <strong>{order.id}</strong> and will confirm your laptop and delivery personally. Keep the reference for your records.</p><div className="confirmation-summary"><span>Order reference<strong>{order.id}</strong></span><span>Amount to pay<strong>{money(order.total)}</strong></span></div><p className="preview-notice">Payment is settled directly with {founderName} — never on this page. {store.name} never asks for your card details, UPI PIN, or passwords. Your address and phone number were used only to prepare this order request and are not stored by the website.</p><div className="confirmation-actions"><a className="text-link" href={mailtoOrder(order.id, order.lines, order.total)}><Mail size={14} /> Email your order again</a>{whatsapp && <a className="text-link" href={whatsappOrder(order.id, order.lines, order.total)} target="_blank" rel="noreferrer noopener"><MessageCircle size={14} /> Send on WhatsApp</a>}</div><button className="button button-dark button-full" onClick={onShop}>Back to the good stuff <ArrowRight size={17} /></button></div>;

  if (stage === 'pay') return <div className="pay-stage">
    <p className="eyebrow">ALMOST YOURS</p>
    <h2>Confirm your payment.</h2>
    <p className="dialog-intro">Order <strong>{order.id}</strong> for <strong>{money(order.total)}</strong>. Payment goes straight to {founderName} — you confirm the amount in your own app.</p>
    <div className="order-summary">{order.lines.map((line) => <p key={line}>{line}</p>)}<div className="order-summary-total"><span>Total payable</span><strong>{money(order.total)}</strong></div></div>
    {upiId && <div className="pay-options">
      <a className="button button-lime button-full" href={upiIntent(order.total, order.id)}>Pay {money(order.total)} by UPI <Smartphone size={18} /></a>
      <button className="pay-copy text-link" onClick={() => copyValue(upiId, 'upi')}>{copied === 'upi' ? 'UPI ID copied.' : `Copy UPI ID: ${upiId}`} <Copy size={13} /></button>
      <p className="pay-hint">Opens your UPI app on mobile. On a computer, copy the UPI ID and pay from any UPI app, then confirm below.</p>
    </div>}
    {paymentLink && <div className="pay-options"><a className="button button-dark button-full" href={paymentLink} target="_blank" rel="noreferrer noopener">Pay securely online <ExternalLink size={17} /></a></div>}
    {!upiId && !paymentLink && <div className="pay-options"><p className="pay-hint">Direct online payment is being set up. Send your order now and {founderName} will reply with the payment details and confirm your laptop.</p></div>}
    <div className="pay-handoff">
      {whatsapp && <a className="button button-outline button-full" href={whatsappOrder(order.id, order.lines, order.total)} target="_blank" rel="noreferrer noopener">Send order on WhatsApp <MessageCircle size={18} /></a>}
      <a className="button button-outline button-full" href={mailtoOrder(order.id, order.lines, order.total)}>Email order to {founderName} <Mail size={18} /></a>
    </div>
    <button className="button button-lime button-full" onClick={() => setStage('confirmation')}>I have paid — confirm my order <ArrowRight size={18} /></button>
    <button className="quiz-back text-link" onClick={() => setStage('checkout')}><ArrowLeft size={15} /> Back to delivery details</button>
  </div>;

  return <div className="cart-content">
    <div className="cart-heading">{stage === 'checkout' && <button className="text-link cart-back" onClick={() => setStage('bag')}><ArrowLeft size={16} /> Back to your bag</button>}<p className="eyebrow">GOOD CHOICES LIVE HERE</p><h2>{stage === 'bag' ? 'Your bag.' : 'Your next chapter.'}</h2><p>{stage === 'bag' ? `${count} laptop${count === 1 ? '' : 's'}. A whole lot of possibility.` : 'Delivery details, then payment straight to the founder.'}</p></div>
    {cart.length === 0 ? <div className="empty-bag"><ShoppingBag size={46} strokeWidth={1.2} /><h3>A little empty.<br />A lot of potential.</h3><p>Your next great laptop is waiting to meet you.</p><button className="button button-lime" onClick={onShop}>Explore the collection <ArrowUpRight size={18} /></button></div> : <>
      <div className="cart-scroll">{stage === 'bag' ? cart.map((item) => {
        const product = products.find((entry) => entry.id === item.productId)!;
        return <article className="cart-item" key={item.id}><img src={product.image} alt={product.name} width="120" height="100" /><div className="cart-item-info"><h3>{product.name}</h3><p>{item.condition} &middot; {item.memory}GB / {item.storage}GB</p><strong>{money(configuredPrice(product, item))}</strong><div className="cart-item-actions"><div className="quantity-control"><button aria-label={`Decrease quantity of ${product.name}`} disabled={item.quantity === 1} onClick={() => onQuantity(item.id, -1)}><Minus size={13} /></button><span aria-live="polite">{item.quantity}</span><button aria-label={`Increase quantity of ${product.name}`} disabled={item.quantity === 5} onClick={() => onQuantity(item.id, 1)}><Plus size={13} /></button></div><button className="remove-button" onClick={() => onRemove(item.id)} aria-label={`Remove ${product.name}`}><Trash2 size={15} /></button></div></div></article>;
      }) : <form id="checkout-form" className="checkout-form" onSubmit={submitDetails}>
        <div className="preview-notice"><strong>A quick note on payment.</strong> You will pay {founderName} directly by UPI or the payment link shown next. This site never collects card details or UPI PINs.</div>
        <label>Full name<input data-autofocus name="name" autoComplete="name" placeholder="Your first and last name" minLength={2} required /></label>
        <label>Mobile number<input name="phone" type="tel" autoComplete="tel" inputMode="numeric" placeholder="10-digit mobile number" pattern="[0-9+\s-]{10,15}" title="A valid mobile number" required /></label>
        <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
        <label>Delivery address<input name="address" autoComplete="street-address" placeholder="House, street, landmark" minLength={5} required /></label>
        <div className="form-row"><label>City<input name="city" autoComplete="address-level2" placeholder="Your city" required /></label><label>State<input name="state" autoComplete="address-level1" placeholder="State" required /></label></div>
        <div className="form-row"><label>PIN code<input name="pin" autoComplete="postal-code" inputMode="numeric" placeholder="110001" pattern="[0-9]{6}" title="A valid 6-digit PIN code" maxLength={6} required /></label><label>Country<select name="country" autoComplete="country-name" defaultValue="India"><option>India</option></select></label></div>
        {formError && <p className="form-error" role="alert">{formError}</p>}
      </form>}</div>
      <div className="cart-footer"><div className="cart-total-line"><span>Subtotal</span><span>{money(total)}</span></div><div className="cart-total-line cart-total-line--small"><span>Standard shipping across India</span><span>On us</span></div><div className="cart-total"><strong>{stage === 'checkout' ? 'Amount payable' : 'Total'}</strong><strong>{money(total)}<small> {store.region.currency}</small></strong></div><p className="tax-note">GST invoice included where applicable.</p>{stage === 'bag' ? <button className="button button-lime button-full" onClick={() => setStage('checkout')}>Continue to checkout <ArrowRight size={18} /></button> : <button className="button button-lime button-full" type="submit" form="checkout-form">Continue to payment <ArrowRight size={18} /></button>}<p className="cart-reassurance"><ShieldCheck size={14} /> 12-month warranty and 7-day returns, included.</p></div>
    </>}
  </div>;
}

export { budgetFilter };
