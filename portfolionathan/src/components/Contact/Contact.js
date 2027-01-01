import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { toast, Toaster } from 'react-hot-toast';
import { LINKS } from '../../data/content';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', terms: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [id]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.terms) {
      toast.error("Merci d'accepter l'utilisation de vos coordonnées pour vous répondre.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Adresse e-mail invalide.');
      return;
    }
    setIsSubmitting(true);
    try {
      const sanitizeInput = (input) => {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
      };
      const result = await emailjs.send(
        'service_jsic5tt',
        'template_zolbltq',
        {
          from_name: sanitizeInput(formData.name),
          from_email: sanitizeInput(formData.email),
          message: sanitizeInput(formData.message),
        },
        'iSvNEhvqXQOSUEgxW'
      );
      if (result.text === 'OK') {
        toast.success('Message envoyé, merci. Je vous réponds vite.');
        setFormData({ name: '', email: '', message: '', terms: false });
      }
    } catch (error) {
      toast.error("L'envoi a échoué. Écrivez-moi directement par e-mail.");
      console.error('EmailJS Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="wrap">
        <p className="eyebrow">Contact</p>
        <h2 className="section-title">Et si on construisait la suite ensemble ?</h2>
        <div className="contact-grid">
          <div>
            <p className="section-intro" style={{ marginTop: 0 }}>
              Une alternance Data ou IA dès janvier 2027 ? 12 ou 24 mois en Île-de-France.
              Parlons du poste, de vos données et de ce que je peux y construire.
            </p>
            <div className="direct">
              <a href={'mailto:' + LINKS.email}>E-mail <span>{LINKS.email}</span></a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>sainth-nathan-ahoussi</span></a>
              <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <span>sainth-nathan-ahoussi</span></a>
              <a href={LINKS.cv} download>CV PDF <span>Télécharger</span></a>
            </div>
          </div>
          <form className="form" onSubmit={handleSubmit}>
            <Toaster position="top-right" />
            <label htmlFor="name">
              Nom
              <input type="text" id="name" value={formData.name} onChange={handleChange}
                placeholder="Votre nom" maxLength={80} autoComplete="name" required />
            </label>
            <label htmlFor="email">
              Email
              <input type="email" id="email" value={formData.email} onChange={handleChange}
                placeholder="vous@entreprise.fr" autoComplete="email" required />
            </label>
            <label htmlFor="message">
              Message
              <textarea id="message" value={formData.message} onChange={handleChange}
                placeholder="Bonjour, nous cherchons un alternant…" maxLength={2000} required />
            </label>
            <label className="consent" htmlFor="terms">
              <input type="checkbox" id="terms" checked={formData.terms} onChange={handleChange} />
              <span>J'accepte que mes coordonnées servent uniquement à répondre à ce message.</span>
            </label>
            <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Envoi en cours…' : 'Me contacter par email >'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
