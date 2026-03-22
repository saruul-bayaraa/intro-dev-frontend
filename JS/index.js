


// Attendez que le contenu de la page soit entièrement chargé avant d'exécuter le script
document.addEventListener("DOMContentLoaded", function() {

    var username = document.getElementById("username");
    var userpwd = document.getElementById("userpwd");
    var loginForm = document.getElementById("loginForm");
    var fanzoneMenu = document.getElementById("fanzone");
    var fanzoneButton = document.getElementById("buttonFanzone");

    username.addEventListener("input", validateUsername);
    userpwd.addEventListener("input", validatePassword);
    
    // Ajoute un gestionnaire d'événement à l'événement de soumission du formulaire
    document.getElementById("loginForm").addEventListener("submit", function(e) {
        
        // Empêche le formulaire de se soumettre normalement
        e.preventDefault();
        
        // Récupère les valeurs du nom d'utilisateur et du mot de passe du formulaire
        var username = document.getElementById("username").value;
        var userpwd = document.getElementById("userpwd").value;
        
        // Crée un nouvel objet XMLHttpRequest
        var xhr = new XMLHttpRequest();
        
        // Configure la requête : POST vers "/htbin/login.py", de manière asynchrone
        xhr.open("POST", "/htbin/login.py", true);
        
        // Définit l'en-tête de la requête pour spécifier le type de contenu
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        
        // Définit la fonction de rappel pour gérer la réponse de la requête (Fonction appelé comment la requête change de status)
        xhr.onreadystatechange = function() {
            // Vérifie si la requête est terminée et la réponse est prête
            if (xhr.readyState === XMLHttpRequest.DONE) {
                // Vérifie si la réponse du serveur a été réussie (statut 200)
                if (xhr.status === 200) {
                    // Récupère la réponse du serveur
                    var response = xhr.responseText;
                    // Affiche la réponse du serveur dans un élément HTML avec l'id "response-message"
                    document.getElementById("response-message").textContent = response;

                    // Vérifie si la chaîne commence par "B"
                    if (response.startsWith("B")) {
                        var largeurEcran = window.innerWidth;
                        var affichage = (largeurEcran < 800) ? "block" : "inline-block";

                        loginForm.style.display = "none";    
                        fanzoneMenu.style.display =affichage;
                        fanzoneButton.style.display="inline-block";
                    }
                } else {
                    // Affiche un message d'erreur dans la console si la requête a échoué
                    console.error("Une erreur s'est produite lors de la requête.");
                }
            }
        };
        
        // Envoie la requête avec les données du formulaire encodées en tant que chaîne de requête
        xhr.send("username=" + encodeURIComponent(username) + "&userpwd=" + encodeURIComponent(userpwd));
    });

    window.addEventListener('resize', function() {
        // Récupérer la largeur de l'écran
        var largeurEcran = window.innerWidth;
        // Si l'écran est petit (moins de 800 pixels de large), afficher en tant que bloc, sinon en tant qu'inline-block
        var affichage = (largeurEcran < 800) ? "block" : "inline-block";



        // Obtention du style calculé de l'élément
        var style = window.getComputedStyle(fanzoneMenu);

        // Obtention de la valeur de la propriété display
        var display = style.getPropertyValue("display");
        
        // Vérifier si le menu était caché précédemment
        if (display === "none") {
            // Si c'était caché, on conserve cette propriété
            fanzoneMenu.style.display = "none";
        } else {
            // Sinon, on ajuste l'affichage en fonction de la largeur de l'écran
            fanzoneMenu.style.display = affichage;
        }
    });    
});




function validateUsername() {
    if (username.value.length < 6) {
        highlightInput(username);
        document.getElementById("erreur").innerHTML = "Le nom d'utilisateur doit contenir au moins 6 caractères.";
    } else {
        removeHighlight(username);
        document.getElementById("erreur").innerHTML = "";
    }
}

function validatePassword() {
    if (userpwd.value.length < 12) {
        highlightInput(userpwd);
        document.getElementById("erreur").innerHTML = "Le mot de passe doit contenir au moins 12 caractères.";
    } else {
        removeHighlight(userpwd);
        document.getElementById("erreur").innerHTML = "";
    }
}

// Fonction pour mettre en surbrillance le champ avec une bordure rouge en cas d'erreur
function highlightInput(inputElement) {
    inputElement.style.border = "2px solid red";
}

// Fonction pour supprimer la surbrillance du champ
function removeHighlight(inputElement) {
    inputElement.style.border = "";
}