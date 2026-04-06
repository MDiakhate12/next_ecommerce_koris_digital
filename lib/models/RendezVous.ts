import { Schema, model, models, Document, Types } from 'mongoose';

export type StatutRendezVous = 'planifie' | 'confirme' | 'annule' | 'effectue';
export type TypeRendezVous =
  | 'appel_decouverte'   // Premier contact après candidature
  | 'kick_off'           // Lancement J1
  | 'point_avancement'   // Suivi en cours de projet
  | 'livraison'          // Remise des clés J7
  | 'autre';

export interface IRendezVous extends Document {
  inscriptionId: Types.ObjectId;
  projetId?: Types.ObjectId;
  type: TypeRendezVous;
  statut: StatutRendezVous;
  dateHeure: Date;
  dureeMinutes: number;
  lienVisio?: string;        // URL Calendly / Google Meet / etc.
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const RendezVousSchema = new Schema<IRendezVous>(
  {
    inscriptionId: { type: Schema.Types.ObjectId, ref: 'Inscription', required: true },
    projetId:      { type: Schema.Types.ObjectId, ref: 'Projet' },
    type:          { type: String, enum: ['appel_decouverte', 'kick_off', 'point_avancement', 'livraison', 'autre'], required: true },
    statut:        { type: String, enum: ['planifie', 'confirme', 'annule', 'effectue'], default: 'planifie' },
    dateHeure:     { type: Date, required: true },
    dureeMinutes:  { type: Number, default: 30 },
    lienVisio:     { type: String, trim: true },
    notes:         { type: String },
  },
  { timestamps: true }
);

export default models.RendezVous || model<IRendezVous>('RendezVous', RendezVousSchema);
