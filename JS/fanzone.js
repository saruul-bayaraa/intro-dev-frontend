var previousMessagesLength = 0;

// Fonction pour récupérer les messages du serveur
function getMessages() {
    // Création d'une nouvelle instance de XMLHttpRequest
    var xhr = new XMLHttpRequest();
    // Ouverture d'une requête GET vers le serveur pour récupérer les messages
    xhr.open("GET", "/htbin/chatget.py", true);
    // Définition de la fonction à exécuter lorsque l'état de la requête change
    xhr.onreadystatechange = function() {
        // Vérification si la requête est terminée
        if (xhr.readyState === XMLHttpRequest.DONE) {
            // Vérification si la requête a réussi (statut HTTP 200)
            if (xhr.status === 200) {
                // Transformation de la réponse en un tableau d'objets JSON (messages)
                var messages = JSON.parse(xhr.responseText);
                // Appel de la fonction pour afficher les messages
                if (messages.length > previousMessagesLength) {
                    displayMessages(messages);
                    previousMessagesLength = messages.length;
                }
            } else {
                // Affichage d'une erreur en cas d'échec de la requête
                console.error("Erreur lors de la récupération des messages.");
            }
        }
    };
    // Envoi de la requête au serveur
    xhr.send();
}

// Fonction pour afficher les messages dans le chatbox
function displayMessages(messages) {
    // Récupération de l'élément chatbox dans le DOM
    var chatbox = document.getElementById("chatbox");
    // Effacement du contenu précédent du chatbox
    chatbox.innerHTML = "";
    // Parcours de chaque message dans le tableau messages
    messages.forEach(function(message) {
        // Création d'un élément div pour afficher le message
        var messageElement = document.createElement("div");
        // Les messages apparaîtront en blanc sur la page
        messageElement.style.color = "white";
        // Construction du contenu du message à afficher
        messageElement.textContent = message.date + " " + message.time + " - " + message.user + ": " + message.msg;
        // Ajout du message à l'élément chatbox
        chatbox.appendChild(messageElement);
    });
    // Fait défiler le chatbox vers le bas pour afficher les derniers messages
    chatbox.scrollTop = chatbox.scrollHeight;
}

// Ajout d'un gestionnaire d'événement pour le soumission du formulaire
document.getElementById("messageForm").addEventListener("submit", function(event) {
    // Empêche le comportement par défaut du formulaire (rechargement de la page)
    event.preventDefault();
    // Récupération du contenu du champ de saisie du message
    var messageInput = document.getElementById("messageInput").value;
    // Création d'une nouvelle instance de XMLHttpRequest pour envoyer le message
    var xhr = new XMLHttpRequest();
    // Ouverture d'une requête POST vers le serveur pour envoyer le message
    xhr.open("POST", "/htbin/chatsend.py", true);
    // Définition de l'en-tête de la requête pour indiquer le type de contenu
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    // Définition de la fonction à exécuter lorsque l'état de la requête change
    xhr.onreadystatechange = function() {
        // Vérification si la requête est terminée
        if (xhr.readyState === XMLHttpRequest.DONE) {
            // Vérification si la requête a réussi (statut HTTP 200)
            if (xhr.status === 200) {
                // Transformation de la réponse en un objet JSON (response)
                var response = JSON.parse(xhr.responseText);
                // Vérification si le message a été envoyé avec succès
                if (response.num === 0) {
                    // Actualisation des messages après l'envoi réussi
                    getMessages();
                } else {
                    // Affichage d'une erreur en cas d'échec de l'envoi du message
                    console.error(response.msg);
                }
            } else {
                // Affichage d'une erreur en cas d'échec de la requête
                console.error("Une erreur s'est produite lors de l'envoi du message.");
            }
        }
    };
    // Envoi de la requête au serveur avec le contenu du message
    xhr.send("msg=" + encodeURIComponent(messageInput));
    // Effacement du champ de saisie après l'envoi du message
    document.getElementById("messageInput").value = "";
});

// Actualisation périodique des messages toutes les 2 secondes
setInterval(getMessages, 2000);

// Chargement des messages au chargement de la page
getMessages();
