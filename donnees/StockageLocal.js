export class StockageLocal{
    sauvegarder(taches){
        localStorage.setItem("taches", JSON.stringify(taches));
        console.log("ces donnée" + taches + " on etait sauvegarder ")
    }

    charger(){
        const donnees = localStorage.getItem("taches");
        if(donnees ===null){
            return [];
        }
        return JSON.parse(donnees);
    }
}