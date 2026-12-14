import { compterTerminees } from "./comptage.js";
export class StatistiquesTaches{
    constructor(lecteur){
        this.lecteur = lecteur;
    }

    compterTotal(){
        // 1 - recuperer la tache 
        const taches = this.lecteur.charger()
        return taches.length
    }
    compterTerminees() {
        const taches = this.lecteur.charger();
        return compterTerminees(taches);
    }
}