'use client';
import { useState, useEffect, useRef, FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import Tag from '@/components/ui/Tag';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (submitted && successRef.current) {
      successRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [submitted]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setErrorMsg(null);

    const data = {
      prenom:       (form.elements.namedItem('prenom') as HTMLInputElement).value,
      nom:          (form.elements.namedItem('nom') as HTMLInputElement).value,
      email:        (form.elements.namedItem('email') as HTMLInputElement).value,
      activite:     (form.elements.namedItem('activite') as HTMLSelectElement).value,
      budget:       (form.elements.namedItem('budget') as HTMLSelectElement).value,
      dispo:        (form.elements.namedItem('dispo') as HTMLSelectElement).value,
      emailParrain: (form.elements.namedItem('emailParrain') as HTMLInputElement).value || undefined,
    };

    try {
      // 1. Sauvegarde en base MongoDB
      const res = await fetch('/api/inscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrorMsg(json.error ?? 'Une erreur est survenue.');
        return;
      }

      // 2. Envoi emails via EmailJS (non bloquant sur l'UX)
      const serviceId       = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
      const templateId      = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
      const templateIdAdmin = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ADMIN_ID!;
      const publicKey       = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

      if (serviceId && publicKey && formRef.current) {
        // Email au candidat
        if (templateId) {
          emailjs.sendForm(serviceId, templateId, formRef.current, { publicKey })
            .catch((err) => console.warn('[EmailJS client]', err));
        }
        // Notification admin
        if (templateIdAdmin) {
          emailjs.sendForm(serviceId, templateIdAdmin, formRef.current, { publicKey })
            .catch((err) => console.warn('[EmailJS admin]', err));
        }
      }

      window.dispatchEvent(new Event('inscription:success'));
      setSubmitted(true);
    } catch {
      setErrorMsg('Une erreur est survenue. Merci de réessayer ou de me contacter sur WhatsApp.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section form-section" id="formulaire">
      <div className="container">
        <Tag>Candidature</Tag>
        <h2 className="form-section__title">Postulez maintenant.</h2>
        <p className="form-section__sub">
          Remplissez ce formulaire. Je reviens vers vous sous 24h pour valider votre profil et démarrer.
        </p>
        <div className="form-card">
          {submitted ? (
            <div ref={successRef} style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎉</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>Candidature reçue !</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.95rem', maxWidth: '340px', margin: '0 auto', lineHeight: '1.65' }}>
                Je reviens vers vous sous 24h pour valider votre profil et planifier le démarrage.
              </p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit}>
              <div className="form__row">
                <div className="form__group">
                  <label className="form__label" htmlFor="prenom">Prénom</label>
                  <input type="text" id="prenom" name="prenom" className="form__input" placeholder="Marie" required />
                </div>
                <div className="form__group">
                  <label className="form__label" htmlFor="nom">Nom</label>
                  <input type="text" id="nom" name="nom" className="form__input" placeholder="Dupont" required />
                </div>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="email">Email professionnel</label>
                <input type="email" id="email" name="email" className="form__input" placeholder="marie@votreboutique.fr" required />
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="activite">Votre activité</label>
                <select id="activite" name="activite" className="form__select" required defaultValue="">
                  <option value="" disabled>Sélectionnez votre profil</option>
                  <option>Freelance / Prestataire de service</option>
                  <option>Artisan / Créateur</option>
                  <option>Petite marque / Boutique physique</option>
                  <option>E-commerçant en démarrage</option>
                  <option>Autre</option>
                </select>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="budget">Budget</label>
                <select id="budget" name="budget" className="form__select" required defaultValue="">
                  <option value="" disabled>Votre option de paiement</option>
                  <option>500€ en une fois</option>
                  <option>2× 250€ sans frais</option>
                  <option>3× 167€ sans frais</option>
                </select>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="dispo">Disponibilité</label>
                <select id="dispo" name="dispo" className="form__select" required defaultValue="">
                  <option value="" disabled>Quand pouvez-vous démarrer ?</option>
                  <option>Cette semaine</option>
                  <option>La semaine prochaine</option>
                  <option>Dans 2 semaines</option>
                </select>
              </div>
              <div className="form__group">
                <label className="form__label" htmlFor="emailParrain">
                  Vous avez été parrainé(e) ?{' '}
                  <span style={{ color: 'var(--muted)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>— optionnel</span>
                </label>
                <input
                  type="email"
                  id="emailParrain"
                  name="emailParrain"
                  className="form__input"
                  placeholder="Email de la personne qui vous a recommandé"
                />
              </div>

              <button type="submit" className="form__submit" disabled={loading}>
                {loading ? 'Envoi en cours…' : 'Envoyer ma candidature →'}
              </button>
              {errorMsg && (
                <p style={{ display: 'block', marginTop: '14px', fontSize: '.85rem', color: 'var(--red)', textAlign: 'center' }}>
                  {errorMsg}
                </p>
              )}
              <p className="form__note">✔ Réponse sous 24h · ✔ Aucun engagement avant validation · ✔ 0 spam</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
