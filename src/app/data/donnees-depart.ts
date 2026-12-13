import { Budget, Depense } from '../models/budget.models';

function dataDuMois(jour: number): string {
    const aujourdhui = new Date();
    const annee = aujourdhui.getFullYear();
    const mois = String(aujourdhui.getMonth() + 1).padStart(2, '0');
    return `${annee}-${mois}-${String(jour).padStart(2, '0')}`;
}

export const BUDGET_DEPART: Budget = {
    revenuMenssuel: 60000,
    limites: {
        Transport: 12000,
        Nourriture: 20000,
        Communication: 5000,
        Etudes: 10000,
        Loisirs: 8000,
        Autres: 5000
    },
};

export const DEPENSES_DEPART: Depense[] = [
    { id: 1, libelle: 'Taxi du matin', categorie: 'Transport', montant: 1500, date: dataDuMois(2) },
    { id: 2, libelle: 'Riz et poisson', categorie: 'Nourriture', montant: 1800, date: dataDuMois(2) },
    { id: 3, libelle: 'Forfait internet', categorie: 'Communication', montant: 3000, date: dataDuMois(3) },
    { id: 4, libelle: 'photocopies cours', categorie: 'Etudes', montant: 2500, date: dataDuMois(4) },
    { id: 5, libelle: 'Sortie cinema', categorie: 'Loisirs', montant: 4000, date: dataDuMois(5) },
    { id: 6, libelle: 'Dejeuner', categorie: 'Nourriture', montant: 2200, date: dataDuMois(6) },
    { id: 7, libelle: 'Moto-taxi', categorie: 'Transport', montant: 2000, date: dataDuMois(7) },
    { id: 8, libelle: 'Cahier et stylos', categorie: 'Etudes', montant: 3500, date: dataDuMois(8) },
]