import { histoire } from "./histoire.js";
import { lireNom,lireAge,sauvegarderEtat} from "./session.js";

let etat;


/**
 * remplace toutes les occurrences de {prenom} dans un texte par le prénom du joueur
 * @param {string} texte  le texte d'origine contenant éventuellement {prenom}
 * @param {string} prenom  le prénom du joueur à insérer.
 * @returns {string} le texte personnalisé avec le prénom.
 */
export function personnaliserTexte(texte, prenom,age)
{
  return texte.replaceAll("{prenom}", prenom).replaceAll("{age}", age);
}


/**
 * crée et retourne l'état initial d'une nouvelle partie (premier nœud et inventaire vide).
 * @returns {object} l'état initial contenant le nœud de départ et l'inventaire.
 */
export function creerEtatInitial()
{
    return { noeud: "1", inventaire: [],historique:[]};
}


/**
 * crée un bouton HTML pour un choix de l'histoire qui déclenche la navigation
 * vers l'étape suivante au clic.
 * @param {string} texte le libellé affiché sur le bouton de choix.
 * @param {string} suite  l'identifiant du nœud ou de la fin vers lequel mène le choix.
 * @param {string} donne l'objet ou l'élément éventuel obtenu avec ce choix.
 * @returns {HTMLButtonElement} le bouton créé prêt à être inséré dans le DOM.
 */
 export function creerBoutonReponse(texte, suite,donne)
{
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = texte;
    bouton.addEventListener("click", () =>
    {
        allerVers(suite, donne);  
    });
    return bouton;
}


/**
 * initialise l'état de départ de la partie, affiche la zone de jeu et rend la première étape.
 * @param {object} etatDepart l'état initial ou sauvegardé de la partie (nœud et inventaire).
 * @returns {void}
 */
export function demarrer(etatDepart)
{
    etat=etatDepart;
    if(etat.histoire===undefined)
    {
        etat.histoire=[];
    }
    document.querySelector("#jeu").hidden=false;
    afficherNoeud();

    
}


/**
 * affiche le texte personnalisé du nœud courant, met à jour l'affichage de l'inventaire,
 * rend les boutons de choix et sauvegarde l'état de la partie.
 * @returns {void}
 */
export function afficherNoeud()
{
    const noeud = histoire[etat.noeud];

    const texte = personnaliserTexte(noeud.texte, lireNom(),lireAge());
    document.querySelector("#texte").textContent = texte;

    const zoneInventaire = document.querySelector("#inventaire");
    if (etat.inventaire.length === 0)
    {
        zoneInventaire.textContent = "Inventaire vide";
    }
    else
    {
        zoneInventaire.textContent = "Inventaire : " + etat.inventaire.join(", ");
    }

    afficherChoix(noeud);
    document.querySelector("#retour").disabled = etat.historique.length === 0;
    sauvegarderEtat(etat);
}


/**
 * vide la zone des choix puis affiche soit un bouton "Rejouer" si l'étape est une fin,
 * soit les boutons de choix de l'étape courante (désactivés si l'objet requis est absent).
 * @param {object} noeud l'étape narrative ou la fin courante de l'histoire.
 * @returns {void}
 */
export function afficherChoix(noeud)
{
    const zone = document.querySelector("#choix");
    zone.textContent = "";

    if (noeud.fin === true)
    {
         const rejouer = document.createElement("button");
        rejouer.type = "button";
        rejouer.textContent = "Rejouer";
        rejouer.addEventListener("click", () =>
            {
                demarrer(creerEtatInitial());
            });
        zone.appendChild(rejouer)
        return;
    }

    for (let i = 0; i < noeud.choix.length; i++)
    {
        const choix = noeud.choix[i];
        const bouton = creerBoutonReponse(choix.libelle, choix.suite, choix.donne);
        bouton.disabled = !objetPossede(choix.requis);
        zone.appendChild(bouton);
        
    }

}

/**
 * ajoute éventuellement l'objet obtenu à l'inventaire du joueur, met à jour
 * le noeud courant puis affiche la nouvelle étape de l'histoire.
 * @param {string} suite l'identifiant du noeud ou de la fin vers lequel aller.
 * @param {string|undefined} donne l'objet ou élément éventuel gagné avec ce choix.
 * @returns {void}
 */
export function allerVers(suite, donne)
{
    etat.historique.push({ noeud: etat.noeud, inventaire: [...etat.inventaire] });
    if (donne !== undefined && !etat.inventaire.includes(donne))
    {
        etat.inventaire.push(donne);
    }
    etat.noeud = suite;
    afficherNoeud();
}


/**
 * vérifie si le joueur possède tous les objets requis dans son inventaire.
 * @param {string[]|undefined} requis liste des objets nécessaires pour débloquer le choix, ou undefined si aucun objet n'est requis.
 * @returns {boolean} true si tous les objets sont présents (ou si rien n'est requis), false sinon.
 */
export function objetPossede(requis)
{
    if(requis===undefined)
    {
        return true;
    }
    for(let i=0;i<requis.length;i++)
    {
        if(!etat.inventaire.includes(requis[i]))
        {
            return false;
        }
    }
    return true;
}

/**
 * Revient à l'étape précédente et restaure l'inventaire qu'on avait alors.
 * @returns {void}
 */
export function revenirEnArriere()
{
    if (etat.historique.length === 0)
    {
        return;
    }
    const precedent = etat.historique.pop();
    etat.noeud = precedent.noeud;
    etat.inventaire = precedent.inventaire;
    afficherNoeud();
}

