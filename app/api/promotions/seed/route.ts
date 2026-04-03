import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Promotion from '@/lib/models/Promotion';

// Route à appeler UNE SEULE FOIS pour créer la promotion Avril 2026.
// Appel : GET /api/promotions/seed
export async function GET() {
  try {
    await dbConnect();

    const existing = await Promotion.findOne({ slug: 'avril-2026' });
    if (existing) {
      return NextResponse.json({ success: false, message: 'La promotion avril-2026 existe déjà.', data: existing });
    }

    const promo = await Promotion.create({
      nom: 'Avril 2026',
      slug: 'avril-2026',
      dateDebut: new Date('2026-04-01T00:00:00.000Z'),
      dateFin: new Date('2026-04-30T23:59:59.000Z'),
      prixOriginal: 990,
      prixPromo: 500,
      nombrePlaces: 10,
      bonusParrainage: 50,
      actif: true,
      vagues: [
        {
          nom: 'Vague 1',
          label: 'Semaines 1 & 2',
          nombrePlaces: 5,
          dateDebut: new Date('2026-04-01T00:00:00.000Z'),
          dateFin: new Date('2026-04-14T23:59:59.000Z'),
        },
        {
          nom: 'Vague 2',
          label: 'Semaines 3 & 4',
          nombrePlaces: 5,
          dateDebut: new Date('2026-04-15T00:00:00.000Z'),
          dateFin: new Date('2026-04-30T23:59:59.000Z'),
        },
      ],
    });

    return NextResponse.json({ success: true, message: 'Promotion créée.', data: promo }, { status: 201 });
  } catch (err) {
    console.error('[GET /api/promotions/seed]', err);
    return NextResponse.json({ success: false, error: 'Erreur serveur.' }, { status: 500 });
  }
}
