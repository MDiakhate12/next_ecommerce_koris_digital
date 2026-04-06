import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true', // TLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ─── Types ────────────────────────────────────────────────────────────────────

interface InscriptionData {
  prenom: string;
  nom: string;
  email: string;
  activite: string;
  budget: string;
  emailParrain?: string;
}

interface FilleulInfo {
  prenomAbr: string; // "Marie D."
  date: string;      // "3 avril 2026"
}

interface ParrainData {
  parrainPrenom: string;
  parrainNom: string;
  parrainEmail: string;
  filleuls: FilleulInfo[];
  remiseTotal: number;
}

// ─── Admin ────────────────────────────────────────────────────────────────────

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
            <td style="padding: 12px 16px; color: #888; font-size: 13px;">Budget</td>
            <td style="padding: 12px 16px; font-size: 14px; font-weight: 600; color: #4ade80;">${data.budget}</td>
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

// ─── Candidat ─────────────────────────────────────────────────────────────────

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
          <p style="margin: 4px 0; font-size: 14px; color: #ccc;">💼 <strong style="color: #fff;">Activité :</strong> ${data.activite}</p>
          <p style="margin: 4px 0; font-size: 14px; color: #ccc;">💳 <strong style="color: #fff;">Budget :</strong> ${data.budget}</p>
        </div>

        <p style="font-size: 14px; color: #888; line-height: 1.6;">
          À très vite,<br />
          <strong style="color: #a78bfa;">Koris Digital</strong><br />
          <a href="mailto:contact@korisdigital.com" style="color: #7c6af7; text-decoration: none;">contact@korisdigital.com</a>
        </p>
      </div>
    `,
  });
}

// ─── Parrain ──────────────────────────────────────────────────────────────────

export async function sendCongratulationsParrain(data: ParrainData) {
  const { parrainPrenom, parrainEmail, filleuls, remiseTotal } = data;
  const dernierFilleul = filleuls[filleuls.length - 1];
  const count = filleuls.length;

  const filleulsRows = filleuls
    .map(
      (f) => `
      <tr style="border-bottom: 1px solid rgba(255,255,255,.06);">
        <td style="padding: 10px 16px; font-size: 14px; color: #e2e2e2;">${f.prenomAbr}</td>
        <td style="padding: 10px 16px; font-size: 13px; color: #888;">${f.date}</td>
      </tr>`
    )
    .join('');

  await transporter.sendMail({
    from: `"Koris Digital" <${process.env.SMTP_USER}>`,
    to: parrainEmail,
    subject: `🎉 Nouveau filleul — votre remise Koris Digital`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #080808; padding: 40px 32px; border-radius: 12px; color: #f5f5f5;">
        <h2 style="color: #a78bfa; margin-bottom: 4px;">Félicitations ${parrainPrenom} ! 🎉</h2>
        <p style="color: #888; margin-bottom: 28px; font-size: 14px;">Koris Digital — Programme de parrainage</p>

        <p style="font-size: 16px; line-height: 1.7; margin-bottom: 24px;">
          <strong style="color: #fff;">${dernierFilleul.prenomAbr}</strong> vient de postuler grâce à vous.
          Votre parrainage est en route !
        </p>

        <div style="background: #161616; border: 1px solid rgba(255,255,255,.07); border-radius: 10px; overflow: hidden; margin-bottom: 28px;">
          <p style="margin: 0; padding: 14px 16px; font-size: 12px; color: #666; text-transform: uppercase; letter-spacing: .08em; border-bottom: 1px solid rgba(255,255,255,.06);">
            Vos filleuls
          </p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="background: rgba(124,106,247,.12);">
              <th style="padding: 10px 16px; text-align: left; font-size: 12px; color: #a78bfa; text-transform: uppercase; letter-spacing: .06em;">Filleul</th>
              <th style="padding: 10px 16px; text-align: left; font-size: 12px; color: #a78bfa; text-transform: uppercase; letter-spacing: .06em;">Date</th>
            </tr>
            ${filleulsRows}
          </table>
        </div>

        <div style="background: rgba(74,222,128,.07); border: 1px solid rgba(74,222,128,.2); border-radius: 10px; padding: 20px 24px; margin-bottom: 28px; text-align: center;">
          <p style="margin: 0 0 4px; font-size: 13px; color: #888;">Réduction cumulée</p>
          <p style="margin: 0; font-size: 32px; font-weight: 800; color: #4ade80;">${count} × 50€ = ${remiseTotal}€</p>
          <p style="margin: 8px 0 0; font-size: 13px; color: #666;">
            ${count} filleul${count > 1 ? 's' : ''} parrainé${count > 1 ? 's' : ''}
          </p>
        </div>

        <p style="font-size: 13px; color: #666; line-height: 1.7; margin-bottom: 28px;">
          La remise sera déduite de votre facture — ou remboursée si vous avez déjà réglé — dès que votre filleul est officiellement accepté.
        </p>

        <p style="font-size: 14px; color: #888; line-height: 1.6;">
          Merci pour votre confiance,<br />
          <strong style="color: #a78bfa;">Koris Digital</strong><br />
          <a href="mailto:contact@korisdigital.com" style="color: #7c6af7; text-decoration: none;">contact@korisdigital.com</a>
        </p>
      </div>
    `,
  });
}
