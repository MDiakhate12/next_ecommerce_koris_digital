'use client';
import { useState, FormEvent } from 'react';
import Tag from '@/components/ui/Tag';
import { FORM_ENDPOINT } from '@/lib/constants';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);
    setError(false);

    const data = {
      prenom:   (form.elements.namedItem('prenom') as HTMLInputElement).value,
      nom:      (form.elements.namedItem('nom') as HTMLInputElement).value,
      email:    (form.elements.namedItem('email') as HTMLInputElement).value,
      activite: (form.elements.namedItem('activite') as HTMLSelectElement).value,
      produits: (form.elements.namedItem('produits') as HTMLInputElement).value,
      budget:   (form.elements.namedItem('budget') as HTMLSelectElement).value,
      dispo:    (form.elements.namedItem('dispo') as HTMLSelectElement).value,
      message:  (form.elements.namedItem('message') as HTMLTextAreaElement).value,
      _subject: 'Nouvelle candidature — Koris Digital',
      _captcha: 'false',
    };

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('server');
      setSubmitted(true);
    } catch {
      setError(true);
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
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>🎉</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '10px' }}>Candidature reçue !</h3>
              <p style={{ color: 'var(--muted)', fontSize: '.95rem', maxWidth: '340px', margin: '0 auto', lineHeight: '1.65' }}>
                Je reviens vers vous sous 24h pour valider votre profil et planifier le démarrage.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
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
                <label className="form__label" htmlFor="produits">Que vendez-vous ?</label>
                <input type="text" id="produits" name="produits" className="form__input" placeholder="Ex : bijoux faits main, formations en ligne, vêtements…" required />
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
                <label className="form__label" htmlFor="message">Dites-moi en 2 lignes pourquoi vous avez besoin d&apos;une boutique en ligne</label>
                <textarea id="message" name="message" className="form__textarea" placeholder="Mon objectif est de…" required></textarea>
              </div>
              <button type="submit" className="form__submit" disabled={loading}>
                {loading ? 'Envoi en cours…' : 'Envoyer ma candidature →'}
              </button>
              {error && (
                <p style={{ display: 'block', marginTop: '14px', fontSize: '.85rem', color: 'var(--red)', textAlign: 'center' }}>
                  Une erreur est survenue. Merci de réessayer ou de me contacter directement sur WhatsApp.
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
