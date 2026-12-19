import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, Send, Mail, Phone, MessageCircle, Linkedin } from 'lucide-react';
import emailjs from 'emailjs-com';
import { identity } from '../data/content';
import { track } from '../utils/analytics';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');
  const sending = useRef(false);
  const service = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const template = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  const configured = Boolean(service && template && publicKey);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || !configured) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = Object.fromEntries(['name', 'email', 'subject', 'message'].map(k => [k, String(data.get(k) ?? '').trim()]));
    if (Object.values(values).some(v => !v)) { setError('Merci de remplir tous les champs.'); setStatus('error'); return; }
    sending.current = true; setStatus('sending'); setError('');
    try {
      await emailjs.send(service, template, values, publicKey);
      form.reset(); setStatus('success'); track('contact_form_sent', 'contact');
    } catch {
      setError("Le message n'a pas pu être envoyé. Vous pouvez m'écrire directement par email.");
      setStatus('error');
    } finally { sending.current = false; }
  }

  return <section id="contact" className="section contact">
    <div className="wrap contact-grid">
      <div>
        <p className="kicker">Contact</p>
        <h2>Travaillons ensemble</h2>
        <p className="lead">Un poste, une mission freelance ou un projet d'IA à lancer ? Je réponds rapidement, en français ou en anglais.</p>
        <ul className="contact-list">
          <li><Mail size={18} /><a href={'mailto:' + identity.email} onClick={() => track('click_email', 'contact')}>{identity.email}</a></li>
          <li><Phone size={18} /><a href={identity.phoneHref} onClick={() => track('click_phone', 'contact')}>{identity.phone}</a></li>
          <li><MessageCircle size={18} /><a href={identity.whatsapp} target="_blank" rel="noopener" onClick={() => track('click_whatsapp', 'contact')}>WhatsApp</a></li>
          <li><Linkedin size={18} /><a href={identity.linkedin} target="_blank" rel="noopener" onClick={() => track('click_linkedin', 'contact')}>LinkedIn</a></li>
        </ul>
      </div>
      {configured
        ? <form className="card form" onSubmit={handleSubmit} aria-busy={status === 'sending'}>
          <div className="form-pair">
            <div><label htmlFor="c-name">Nom</label><input id="c-name" name="name" autoComplete="name" required maxLength={120} /></div>
            <div><label htmlFor="c-email">Email</label><input id="c-email" name="email" type="email" autoComplete="email" required maxLength={254} /></div>
          </div>
          <label htmlFor="c-subject">Sujet</label><input id="c-subject" name="subject" required maxLength={200} />
          <label htmlFor="c-message">Message</label><textarea id="c-message" name="message" required rows={5} maxLength={5000} />
          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Envoi…' : 'Envoyer'} <Send size={16} /></button>
          <p role="status" aria-live="polite" className={status === 'error' ? 'form-status error' : 'form-status'}>{status === 'success' ? 'Merci, votre message est bien parti.' : error}</p>
        </form>
        : <div className="card contact-card">
          <h3>Le plus simple : un email</h3>
          <p>Décrivez votre besoin en quelques lignes, je vous réponds rapidement.</p>
          <a className="btn btn-primary" href={'mailto:' + identity.email} onClick={() => track('click_email', 'contact_card')}>Écrire un email <ArrowUpRight size={17} /></a>
        </div>}
    </div>
  </section>;
}
