import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { formaterMontant, calculerPourcentage, determinerNiveau, calculerTotal, totalParCategorie, calculerMoyenneJournaliere, projeterFinDeMois, estDansLeMois, trierParDateDecroissante, filtrerDepenses} from './app/utils/calculs';
import { DEPENSES_DEPART } from './app/data/donnees-depart';
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


//console.log(formaterMontant(12500)); // Affiche "1 234 567,89 XAF"
//console.log(calculerPourcentage(3500, 12000)); // Affiche 25
//console.log(calculerPourcentage(100, 0)); // Affiche 0
//console.log(determinerNiveau(100.5));
//console.log(calculerTotal(DEPENSES_DEPART));
//console.log( totalParCategorie(DEPENSES_DEPART, 'Études'));
//console.log( totalParCategorie(DEPENSES_DEPART, 'Autres'));
//console.log(calculerMoyenneJournaliere(20500, 8));
//console.log(projeterFinDeMois(20500, 8, 31));
//console.log(estDansLeMois('2026-12-05', 12, 2026));
//console.log(estDansLeMois('2026-11-30', 12, 2026));
//console.log(trierParDateDecroissante(DEPENSES_DEPART)[0].libelle);
//console.log(DEPENSES_DEPART[0].libelle);
console.log(filtrerDepenses(DEPENSES_DEPART, 'taxi', ''));
console.log(filtrerDepenses(DEPENSES_DEPART, '', 'Études'));