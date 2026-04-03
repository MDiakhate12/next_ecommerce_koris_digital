import { Schema, model, models, Document, Types } from 'mongoose';

export type StatutProjet =
  | 'en_attente'     // Inscription acceptée, projet pas encore démarré
  | 'en_cours'       // Développement en cours (J1–J6)
  | 'en_revision'    // Phase de test / modifications (J6)
  | 'livre'          // Mis en ligne (J7)
  | 'termine';       // Formation faite, clés transmises

export interface IProjet extends Document {
  inscriptionId: Types.ObjectId;
  statut: StatutProjet;
  jourCourant: number;          // 1 à 7, suivi de la progression
  dateDebut?: Date;
  dateLivraisonPrevue?: Date;
  dateLivraisonReelle?: Date;
  urlBoutique?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProjetSchema = new Schema<IProjet>(
  {
    inscriptionId:        { type: Schema.Types.ObjectId, ref: 'Inscription', required: true, unique: true },
    statut:               { type: String, enum: ['en_attente', 'en_cours', 'en_revision', 'livre', 'termine'], default: 'en_attente' },
    jourCourant:          { type: Number, default: 0, min: 0, max: 7 },
    dateDebut:            { type: Date },
    dateLivraisonPrevue:  { type: Date },
    dateLivraisonReelle:  { type: Date },
    urlBoutique:          { type: String, trim: true },
    notes:                { type: String },
  },
  { timestamps: true }
);

export default models.Projet || model<IProjet>('Projet', ProjetSchema);
