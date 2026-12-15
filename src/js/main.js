    
import { enregistrerAge,enregistrerNom,lireNom, enregistrerSexe, ajouterJoueur,savePlayer,changerJoueur,lireCheckpoint,lireEtatSauvegarde,resetGame,lireIdentifiant} from "./modules/session.js"

import{ creerEtatInitial,demarrer,revenirEnArriere} from "./modules/jeu.js"





const form=document.querySelector("#formulaire");

ajouterJoueur();
document.querySelector("#retour").addEventListener("click", revenirEnArriere);
document.querySelector("#effacerProgression").addEventListener("click",resetGame);
changerJoueur(lancePartie);



 form.addEventListener ("submit",(evenement) =>
{
    
    evenement.preventDefault();
    console.log("formulaire envoyé");
    enregistrerAge();
    enregistrerNom();
    enregistrerSexe();
    savePlayer();
    lancePartie(lireIdentifiant());
    
});



/**
 * Lance la partie pour le joueur donné et démarre une nouvelle session s'il n'y a pas
 * de checkpoint, ou affiche l'option pour reprendre la sauvegarde ou recommencer.
 * @param {string} nom  Le nom unique du joueur.
 * @returns {void}
 */
function lancePartie(nom)
{
    form.style.display = "none";
    sessionStorage.removeItem("session:runState");
    const sauvegarde = lireCheckpoint(nom);

    
    if (sauvegarde === null)
    {
        demarrer(creerEtatInitial());
        return;
    }

    
    const option = document.querySelector("#optionSauvegarde");
    option.style.display = "block";

    document.querySelector("#reprendre").onclick = () =>
    {
        option.style.display = "none";
        demarrer(sauvegarde);
    };
    document.querySelector("#nouvelle_partie").onclick = () =>
    {
        option.style.display = "none";
    demarrer(creerEtatInitial());
    };
   
}
    const nomCourant = lireNom();
    const etatCourant = lireEtatSauvegarde();

    if (nomCourant !== null && etatCourant !== null)
    {
        form.style.display = "none";
     demarrer(etatCourant);
    }




