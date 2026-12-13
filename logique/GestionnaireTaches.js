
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
}