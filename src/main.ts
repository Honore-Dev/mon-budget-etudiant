import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { formaterMontant, calculerPourcentage, determinerNiveau, calculerTotal, totalParCategorie } from './app/utils/calculs';
import { DEPENSES_DEPART } from './app/data/donnees-depart';
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


//console.log(formaterMontant(12500)); // Affiche "1 234 567,89 XAF"
//console.log(calculerPourcentage(3500, 12000)); // Affiche 25
//console.log(calculerPourcentage(100, 0)); // Affiche 0
//console.log(determinerNiveau(100.5));
//console.log(calculerTotal(DEPENSES_DEPART));
console.log( totalParCategorie(DEPENSES_DEPART, 'Etudes'));
console.log( totalParCategorie(DEPENSES_DEPART, 'Autres'));