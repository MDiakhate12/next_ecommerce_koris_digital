import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Inscription from '@/lib/models/Inscription';

export const revalidate = 0;

export async function GET() {
  try {
    await dbConnect();

    // Récupère les inscriptions récentes (en_attente ou acceptées)
    const inscriptions = await Inscription.find(
      { statut: { $in: ['en_attente', 'accepte'] } },
      { prenom: 1, nom: 1 }
    )
      .sort({ createdAt: -1 })
      .limit(20)
      .lean();

    const messages = inscriptions.map(({ prenom, nom }) => {
      const initial = nom ? `${nom.charAt(0).toUpperCase()}.` : '';
      return `${prenom} ${initial} vient de postuler`;
    });

    return NextResponse.json({ success: true, data: messages });
  } catch (err) {
    console.error('[GET /api/inscriptions/toasts]', err);
    return NextResponse.json({ success: false, data: [] }, { status: 500 });
  }
}
