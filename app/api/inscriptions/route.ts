import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Inscription from '@/lib/models/Inscription';
import Parrainage from '@/lib/models/Parrainage';
import Promotion from '@/lib/models/Promotion';
import { sendCongratulationsParrain } from '@/lib/mail';

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();

    const { prenom, nom, email, activite, budget, emailParrain } = body;

    // Validation basique
    if (!prenom || !nom || !email || !activite || !budget) {
      return NextResponse.json({ success: false, error: 'Champs obligatoires manquants.' }, { status: 400 });
    }

    // Vérifier doublon email
    const existing = await Inscription.findOne({ email });
    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Une candidature existe déjà avec cet email.' },
        { status: 409 }
      );
    }

    // Trouver la promotion active
    const promotion = await Promotion.findOne({ actif: true });
    if (!promotion) {
      return NextResponse.json(
        { success: false, error: "Aucune promotion active en ce moment." },
        { status: 400 }
      );
    }

    // Vérifier les places disponibles
    const inscriptionsCount = await Inscription.countDocuments({
      promotionId: promotion._id,
      statut: { $in: ['en_attente', 'accepte'] },
    });
    if (inscriptionsCount >= promotion.nombrePlaces) {
      return NextResponse.json(
        { success: false, error: 'Toutes les places sont prises pour cette promotion.' },
        { status: 409 }
      );
    }

    // Résoudre le parrain si un email a été fourni
    let parrainId;
    if (emailParrain) {
      const parrain = await Inscription.findOne({ email: emailParrain.toLowerCase() });
      if (parrain) parrainId = parrain._id;
    }

    // Créer l'inscription
    const inscription = await Inscription.create({
      prenom,
      nom,
      email,
      activite,
      budget,
      promotionId: promotion._id,
      ...(emailParrain && { emailParrain }),
      ...(parrainId && { parrainId }),
    });

    // Créer le lien de parrainage si parrain trouvé + email félicitation
    if (parrainId) {
      await Parrainage.create({ parrainId, filleulId: inscription._id });

      // Email non-bloquant au parrain
      Inscription.findById(parrainId).lean().then(async (parrainDoc) => {
        if (!parrainDoc) return;
        const tousParrainages = await Parrainage.find({ parrainId })
          .populate('filleulId')
          .lean();
        const filleuls = tousParrainages.map((p) => {
          const f = p.filleulId as { prenom: string; nom: string };
          return {
            prenomAbr: `${f.prenom} ${f.nom.charAt(0).toUpperCase()}.`,
            date: new Date((p as { createdAt: Date }).createdAt).toLocaleDateString('fr-FR', {
              day: 'numeric', month: 'long', year: 'numeric',
            }),
          };
        });
        await sendCongratulationsParrain({
          parrainPrenom: parrainDoc.prenom,
          parrainNom:    parrainDoc.nom,
          parrainEmail:  parrainDoc.email,
          filleuls,
          remiseTotal:   tousParrainages.length * promotion.bonusParrainage,
        });
      }).catch((err) => console.warn('[mail parrain]', err));
    }

    return NextResponse.json({ success: true, id: inscription._id }, { status: 201 });
  } catch (err: unknown) {
    console.error('[POST /api/inscriptions]', err);
    return NextResponse.json({ success: false, error: 'Erreur serveur.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const inscriptions = await Inscription.find()
      .populate('promotionId', 'nom slug')
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, data: inscriptions });
  } catch (err: unknown) {
    console.error('[GET /api/inscriptions]', err);
    return NextResponse.json({ success: false, error: 'Erreur serveur.' }, { status: 500 });
  }
}
