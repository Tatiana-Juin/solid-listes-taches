import { filtres } from "./filtres.js";
import { compterTerminees } from "./comptage.js";
export class GestionnaireTaches{
    constructor(stockage){
       this.stockage = stockage
       this.taches = this.stockage.charger();
    }

    // POUR AJOUTER UNE TACHES
    ajouter(titre){
        if(titre.trim() ==="" ){
            return false
        }
        const newTache  = {
            titre: titre,
            terminee :false
        }
        this.taches.push(newTache)
        this.stockage.sauvegarder(this.taches);
        return true;
    }

    // POUR ACOMPTER LE NOMBRE DE TACHES TERMINER
    compterTerminees(){
     
      return compterTerminees(this.taches)
    }

    // POUR LISTER TOUTE LES TACHES PAR RAPPORT AU FILTRE 
    lister(nomFiltre){
        const filtre = filtres[nomFiltre];  
        // Avant il faut faire des verification si le nom existe pa alors affiche false sinon retourne les taches
        if (filtre === undefined) {
             return [];
        }  
        return this.taches.filter(filtre)
    }

}