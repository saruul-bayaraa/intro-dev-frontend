document.addEventListener("DOMContentLoaded", function() {
    // Récupération des champs
    var lastname = document.getElementById("lastname");
    var firstname = document.getElementById("firstname");
    var birthdate = document.getElementById("birthdate");
    var username = document.getElementById("username");
    var userpwd = document.getElementById("userpwd");
    var useremail = document.getElementById("useremail");

    // Event listeners pour la validation au fur et à mesure
    lastname.addEventListener("input", validateLastName);
    firstname.addEventListener("input", validateFirstName);
    birthdate.addEventListener("input", validateBirthdate);
    username.addEventListener("input", validateUsername);
    userpwd.addEventListener("input", validatePassword);
    useremail.addEventListener("input", validateEmail);

    // Event listener pour la soumission du formulaire
    document.getElementById("inscription").addEventListener("submit", function(e) {

        // Réinitialisation de la div d'erreur et de confirmation
        document.getElementById("erreur").innerHTML = "";
        document.getElementById("confirmationMessage").innerHTML = "";

        // Validation des champs
        var erreur;

        // Validation de la date de naissance
        if (birthdate.value.trim() !== "") {
            var sep = birthdate.value.split("/");
            var day = parseInt(sep[0], 10);
            var month = parseInt(sep[1], 10) - 1;
            var year = parseInt(sep[2], 10);
            var birthDateObj = new Date(year, month, day);

            if (birthDateObj.getFullYear() !== year || birthDateObj.getMonth() !== month || birthDateObj.getDate() !== day) {
                erreur = "Date de naissance non valide.";
                highlightInput(birthdate);
            } else {
                removeHighlight(birthdate);
            }
        }

        // Validation des champs vides
        if (!lastname.value || !firstname.value || !username.value || !userpwd.value || !useremail.value) {
            erreur = "Veuillez renseignez les champs obligatoires";
            highlightEmptyFields(); // Mettre en surbrillance les champs vides
        } else {
            removeHighlightEmptyFields(); // Supprimer la surbrillance des champs vides
        }

        // Affichage du message d'erreur s'il y en a
        if (erreur) {
            e.preventDefault(); // Empêche la soumission par défaut du formulaire
            document.getElementById("erreur").innerHTML = erreur;
        } else {
            // Affichage du message de confirmation
            var confirmationDiv = document.getElementById("confirmationMessage");
            var confirmationText = document.createElement("p");
            confirmationText.textContent = "Votre inscription a été validée !";
            confirmationText.classList.add("confirmation-message");
            confirmationDiv.appendChild(confirmationText);
        }
    });

    // Fonction pour mettre en surbrillance le champ avec une bordure rouge en cas d'erreur
    function highlightInput(inputElement) {
        inputElement.style.border = "2px solid red";
    }

    // Fonction pour supprimer la surbrillance du champ
    function removeHighlight(inputElement) {
        inputElement.style.border = "";
    }

    // Fonction pour mettre en surbrillance les champs vides avec une bordure rouge
    function highlightEmptyFields() {
        var inputs = document.querySelectorAll("input[type=text], input[type=password]");
        inputs.forEach(function(input) {
            if (input.value.trim() === "" && input.id !== "birthdate") {
                highlightInput(input);
            }
        });
    }

    // Fonction pour supprimer la surbrillance des champs vides
    function removeHighlightEmptyFields() {
        var inputs = document.querySelectorAll("input[type=text], input[type=password]");
        inputs.forEach(function(input) {
            removeHighlight(input);
        });
    }

    function validateLastName() {
        if (lastname.value.trim() === "") {
            highlightInput(lastname);
            document.getElementById("erreur").innerHTML = "Le nom est requis.";
        } else {
            removeHighlight(lastname);
            document.getElementById("erreur").innerHTML = "";
        }
    }
    
    function validateFirstName() {
        if (firstname.value.trim() === "") {
            highlightInput(firstname);
            document.getElementById("erreur").innerHTML = "Le prénom est requis.";
        } else {
            removeHighlight(firstname);
            document.getElementById("erreur").innerHTML = "";
        }
    }
    
    function validateBirthdate() {
        if (birthdate.value.trim() === "") {
            removeHighlight(birthdate);
            document.getElementById("erreur").innerHTML = "";
            return; // Ne rien faire si la date de naissance est vide
        }
    
        var sep = birthdate.value.split("/");
        var day = parseInt(sep[0], 10);
        var month = parseInt(sep[1], 10) - 1;
        var year = parseInt(sep[2], 10);
        var birthDateObj = new Date(year, month, day);
    
        if (birthDateObj.getFullYear() !== year || birthDateObj.getMonth() !== month || birthDateObj.getDate() !== day) {
            highlightInput(birthdate);
            document.getElementById("erreur").innerHTML = "Date de naissance non valide.";
        } else {
            removeHighlight(birthdate);
            document.getElementById("erreur").innerHTML = "";
        }
    }
    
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
        var passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[-_ ;:!?./*&$])[A-Za-z\d-_ ;:!?./*&$]{12,}$/;
        if (!passwordRegex.test(userpwd.value)) {
            highlightInput(userpwd);
            document.getElementById("erreur").innerHTML = "Le mot de passe doit contenir au moins 12 caractères avec au moins une majuscule, une minuscule, un chiffre et un caractère spécial parmi (_-;:!?./*&$).";
        } else {
            removeHighlight(userpwd);
            document.getElementById("erreur").innerHTML = "";
        }
    }
    
    function validateEmail() {
        var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(useremail.value)) {
            highlightInput(useremail);
            document.getElementById("erreur").innerHTML = "L'adresse e-mail n'est pas valide.";
        } else {
            removeHighlight(useremail);
            document.getElementById("erreur").innerHTML = "";
        }
    }
    

});
