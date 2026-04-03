export interface VagueStats {
  nom: string;
  label: string;
  nombrePlaces: number;
  dateDebut: string;
  dateFin: string;
  inscriptions: number;
  placesRestantes: number;
}

export interface PromotionActive {
  _id: string;
  nom: string;
  slug: string;
  dateDebut: string;
  dateFin: string;
  prixOriginal: number;
  prixPromo: number;
  nombrePlaces: number;
  bonusParrainage: number;
  placesRestantes: number;
  totalInscriptions: number;
  vagues: VagueStats[];
}
