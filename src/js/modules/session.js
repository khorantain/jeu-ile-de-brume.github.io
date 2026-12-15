

/**
 *elle lise le champs du formuilaire et enrregistre l'age de l'utilisateur
 * @returns {void} 
 */
export function enregistrerAge() 
{
  const champ = document.querySelector("#age");      
  const texte = champ.value;                         
  const propre = texte.trim();                      
  sessionStorage.setItem("session:age", propre);
}

/**
 * lis le champ du formulaire le nom de l'utilisateur et l'enrregistre 
 * @returns {void} 
 */
export function enregistrerNom() 
{
  const champ = document.querySelector("#prenom");      
  const texte = champ.value;                         
  const propre = texte.trim();                       
  sessionStorage.setItem("session:player", propre);     
}

/**
 * Lit et retourne le nom du joueur actif enregistré dans la session de l'onglet courant.
 * @returns {string|null} Le nom du joueur, ou null s'il n'est pas défini.
 */
export function lireNom()
{
  const lire=sessionStorage.getItem("session:player");
  return lire;
}

/**
 * lit l'âge du joueur dans le sessionStorage.
 * @returns {string}l'âge, ou null s'il n'y a pas de joueur.
 */
export function lireAge()
{
  const lire = sessionStorage.getItem("session:age");
  return lire;
}

/**
 * recupere le sexe dans le formulaire et l'enregistre dans la session
 * @returns {void} 
 */
export function enregistrerSexe()
{
  const champ =document.querySelector('input[name="sexe"]:checked');    
  const texte = champ.value;                          
  const propre = texte.trim();                      
  sessionStorage.setItem("session:sexe", propre);
}


/**
 * ajoute un bouton pour recommencer sous un autre nom puis reset la session et renvois le formulaire de base
 * @returns {void} 
 */
export function ajouterJoueur()
{
    const cacheSession=document.querySelector("#changesession");
    const ajout=document.querySelector("#resetsession");
    const zoneJoueur = document.querySelector("#idjoueur");
    ajout.addEventListener("click",(choixJoueur) =>
    {
        ajout.style.display = "none";
        cacheSession.style.display = "none";
        const btn=document.createElement("button");
        btn.type="button";
        btn.textContent="recommencer sous un autre nom:";
        btn.id="newPlayer";
        btn.addEventListener("click", (evenement) =>
        {
            sessionStorage.clear();
            document.querySelector("#jeu").hidden= true;
            const formulaire = document.querySelector("#formulaire");
            formulaire.style.display = "block";
            document.querySelector("#prenom").value="";
            document.querySelector("#age").value="";
             ajout.style.display = "";          
            cacheSession.style.display = "";   
            btn.remove();                      
        });
        zoneJoueur.appendChild(btn);
        });
}



/**
 * recupere le prenom, l'age et le sexe et sauvegarde le profl dans le local storage
 * @returns {void} 
 */
export function savePlayer()
{
    const nom=sessionStorage.getItem("session:player");
    const age=sessionStorage.getItem("session:age");
    const sexe=sessionStorage.getItem("session:sexe");
    const id = lireIdentifiant();
    if(!id)
    {
        return;
    }
    const joueur=
    {
        nom: nom,
        age:age,
        sexe:sexe
    };

    localStorage.setItem("player:" + id + ":state", JSON.stringify(joueur));
    const listText = localStorage.getItem("players:index");
    let liste;
    if(listText)
    {
        liste=JSON.parse(listText);

    }
    else
    {
        liste=[];
    }
    if (!liste.includes(id))
    {
        liste.push(id);
        localStorage.setItem("players:index", JSON.stringify(liste));
    }
}

/**
 * construit l'identifiant unique du joueur à partir de son prénom, son âge et son sexe.
 * @returns {string|null} l'identifiant (ex. "Léa-22-fille"), ou null s'il manque une info.
 */
export function lireIdentifiant()
{
    const nom = sessionStorage.getItem("session:player");
    const age = sessionStorage.getItem("session:age");
    const sexe = sessionStorage.getItem("session:sexe");
    if (nom === null || age === null || sexe === null)
    {
        return null;
    }
    return nom + "-" + age + "-" + sexe;
}


/**
 * recupere tout les profil dans le local storage et en fais un tableau pour y etre stocker
 * @returns {Array} retourne la liste des joueurs dans le local storage sous forme de tableau 
 */
export function listeJoueur()
{
    const texte = localStorage.getItem("players:index");
    if (texte === null)
    {
        return [];
    }
    return JSON.parse(texte);
}


/**
 * Affiche la liste des joueurs enregistrés sous forme de boutons radio au clic sur #changesession,
 * puis charge la session du joueur sélectionné et appelle quqndjoueurchoisi.
 * @param {Function} quandJoueurChoisi  Fonction avec le nom du joueur chargé.
 * @returns {void}
 */
export function changerJoueur(quandJoueurChoisi)
{
    const changer = document.querySelector("#changesession");
    const zoneJoueur = document.querySelector("#idjoueur");

    changer.addEventListener("click", () =>
    {
        changer.style.display = "none";
        const liste = listeJoueur();
        const zoneChoix = document.createElement("div");
        zoneChoix.id = "listeJoueurs";

        for (let i = 0; i < liste.length; i++)
        {
            const prenom = liste[i];

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = "choixJoueur";
            radio.id = "joueur_" + i;
            radio.value = prenom;

            const label = document.createElement("label");
            label.htmlFor = radio.id;
            label.textContent = prenom;

            zoneChoix.appendChild(radio);
            zoneChoix.appendChild(label);
        }

        const btnCharger = document.createElement("button");
        btnCharger.type = "button";
        btnCharger.textContent = "charger la session";

        btnCharger.addEventListener("click", () =>
        {
            const selection = document.querySelector('input[name="choixJoueur"]:checked');
            if (!selection)
            {
                return;
            }
            const idChoisi = selection.value;

            const profilText = localStorage.getItem("player:" + idChoisi + ":state");
            if (profilText)
            {
                const profil = JSON.parse(profilText);
                sessionStorage.setItem("session:player", profil.nom);
                sessionStorage.setItem("session:age", profil.age);
                sessionStorage.setItem("session:sexe", profil.sexe);
                zoneChoix.remove();
                changer.style.display = "";
                quandJoueurChoisi(idChoisi);
            }
        });

        zoneChoix.appendChild(btnCharger);
        zoneJoueur.appendChild(zoneChoix);
    });

    
}


/**
 * Enregistre l'état courant de la partie dans sessionStorage, et le sauvegarde
 * comme checkpoint dans localStorage si un joueur actif est connecté.
 * @param {object} etat  État courant de la partie 
 * @returns {void}
 */
export function sauvegarderEtat(etat)
{
    sessionStorage.setItem("session:runState",JSON.stringify(etat));
    const id = lireIdentifiant();
    if(id)
    {
        localStorage.setItem("player:" + id + ":checkpoint",JSON.stringify(etat));
    }
}


/**
 * Lit et retourne le checkpoint sauvegardé d'un joueur depuis le localStorage.
 * @param {string} nom  Le nom unique du joueur.
 * @returns {object|null} L'état sauvegardé sous forme d'objet, ou null s'il n'existe pas.
 */
export function lireCheckpoint(nom)
{
    const texte = localStorage.getItem("player:" + nom + ":checkpoint");
    if (texte === null)
    {
        return null;
    }
    return JSON.parse(texte);
}


/**
 * Lit et retourne l'état courant de la partie sauvegardé dans sessionStorage.
 * @returns {object|null} L'état de la session sous forme d'objet, ou null s'il n'existe pas.
 */
export function lireEtatSauvegarde()
{
    const texte = sessionStorage.getItem("session:runState");
    if (texte === null)
    {
        return null;
    }
    return JSON.parse(texte);
}   


/**
 * Demande confirmation puis efface les données persistées et la session du joueur de la session,
 * retire son nom de la liste des joueurs et réaffiche le formulaire initial.
 * @returns {void}
 */
export function resetGame()
{
    const id = lireIdentifiant();
    if(id===null)
    {
        return;
    }
    if(!confirm("effacer toute la progression de "+ id + "?"))
    {
        return;
    }
    localStorage.removeItem("player:" + id + ":state");
    localStorage.removeItem("player:" + id + ":checkpoint");

    const nouvelleListe= listeJoueur().filter((prenom)=>prenom !==id);
    localStorage.setItem("player:index",JSON.stringify(nouvelleListe));

    sessionStorage.clear();
    document.querySelector("#optionSauvegarde").style.display= "none";
    document.querySelector("#jeu").hidden=true;
    document.querySelector("#formulaire").style.display= "block";
    document.querySelector("#prenom").value="";
    document.querySelector("#age").value = "";

}


    

