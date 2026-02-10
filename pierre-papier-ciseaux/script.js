const contenantChoixOrdinateur = document.getElementById('choix-ordinateur');
const contenantChoixUtilisateur = document.getElementById('choix-utilisateur');
const contenantResultat = document.getElementById('resultat');

const choixPossibles = document.querySelectorAll('button');
let choixUtilisateur;
let resultat;
let choixOrdinateur;

// Evenement 'Click sur les button'
choixPossibles.forEach(choixPossible => {
    choixPossible.addEventListener('click', (e) => {
        // Récupération de l'ID du bouton cliqué
        choixUtilisateur = e.target.id;
        // Ajout de l'image qui correspond au choix de l'utilisateur
        contenantChoixUtilisateur.innerHTML = `<img src="${choixUtilisateur}.png" alt="${choixUtilisateur}">`;
        
        // Générer le choix de l'ordinateur
        generer_choix_ordinateur();
        
        // Vérifier le résultat du jeu
        verification();
    });
});

// Fonction pour générer le choix de l'ordinateur
function generer_choix_ordinateur() {
    let random = Math.floor(Math.random() * 3) + 1; // Générer un nombre compris entre 1 et 3
    if (random === 1) {
        choixOrdinateur = "pierre";
    } else if (random === 2) {
        choixOrdinateur = "papier";
    } else { // si random = 3
        choixOrdinateur = "ciseaux";
    }
    // Ajout de l'image qui correspond au choix de l'ordinateur
    contenantChoixOrdinateur.innerHTML = `<img src="${choixOrdinateur}.png" alt="${choixOrdinateur}">`;
}

// Fonction pour vérifier si le joueur a gagné
function verification() {
    if (choixUtilisateur === choixOrdinateur) {
        resultat = "Égalité!";
    } else if (
        (choixUtilisateur === "pierre" && choixOrdinateur === "papier") ||
        (choixUtilisateur === "papier" && choixOrdinateur === "ciseaux") ||
        (choixUtilisateur === "ciseaux" && choixOrdinateur === "pierre")
    ) {
        resultat = "Perdu !";
    } else {
        resultat = "Gagné !";
    }
    // Afficher le résultat
    contenantResultat.innerHTML = resultat;
}