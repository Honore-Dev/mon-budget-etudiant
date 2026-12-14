export type Categorie =
    'Transport' | 'Nourriture' | 'Communication' | 'Études' | 'Loisirs' | 'Autres';

export type Niveau = 'ok' | 'attention' | 'depasse';

export interface Depense {
    id: number;
    libelle: string;
    montant: number;
    categorie: Categorie;
    date: string; // aaaa-mm-jj
    note?: string;
}

export interface Budget {
    revenuMenssuel: number;
    limites: Record<Categorie, number>;
}

export interface LigneCategorie {
    categorie: Categorie;
    depenses: Depense;
    limite: number;
    pourcentage: number;
    niveau: Niveau;
}