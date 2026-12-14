export function compterTerminees(taches){
       const terminees = taches.filter((tache) => tache.terminee === true);
       return terminees.length
    
}