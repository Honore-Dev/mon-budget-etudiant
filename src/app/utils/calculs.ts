import { Depense, Niveau, Categorie } from '../models/budget.models';
import { SEUIL_ATTENTION, SEUIL_DEPASSEMENT } from './constantes';

// Fonction classique
export function formaterMontant(montant: number): string {
    return montant.toLocaleString('fr-FR', { style: 'currency', currency: 'XAF' });
}

// Fonction flechee
export const calculerPourcentage = (depense: number, limite: number): number => {
    if (limite === 0) {
        return 0;
    }
    return Math.round((depense / limite) * 100);
};

export function determinerNiveau(pourcentage: number): Niveau {
  if (pourcentage > SEUIL_DEPASSEMENT) {
    return 'depasse';
  }else if (pourcentage >= SEUIL_ATTENTION) {
    return 'attention';
  }else {
    return 'ok';
  }
}

export function calculerTotal(depenses: Depense[]): number{
  return depenses.reduce((total, depense) => total + depense.montant, 0);
}

export function totalParCategorie(depenses: Depense[], categorie: Categorie): number {
  const gardees = depenses.filter((depense) => depense.categorie === categorie);
  return gardees.reduce((total, depense) => total + depense.montant, 0);
}