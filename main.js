import { StockageLocal } from "./donnees/StockageLocal.js";

const stockage = new StockageLocal();
console.log(stockage.charger());   // [] la première fois
stockage.sauvegarder([{ titre: "Test", terminee: false }]);
console.log(stockage.charger());   // [{ titre: "Test", terminee: false }]