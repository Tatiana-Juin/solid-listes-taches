export class StockageLocal{
    sauvegarder(taches){
        localStorage.setItem("taches", JSON.stringify(taches));
         localStorage.setItem("taches", JSON.stringify(taches));
    }

    charger(){
        const donnees = localStorage.getItem("taches");
        if(donnees ===null){
            return [];
        }
        return JSON.parse(donnees);
    }
}