export const histoire =
{
    "1": {
        texte: "Le pilote ne dit pas un mot. toi,{prenom},{age} ans est déposé sur le ponton glissant, puis son bateau s’éloigne et disparaît dans la brume en quelques secondes. L’île de Brume porte bien son nom : on n’y voit pas à dix mètres. Devant toi, un phare noir se dresse comme un doigt tendu vers un ciel sans lune. À gauche, la fenêtre d’une cabane laisse filtrer une faible lumière.",
        choix: [
            { libelle: "Aller au phare", suite: "4" },
            { libelle: "Entrer dans la cabane", suite: "2" }
        ]
    },
    "2": {
        texte: "La porte s’ouvre dans un long gémissement. À l’intérieur, il y a une table, une chaise renversée et de la poussière partout, sauf autour d’une lanterne encore allumée. Quelqu’un l’a laissée là, et c’est récent. À côté, une carte jaunie est couverte de notes à l’encre brune, d’une écriture tremblante.",
        choix: [
            { libelle: "Prendre la lanterne et sortir", suite: "4", donne: "lanterne" },
            { libelle: "Lire la carte", suite: "3" }
        ]
    },
    "3": {
        texte: "Le papier jaune craque entre tes doigts. Un sentier serpente jusqu’à la falaise, où quelqu’un a dessiné une petite barque. Au pied du phare, une croix rouge a été tracée avec tant de force que la plume a percé le papier. En bas, une phrase : « Avant l’aube, ou jamais. »",
        choix: [
            { libelle: "Suivre le sentier", suite: "5" },
            { libelle: "Aller au phare", suite: "4" },
            { libelle: "Retourner à la cabane", suite: "2" }
        ]
    },
    "4": {
        texte: "La porte grince et l’air froid sent le sel et le métal rouillé. Dans le hall, un escalier en colimaçon s’enfonce vers le haut, dans l’obscurité. Sur le côté, une trappe entrouverte laisse monter une odeur d’humidité et un bruit d’eau lointain. Derrière toi, la brume semble avoir avancé jusqu’au seuil.",
        choix: [
            { libelle: "Monter l’escalier", suite: "6" },
            { libelle: "Descendre dans la cave", suite: "7" },
            { libelle: "Sortir", suite: "1" }
        ]
    },
    "5": {
        texte: "Le vent te frappe et t’arrache presque la carte des mains. En bas, dans une crique étroite, une barque est amarrée à un rocher. Elle tangue, mais elle semble solide. Les vagues se brisent à un rythme irrégulier et la mer a l’air de t’appeler. Tu sais que la traversée sera dure.",
        choix: [
            { libelle: "Embarquer", suite: "fin2" },
            { libelle: "Retourner au phare", suite: "4" }
        ]
    },
    "6": {
        texte: "Tu montes marche après marche, la main sur le mur humide. À mi-hauteur, des pas résonnent au-dessus de toi, lents, réguliers, puis ils s’arrêtent. Le silence est pire que le bruit. Tu ne vois plus tes propres pieds et le vide, à côté de la rampe, a quelque chose d’attirant.",
        choix: [
            { libelle: "Avancer dans le noir", suite: "fin3" },
            { libelle: "Allumer la lanterne", suite: "11", requis: ["lanterne"] },
            { libelle: "Redescendre", suite: "4" }
        ]
    },
    "7": {
        texte: "La trappe te mène dans une pièce voûtée où l’eau suinte des murs. Un coffre de bois cerclé de fer est enchaîné à la paroi, comme pour l’empêcher de s’enfuir. Au fond, une porte de fer est entrouverte. Un courant d’air froid s’en échappe, et avec lui un murmure presque inaudible.",
        choix: [
            { libelle: "Ouvrir le coffre", suite: "8" },
            { libelle: "Passer la porte de fer", suite: "9" },
            { libelle: "Remonter", suite: "4" }
        ]
    },
    "8": {
        texte: "Les chaînes sont rouillées et le couvercle s’ouvre sans résistance. Au fond du coffre, une clé en laiton luit faiblement. Tu remarques que l’intérieur du coffre est moins profond que l’extérieur. Un fond double, sûrement, qui sonne creux quand tu tapes dessus. Quelque chose se cache là-dessous.",
        choix: [
            { libelle: "Prendre la clé", suite: "7", donne: "clé" },
            { libelle: "Forcer le double fond", suite: "fin4" }
        ]
    },
    "9": {
        texte: "Le couloir est si étroit que tes épaules frôlent les murs. Au bout, une silhouette se tient immobile, translucide, vêtue d’un vieux ciré de marin. Elle ne bouge pas, mais tu sens son regard posé sur toi. L’air est glacial et ton souffle forme de la buée.",
        choix: [
            { libelle: "Parler au gardien", suite: "10" },
            { libelle: "Fuir", suite: "7" }
        ]
    },
    "10": {
        texte: "La silhouette tourne lentement la tête. Son visage est creusé par des années de solitude, mais ses yeux sont doux. « Le phare doit s’allumer avant l’aube, murmure-t-il. Des bateaux comptent sur lui. Mais j’ai perdu ma clé, et sans elle, je ne peux plus rien. » Sa main transparente se tend vers toi, pleine d’espoir.",
        choix: [
            { libelle: "Lui donner la clé", suite: "11", requis: ["clé"] },
            { libelle: "Refuser et fuir", suite: "5" }
        ]
    },
    "11": {
        texte: "Tu arrives enfin en haut, à bout de souffle. La grande lampe est brisée, ses lentilles de verre éparpillées sur le sol. Il reste pourtant un mécanisme, avec une serrure usée par les années. À travers les vitres, tu devines la mer dans la nuit. Il faudrait une flamme, et une clé.",
        choix: [
            { libelle: "Rallumer le phare", suite: "fin1", requis: ["lanterne", "clé"] },
            { libelle: "Éteindre la lumière et se cacher", suite: "fin3" },
            { libelle: "Redescendre", suite: "4" }
        ]
    },
    "fin1": {
        texte: "FIN 1, Le Gardien. La clé tourne et la flamme de ta lanterne se multiplie dans les lentilles. Un faisceau puissant fend la brume jusqu’à l’horizon. Au loin, des bateaux changent de cap et évitent les rochers. Derrière toi, le fantôme du gardien sourit, enfin libéré. Il s’efface doucement, et le phare est à toi. Tu viens de gagner une île, et une raison de rester.",
        fin: true
    },
    "fin2": {
        texte: "FIN 2, La Fuite. Tu détaches la barque et rames de toutes tes forces. Les vagues te trempent jusqu’aux os, mais tu tiens bon. À l’aube, une plage apparaît enfin. Tu t’écroules sur le sable, vivant, épuisé. Derrière toi, la brume avale l’île. Tu ne sauras jamais ce qu’elle cachait, et peut-être que c’est mieux ainsi.",
        fin: true
    },
    "fin3": {
        texte: "FIN 3, Le Piège. Tu avances à tâtons, mais tes pieds ne trouvent plus rien. Une marche manque, ou n’a peut-être jamais existé. Tu tombes dans l’obscurité sans même avoir le temps de crier. Dans le phare, le silence reprend ses droits. L’île de Brume garde un visiteur de plus.",
        fin: true
    },
    "fin4": {
        texte: "FIN 4, Le Trésor maudit. Le fond double cède dans un craquement. En dessous, des pièces d’or, des bijoux, des perles par centaines. Tu rêves déjà de la vie que tu vas mener. Mais le bruit a résonné dans tout le phare, et des pas se rapprochent. Des pillards qui rôdent sur l’île t’encerclent déjà. Tu es riche, mais tu ne quitteras plus jamais cette cave.",
        fin: true
    }
};