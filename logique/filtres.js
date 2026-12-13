export const filtres = {
  toutes: (tache) => true,
  terminees: (tache) => tache.terminee ===true,
  enCours: (tache) => tache.terminee===false,
  vides: (tache) => tache.titre === "",
};