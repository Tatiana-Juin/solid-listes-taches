import { StockageLocal } from "./donnees/StockageLocal.js";
import { GestionnaireTaches } from "./logique/GestionnaireTaches.js";
localStorage.removeItem("taches");
const gestionnaire = new GestionnaireTaches(new StockageLocal())
gestionnaire.ajouter("Apprendre SOLID");
console.log(gestionnaire.taches);
