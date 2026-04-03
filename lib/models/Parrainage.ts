import { Schema, model, models, Document, Types } from 'mongoose';

export type StatutParrainage = 'en_attente' | 'valide' | 'refuse';

export interface IParrainage extends Document {
  parrainId: Types.ObjectId;   // Inscription qui a parrainé
  filleulId: Types.ObjectId;   // Inscription parrainée
  statut: StatutParrainage;
  remise: number;              // Montant en € (défaut : 50)
  remiseAppliquee: boolean;    // True quand le bon a été émis / remboursé
  createdAt: Date;
  updatedAt: Date;
}

const ParrainageSchema = new Schema<IParrainage>(
  {
    parrainId:       { type: Schema.Types.ObjectId, ref: 'Inscription', required: true },
    filleulId:       { type: Schema.Types.ObjectId, ref: 'Inscription', required: true },
    statut:          { type: String, enum: ['en_attente', 'valide', 'refuse'], default: 'en_attente' },
    remise:          { type: Number, default: 50 },
    remiseAppliquee: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default models.Parrainage || model<IParrainage>('Parrainage', ParrainageSchema);
