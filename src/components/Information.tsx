import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, ChevronDown, Copy, Mail, ShieldCheck } from 'lucide-react';
import { mailtoOrder, store } from '../config';
import { qualityChecks } from '../data';

export type InformationKind = 'quality' | 'story' | 'support' | 'shipping' | 'warranty' | 'privacy' | 'terms';
export const informationTitles: Record<InformationKind, string> = {
  quality: 'Forty checks. One higher standard.',
  story: 'Great tech deserves another chapter.',
  support: `Talk to ${store.founder.name} directly.`,
  shipping: 'A smooth arrival. An easy return.',
  warranty: 'A full year of "we\'ve got you."',
  privacy: 'Your privacy, respected.',
  terms: 'The clear, simple version.',
};
const email = store.founder.email;

export function Information({ kind }: { kind: InformationKind }) {
  const [copied, setCopied] = useState(false);
  const [sent, setSent] = useState(false);
  const [feedback, setFeedback] = useState('');

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback('');
    const values = new FormData(event.currentTarget);
    const subject = String(values.get('subject') || 'A question for Lactus');
    const message = String(values.get('message') || '').trim();
    if (message.length < 5) { setFeedback('Please include a short message so we know how to help.'); return; }
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    setSent(true);
  }

  async function copyEmail() {
    setFeedback('');
    try { await navigator.clipboard.writeText(email); setCopied(true); }
    catch { setCopied(false); setFeedback('Your browser could not copy the address. You can select it and copy it manually.'); }
  }

  return <div className="information-content">
    <p className="eyebrow">A LITTLE MORE {store.name.toUpperCase()}</p><h2>{informationTitles[kind]}</h2>
    {feedback && <p className="form-error" role="alert">{feedback}</p>}
    {kind === 'quality' && <><p className="dialog-intro">Not just switched on. Put through its paces. Every laptop passes these 40 checks before it earns a second life with you.</p><div className="quality-groups">{qualityChecks.map((group) => <details key={group.title}><summary><span>{group.title}</span><span>{group.checks.length} checks <ChevronDown size={15} /></span></summary><ul>{group.checks.map((check) => <li key={check}><Check size={14} />{check}</li>)}</ul></details>)}</div><p className="information-footnote"><ShieldCheck size={18} /> The same standard, whichever cosmetic grade you choose.</p></>}
    {kind === 'story' && <div className="prose-content"><p>Some of the best things in life are not brand new. A favourite record. A well-loved jacket. And, as it turns out, your next laptop.</p><h3>A better kind of upgrade.</h3><p>{store.name} was started by {store.founder.name} around a simple idea: great technology should have a longer life, and getting it should not cost the earth. We find capable laptops with more to give, and give them the care they deserve.</p><h3>The care makes the difference.</h3><p>From secure data erasure and careful repairs to our 40-point inspection, every step is designed to turn "second-hand" into a genuinely first-choice experience.</p><h3>Less new. More possibility.</h3><p>Keeping existing technology in use helps reduce electronic waste and the demand for newly manufactured devices. One purchase does not change everything. Thoughtful choices add up.</p><h3>Who you are buying from.</h3><p>{store.name} is run by {store.founder.name}. Every order is confirmed personally, and every question is answered by the same person who checked your laptop. Write to <a href={`mailto:${email}`}>{email}</a>.</p></div>}
    {kind === 'support' && <><p className="dialog-intro">Choosing a laptop? Need a little help with one you already have? Your message goes straight to {store.founder.name}, who runs {store.name}.</p><div className="contact-email"><Mail size={19} /><a href={`mailto:${email}`}>{email}</a><button className="icon-button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={17} /> : <Copy size={17} />}</button></div>{copied && <p className="copy-status" role="status">Email address copied.</p>}<form className="support-form" onSubmit={prepareMessage}><label>What can we help with?<select name="subject"><option>Help choosing a laptop</option><option>Shipping or delivery</option><option>A return or warranty question</option><option>Payment or invoicing</option><option>Something else</option></select></label><label>Your message<textarea name="message" rows={4} placeholder="Tell us a little about what you need..." minLength={5} required /></label><button className="button button-dark button-full" type="submit">Open email draft <ArrowUpRight size={17} /></button><p className="form-helper">Opens your email app addressed to {email}. Nothing is sent automatically.</p>{sent && <p className="copy-status" role="status">Your email app has been requested. If it did not open, copy the address above and send your message directly.</p>}</form></>}
    {kind === 'shipping' && <div className="prose-content"><h3>The delivery details.</h3><p>{store.region.shippingNote}. Orders are prepared in 1–2 working days and normally delivered within 3–6 working days, depending on your PIN code. Tracking is shared as soon as your laptop is dispatched. {store.name} ships within India.</p><h3>7 days to make up your mind.</h3><p>Your return window begins on the day of delivery. To start a return, email {email} with your order reference. Return the laptop in its received condition with all included accessories. Remove personal accounts and back up your data before returning it.</p><h3>No guessing games.</h3><p>We confirm return instructions and any applicable shipping cost before you send anything. Refunds are made to your original payment method after inspection, normally within 5–7 working days.</p><p className="preview-notice">Store policy shown here is what {store.founder.name} commits to. Please confirm dispatch timelines for your location before launch.</p></div>}
    {kind === 'warranty' && <div className="prose-content"><p>Every {store.name} laptop includes a 12-month limited hardware warranty starting on delivery. You do not need to buy an upgrade to feel covered.</p><h3>What is covered?</h3><p>Hardware faults that develop during normal use, including defects in the display, keyboard, storage, memory, and internal components. We diagnose the issue and, where appropriate, arrange a repair or equivalent replacement.</p><h3>What is not covered?</h3><p>Accidental or liquid damage, cosmetic wear, damage caused by unauthorised repairs, software issues, and normal battery degradation. Battery capacity is tested to at least 80% of original capacity before dispatch.</p><h3>One simple first step.</h3><p>Email {email} with your order reference and a description of the issue. Back up your data before any repair. This limited warranty does not affect your statutory consumer rights.</p></div>}
    {kind === 'privacy' && <div className="prose-content"><p>This storefront keeps things deliberately simple. There are no advertising trackers, no analytics cookies, and no card fields.</p><h3>What stays on your device.</h3><p>Your bag and shortlist are stored in your browser's local storage so they survive a page refresh. Order selections and totals are kept locally too. Your name, address, and phone number are never saved by this website — they only travel in the order message you send.</p><h3>What you type at checkout.</h3><p>Delivery details are used only to compose your order request. They are not submitted to a server and are not stored in local storage. No payment details are requested anywhere on the site.</p><h3>How payment works.</h3><p>You pay {store.founder.name} directly by UPI or through the payment link shown at checkout. Payment is confirmed in your own app, so your UPI PIN, passwords, and card numbers should never be entered on this website.</p><h3>External services.</h3><p>Google Fonts supplies the site's typography and may receive standard connection information such as an IP address. Email and WhatsApp links open those apps; anything you send is handled by that provider.</p><h3>Questions?</h3><p>Contact {email}. A live store should publish its own finalised privacy policy before accepting real customer orders.</p></div>}
    {kind === 'terms' && <div className="prose-content"><h3>Who sells to you.</h3><p>{store.name} is operated by {store.founder.name}. Orders and enquiries are handled at {email}. Prices are shown in {store.region.currency} and payment is settled directly with the founder by UPI or a published payment link.</p><h3>Product information.</h3><p>Hardware specifications listed for each model reflect the original manufacturer specifications for that model, with the reference source linked on each product. Renewed units may show cosmetic wear appropriate to their condition grade, and original accessories may be substituted with compatible, safety-tested equivalents.</p><h3>Prices and offers.</h3><p>Struck-through prices describe the model's original launch or listed price, as noted on each product. Renewed pricing is set by {store.name}. Stock is one-of-a-kind by nature, so availability is confirmed personally before dispatch.</p><h3>Orders, payment, and cancellation.</h3><p>An order is confirmed once payment is received and availability is verified. You may cancel before dispatch for a full refund. Statutory consumer rights, including the 7-day return window described in our shipping policy, apply in addition to these terms.</p><h3>Contact.</h3><p>Questions about an order, a return, or a warranty claim: {email}. You can also use the pre-filled order email at checkout, or <a href={mailtoOrder('ENQUIRY', ['Please share availability and payment details.'], 0)}>email us directly</a>.</p></div>}
  </div>;
}
