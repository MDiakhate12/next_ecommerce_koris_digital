import { Schema, model, models, Document } from 'mongoose';

export interface IVague {
  nom: string;       // "Vague 1"
  label: string;     // "Semaines 1 & 2"
  nombrePlaces: number;
  dateDebut: Date;
  dateFin: Date;
}

export interface IPromotion extends Document {
  nom: string;            // "Avril 2026"
  slug: string;           // "avril-2026"
  dateDebut: Date;
  dateFin: Date;
  prixOriginal: number;   // Prix barré (ex: 990)
  prixPromo: number;      // Prix promo (ex: 500)
  nombrePlaces: number;   // Total de places (ex: 10)
  bonusParrainage: number; // Remise parrain en € (ex: 50)
  actif: boolean;
  vagues: IVague[];
  createdAt: Date;
  updatedAt: Date;
}

const VagueSchema = new Schema<IVague>({
  nom:           { type: String, required: true },
  label:         { type: String, required: true },
  nombrePlaces:  { type: Number, required: true },
  dateDebut:     { type: Date, required: true },
  dateFin:       { type: Date, required: true },
}, { _id: false });

const PromotionSchema = new Schema<IPromotion>(
  {
    nom:             { type: String, required: true },
    slug:            { type: String, required: true, unique: true },
    dateDebut:       { type: Date, required: true },
    dateFin:         { type: Date, required: true },
    prixOriginal:    { type: Number, required: true },
    prixPromo:       { type: Number, required: true },
    nombrePlaces:    { type: Number, required: true },
    bonusParrainage: { type: Number, default: 50 },
    actif:           { type: Boolean, default: false },
    vagues:          { type: [VagueSchema], default: [] },
  },
  { timestamps: true }
);

export default models.Promotion || model<IPromotion>('Promotion', PromotionSchema);
