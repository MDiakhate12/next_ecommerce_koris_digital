import mongoose, { Schema, model, models, Document, Types } from 'mongoose';

export type StatutInscription = 'en_attente' | 'accepte' | 'refuse';
export type OptionBudget = '500€ en une fois' | '2× 250€ sans frais' | '3× 167€ sans frais';
export type Disponibilite = 'Cette semaine' | 'La semaine prochaine' | 'Dans 2 semaines';

export interface IInscription extends Document {
  prenom: string;
  nom: string;
  email: string;
  activite: string;
  produits: string;
  budget: OptionBudget;
  disponibilite: Disponibilite;
  message: string;
  // Promotion associée
  promotionId?: Types.ObjectId;
  // Parrainage
  emailParrain?: string;
  parrainId?: Types.ObjectId;
  // Suivi
  statut: StatutInscription;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const InscriptionSchema = new Schema<IInscription>(
  {
    prenom:        { type: String, required: true, trim: true },
    nom:           { type: String, required: true, trim: true },
    email:         { type: String, required: true, trim: true, lowercase: true },
    activite:      { type: String, required: true },
    budget:        { type: String, required: true },
    disponibilite: { type: String, required: true },
    promotionId:   { type: Schema.Types.ObjectId, ref: 'Promotion' },
    emailParrain:  { type: String, trim: true, lowercase: true },
    parrainId:     { type: Schema.Types.ObjectId, ref: 'Inscription' },
    statut:        { type: String, enum: ['en_attente', 'accepte', 'refuse'], default: 'en_attente' },
    notes:         { type: String },
  },
  { timestamps: true }
);

// Index pour éviter les doublons d'email
InscriptionSchema.index({ email: 1 }, { unique: true });

export default models.Inscription || model<IInscription>('Inscription', InscriptionSchema);
