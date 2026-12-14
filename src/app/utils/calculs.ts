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
  return calculerTotal(gardees);
}

export function calculerMoyenneJournaliere(total: number, jourActuel: number): number {
  if (jourActuel === 0) {
    return 0;
  }
  return Math.round(total / jourActuel);
}

export function projeterFinDeMois(total: number, jourActuel: number, joursDuMois: number):number {
  if (jourActuel === 0) {
    return 0;
  }
  const moyenneJournaliere = total / jourActuel;
  return Math.round(moyenneJournaliere * joursDuMois);
}

export function estDansLeMois(date: string, mois: number, annee:number): boolean {
  const [anneeTexte, moisTexte] = date.split('-');
  const anneeDepense = parseInt(anneeTexte, 10);
  const moisDepense = parseInt(moisTexte, 10);
  return anneeDepense === annee && moisDepense === mois;
}

export function trierParDateDecroissante(depenses: Depense[]): Depense[] {
  return [...depenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function filtrerDepenses(
  depenses: Depense[],
  texte: string,
  categorie: Categorie | '',
): Depense[] {
  return depenses.filter((depense) => {
    const bonneCategorie = categorie === '' || depense.categorie === categorie;
    const bonTexte = depense.libelle.toLowerCase().includes(texte.toLowerCase());
    return bonneCategorie && bonTexte;
  });}