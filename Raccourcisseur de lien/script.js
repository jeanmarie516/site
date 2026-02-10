let error = document.querySelector('.error_message');
let longLink = document.querySelector('.long_link');
let short = document.querySelector('.result');

function shortLinkFunct(){
    // Vérification de l'input
    if(longLink.value !== ""){ // Correction de la condition
        // Vider l'erreur
        error.innerHTML= "";
        // Connexion à l'API
        let url = `https://api.shrtco.de/v2/shorten?url=${longLink.value}`; // Lien de l'API
        fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.result && data.result.short_link) { // Vérifier la présence du short_link
                short.innerHTML = data.result.short_link; // Afficher le lien raccourci
                short.style.display = "block"; // Afficher le résultat
            } else {
                short.innerHTML = "Lien Non Valide !"; // Message d'erreur si le lien n'est pas valide
                short.style.display = "block"; 
            }
        })
        .catch(error => {
            short.innerHTML = "Erreur lors de la connexion à l'API !"; // Gérer les erreurs d'API
            short.style.display = "block"; 
        });

    } else {
        // Afficher l'erreur
        error.innerHTML = "Veuillez remplir le champ!"; 
        short.style.display = "none"; 
    }
}