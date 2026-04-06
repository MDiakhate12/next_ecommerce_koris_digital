import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Promotion, { IVague } from '@/lib/models/Promotion';
import Inscription from '@/lib/models/Inscription';

export const revalidate = 0; // Toujours fresh

export async function GET() {
  try {
    await dbConnect();

    const promo = await Promotion.findOne({ actif: true }).lean();
    if (!promo) {
      return NextResponse.json({ success: false, error: 'Aucune promotion active.' }, { status: 404 });
    }

    // Nombre d'inscriptions acceptées ou en attente pour cette promotion
    const totalInscriptions = await Inscription.countDocuments({
      promotionId: promo._id,
      statut: { $in: ['en_attente', 'accepte'] },
    });

    const placesRestantes = Math.max(0, promo.nombrePlaces - totalInscriptions);

    // Calcul des places par vague — remplissage séquentiel :
    // les N premières inscriptions remplissent Vague 1, puis Vague 2, etc.
    let inscriptionsRestantes = totalInscriptions;
    const vaguesAvecStats = (promo.vagues ?? []).map((vague: IVague) => {
      const inscriptionsVague = Math.min(vague.nombrePlaces, Math.max(0, inscriptionsRestantes));
      inscriptionsRestantes -= inscriptionsVague;
      return {
        ...vague,
        inscriptions: inscriptionsVague,
        placesRestantes: Math.max(0, vague.nombrePlaces - inscriptionsVague),
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        ...promo,
        placesRestantes,
        totalInscriptions,
        vagues: vaguesAvecStats,
      },
    });
  } catch (err) {
    console.error('[GET /api/promotions/active]', err);
    return NextResponse.json({ success: false, error: 'Erreur serveur.' }, { status: 500 });
  }
}
