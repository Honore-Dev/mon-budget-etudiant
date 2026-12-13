export type Categorie =
    'Transport' | 'Nouriture' | 'Communication' | 'Etude' | 'Loisirs' | 'Autre';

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
    revenuMensuel: number;
    limites: Record<Categorie, number>;
}

export interface LigneCategorie {
    categorie: Categorie;
    depenses: Depense;
    limite: number;
    pourcentage: number;
    niveau: Niveau;
}