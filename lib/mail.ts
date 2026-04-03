import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS, // Mot de passe d'application Gmail (pas le mot de passe du compte)
  },
});

interface InscriptionData {
  prenom: string;
  nom: string;
  email: string;
  activite: string;
  produits: string;
  budget: string;
  disponibilite: string;
  message: string;
  emailParrain?: string;
}

export async function sendNotificationAdmin(data: InscriptionData) {
  await transporter.sendMail({
    from: `"Koris Digital" <${process.env.SMTP_USER}>`,
    to: process.env.SMTP_USER,
    subject: `🚀 Nouvelle candidature — ${data.prenom} ${data.nom}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9f9f9; padding: 32px; border-radius: 12px;">
        <h2 style="color: #7c6af7; margin-bottom: 8px;">Nouvelle candidature reçue</h2>
        <p style="color: #666; margin-bottom: 24px; font-size: 14px;">Koris Digital — Offre boutique 7 jours</p>

        <table style="width: 100%; border-collapse: collapse; background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,.08);">
          <tr style="background: #7c6af7; color: #fff;">
            <th style="padding: 12px 16px; text-align: left; font-size: 13px;">Champ</th>
            <th style="padding: 12px 16px; text-align: left; font-size: 13px;">Valeur</th>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px; white-space: nowrap;">Prénom / Nom</td>
            <td style="padding: 12px 16px; font-size: 14px; font-weight: 600;">${data.prenom} ${data.nom}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Email</td>
            <td style="padding: 12px 16px; font-size: 14px;"><a href="mailto:${data.email}" style="color: #7c6af7;">${data.email}</a></td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Activité</td>
            <td style="padding: 12px 16px; font-size: 14px;">${data.activite}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Produits</td>
            <td style="padding: 12px 16px; font-size: 14px;">${data.produits}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Budget</td>
            <td style="padding: 12px 16px; font-size: 14px; font-weight: 600; color: #4ade80;">${data.budget}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0; background: #fafafa;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Disponibilité</td>
            <td style="padding: 12px 16px; font-size: 14px;">${data.disponibilite}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f0f0f0;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px; vertical-align: top;">Message</td>
            <td style="padding: 12px 16px; font-size: 14px; line-height: 1.6;">${data.message}</td>
          </tr>
          ${data.emailParrain ? `
          <tr style="background: #fffbea;">
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Parrain</td>
            <td style="padding: 12px 16px; font-size: 14px; color: #f4c94e; font-weight: 600;">${data.emailParrain}</td>
          </tr>` : ''}
        </table>

        <div style="margin-top: 24px; padding: 16px; background: #7c6af720; border-radius: 8px; border-left: 3px solid #7c6af7;">
          <p style="margin: 0; font-size: 13px; color: #555;">
            Répondez sous 24h pour valider ou refuser cette candidature.
          </p>
        </div>
      </div>
    `,
  });
}

export async function sendConfirmationCandidat(data: InscriptionData) {
  await transporter.sendMail({
    from: `"Koris Digital" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: `✅ Votre candidature est bien reçue — Koris Digital`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #080808; padding: 40px 32px; border-radius: 12px; color: #f5f5f5;">
        <h2 style="color: #a78bfa; margin-bottom: 4px;">Bonjour ${data.prenom},</h2>
        <p style="color: #888; margin-bottom: 28px; font-size: 14px;">Koris Digital</p>

        <p style="font-size: 16px; line-height: 1.7; margin-bottom: 20px;">
          Votre candidature pour la <strong style="color: #fff;">boutique en ligne en 7 jours</strong> a bien été reçue. 🎉
        </p>

        <p style="font-size: 15px; line-height: 1.7; color: #ccc; margin-bottom: 28px;">
          Je reviens vers vous <strong style="color: #fff;">sous 24h</strong> pour valider votre profil et planifier le démarrage de votre projet.
        </p>

        <div style="background: #161616; border: 1px solid rgba(255,255,255,.07); border-radius: 10px; padding: 20px 24px; margin-bottom: 28px;">
          <p style="margin: 0 0 8px; font-size: 13px; color: #666; text-transform: uppercase; letter-spacing: .08em;">Récapitulatif</p>
          <p style="margin: 4px 0; font-size: 14px; color: #ccc;">📦 <strong style="color: #fff;">Produits :</strong> ${data.produits}</p>
          <p style="margin: 4px 0; font-size: 14px; color: #ccc;">💳 <strong style="color: #fff;">Budget :</strong> ${data.budget}</p>
          <p style="margin: 4px 0; font-size: 14px; color: #ccc;">📅 <strong style="color: #fff;">Disponibilité :</strong> ${data.disponibilite}</p>
        </div>

        <p style="font-size: 14px; color: #888; line-height: 1.6;">
          À très vite,<br />
          <strong style="color: #a78bfa;">Koris Digital</strong><br />
          <a href="mailto:contact@korisdigital.fr" style="color: #7c6af7; text-decoration: none;">contact@korisdigital.fr</a>
        </p>
      </div>
    `,
  });
}
