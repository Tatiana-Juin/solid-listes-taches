import { StockageLocal } from "./donnees/StockageLocal.js";
import { GestionnaireTaches } from "./logique/GestionnaireTaches.js";
localStorage.removeItem("taches");
const gestionnaire = new GestionnaireTaches(new StockageLocal())
gestionnaire.ajouter("Tâche 1");
gestionnaire.ajouter("Tâche 2");
console.log(gestionnaire.compterTerminees()); // 0
console.log(gestionnaire.taches);gestionnaire.taches[0].terminee = true;
console.log(gestionnaire.compterTerminees()); // 1
console.log(gestionnaire.lister("toutes"));     // 2 tâches
console.log(gestionnaire.lister("terminees"));  // 1 tâche
console.log(gestionnaire.lister("enCours"));    // 1 tâche
console.log(gestionnaire.lister("blabla"));
console.log(gestionnaire.lister("vides"));
// class StockageFaux {
//   sauvegarder(taches) {}          // ne fait rien
//   charger() { return []; }        // renvoie toujours une liste vide
// }

// const gestionnaireTest = new GestionnaireTaches(new StockageFaux());
// gestionnaireTest.ajouter("Test sans localStorage");
// console.log(gestionnaireTest.taches);
