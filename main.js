import { StockageLocal } from "./donnees/StockageLocal.js";
import { GestionnaireTaches } from "./logique/GestionnaireTaches.js";
import { StatistiquesTaches } from "./logique/StatistiquesTaches.js";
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

// ─────────────────────────────────────────
// TEST 4 : statistiques avec un lecteur seul (I)
// ─────────────────────────────────────────
console.log("Test 4 - StatistiquesTaches avec un lecteur seul");
const lecteurSeul = {
  charger() {
    return [
      { titre: "A", terminee: true },
      { titre: "B", terminee: false },
    ];
  },
};

const stats = new StatistiquesTaches(lecteurSeul);
console.log(stats.compterTotal());              // attendu : 2
console.log(stats.compterTerminees());   
// ─────────────────────────────────────────
// TEST 5 : statistiques avec le vrai stockage
// ─────────────────────────────────────────
console.log("Test 5 - StatistiquesTaches avec StockageLocal");
const statsReelles = new StatistiquesTaches(new StockageLocal());
console.log(statsReelles.compterTotal());       // attendu : 2
console.log(statsReelles.compterTerminees());   // attendu : 1

// ─────────────────────────────────────────
// TEST 6 : faux stockage (D)
// ─────────────────────────────────────────
console.log("Test 6 - gestionnaire avec un faux stockage");
class StockageFaux {
  sauvegarder(taches) {}
  charger() { return []; }
}

const gestionnaireTest = new GestionnaireTaches(new StockageFaux());
gestionnaireTest.ajouter("Test sans localStorage");
console.log(gestionnaireTest.taches); 