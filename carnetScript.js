

let formulaire = document.getElementById("formulaire");
let nameInput = document.getElementById("Nom");
let emailInput = document.getElementById("email");
let prenomInput = document.getElementById("Prenom");
let phoneInput = document.getElementById("Numero");

let erreur1 = document.getElementById("erreur1");
let erreur2 = document.getElementById("erreur2");
let erreur3 = document.getElementById("erreur3");
let erreur4 = document.getElementById("erreur4");
let erreur5 = document.getElementById("erreur5");
let erreur6 = document.getElementById("erreur6");
let erreur7 = document.getElementById("erreur7");
let erreur8 = document.getElementById("erreur8");

let Favorite = document.getElementById("monSwitch");
let soleil = document.getElementById("soleil");

let sidebar = document.getElementById("sidebar");
let sidebarContacts = document.getElementById("sidebarContacts");
let words = document.querySelectorAll(".words");

let container = document.querySelector(".container");
let formula = document.querySelector(".formula");


let ville = document.getElementById("ville");
let profession = document.getElementById("profession");
let villeDeNaissance = document.getElementById("lieu_naissance");
let dateDeNaissance = document.getElementById("date_naissance");

let menuContacts = document.querySelector(".menuContacts");
let bouton_recherche = document.getElementById("bouton_recherche");
let header = document.querySelector(".header");
let nameHeader = document.querySelector(".nameHeader");

let listeContacts = document.getElementById("listeContacts");
let pagination = document.getElementById("pagination");

let fenetreModification = document.getElementById("fenetreModification");
let formModification = document.getElementById("formModification");

let modifierNom = document.getElementById("modifierNom");
let modifierPrenom = document.getElementById("modifierPrenom");
let modifierEmail = document.getElementById("modifierEmail");
let modifierNumero = document.getElementById("modifierNumero");

let dateNaissanceModifier = document.getElementById("dateNaissanceModifier");
let lieuNaissanceModifier = document.getElementById("lieuNaissanceModifier");
let villeModifier = document.getElementById("villeModifier");
let professionModifier = document.getElementById("professionModifier");

let annulerModification = document.getElementById("annulerModification");

let suppressionVerifier = document.getElementById("suppressionVerifier");
let annulerSuppression = document.getElementById("annulerSuppression");
let supressionFormulaire = document.getElementById("supressionFormulaire");

let contactsLigne = document.getElementById("Contacts_ligne");
let contactsFavoris = document.getElementById("favoris_ligne");

let boutonFermer = document.getElementById("boutonAnnuler");
let boutonFavoris = document.getElementById("favoris");
let TousContacts = document.getElementById("Tous_contacts");

let AddContacts = document.getElementById("ajouterContact");

let searchInput = document.querySelector("#bouton_recherche input");
let searchButton = document.querySelector("#SearchBouton");



let donnees = JSON.parse(localStorage.getItem("contacts"));
let contacts = Array.isArray(donnees) ? donnees : [];
let nombreParPage= document.getElementById("contactsParPage");

nombreParPage.addEventListener("change", function() {

    contactsParPage = Number(nombreParPage.value);

    pageActuelle = 1;

    afficherContacts();

});
let contactsParPage = Number(nombreParPage.value);
let pageActuelle = 1;

let contactASupprimer = null;
let indexContactAModifier = null;

let patern = /^[A-Za-zÀ-ÿ\s'-]+$/;



if (container) {
    container.style.backgroundColor = "white";
}

soleil.addEventListener("click", function() {

    if (sidebar.style.backgroundColor === "white") {

        soleil.src = "lune.png";
        soleil.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";
        soleil.style.borderRadius = "50%";
        soleil.style.padding = "5px";
        soleil.style.backgroundColor = "white";
        soleil.title = "Mode clair";

        bouton_recherche.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";
        nameHeader.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";

        header.style.backgroundColor = "#08083F";
        header.style.boxShadow = "none";

        sidebar.style.backgroundColor = "#08083F";
        sidebarContacts.style.backgroundColor = "#08083F";
        container.style.backgroundColor = "#08083F";

        formula.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";

        words.forEach(function(mot) {
            mot.style.color = "white";
        });

        menuContacts.style.borderStyle = "none";
        menuContacts.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";

    } else {

        soleil.src = "soleil.png";
        soleil.style.boxShadow = "0 0 10px 2px rgb(100 100 100 / 0.21)";
        soleil.style.borderRadius = "50%";
        soleil.style.padding = "5px";
        soleil.style.backgroundColor = "";
        soleil.title = "Mode sombre";

        bouton_recherche.style.boxShadow = "none";

        nameHeader.style.boxShadow = "none";

        header.style.backgroundColor = "white";
        header.style.boxShadow = "0 0 10px 2px rgb(100 100 100 / 0.21)";

        sidebar.style.backgroundColor = "white";
        sidebarContacts.style.backgroundColor = "white";
        container.style.backgroundColor = "white";

        formula.style.backgroundColor = "";
        formula.style.boxShadow = "0 0 10px 2px rgb(100 100 100 / 0.21)";

        words.forEach(function(mot) {
            mot.style.color = "black";
        });

        menuContacts.style.borderStyle = "groove";
        menuContacts.style.boxShadow = "0 0 10px 2px rgb(100 100 100 / 0.21)";
    }

});

let photoModifier= document.getElementById("photoModifier");

photoModifier.addEventListener("click", function() {
    photoProfil.style.display = "flex"

})


formulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    let paterNom = /^[A-Za-zÀ-ÿ\s'-]+$/;
    let paterPrenom = /^[A-Za-zÀ-ÿ\s'-]+$/;
    let paterEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    let paterNumero = /^\+237\d{9}$/;

    const nom = nameInput.value.trim();
    const prenom = prenomInput.value.trim();
    const email = emailInput.value.trim();
    const numero = phoneInput.value.trim();

    const valueFavorite = Favorite.checked;

    let villeResidence = ville.value.trim();

    // Validation du nom
    if (nom === "" || !paterNom.test(nom)) {

        nameInput.style.borderStyle = "solid";
        nameInput.style.borderColor = "red";
        formula.style.display = "block";
        erreur1.textContent = "Veuillez entrer un nom valide.";

        return;
    }

    // Validation du prénom
    else if (prenom === "" || !paterPrenom.test(prenom)) {

        prenomInput.style.borderStyle = "solid";
        prenomInput.style.borderColor = "red";
        formula.style.display = "block";
        erreur2.textContent = "Veuillez entrer un prénom valide.";

        return;
    }

    // Validation de l'email
    else if (email === "" || !paterEmail.test(email)) {

        emailInput.style.borderStyle = "solid";
        emailInput.style.borderColor = "red";
        formula.style.display = "block";
        erreur4.textContent = "Veuillez entrer un email valide.";

        return;
    }

    // Validation du numéro
    else if (numero === "" || !paterNumero.test(numero)) {

        phoneInput.style.borderStyle = "solid";
        phoneInput.style.borderColor = "red";
        formula.style.display = "block";
        erreur3.textContent = "Veuillez entrer un numéro de téléphone valide.";

        return;
    }

    // Validation de la date de naissance
    else if (
        dateDeNaissance.value.trim() === "" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dateDeNaissance.value)
    ) {

        erreur7.textContent = "Date de naissance invalide";
        dateDeNaissance.style.borderStyle = "solid";
        dateDeNaissance.style.borderColor = "red";
        formula.style.display = "block";

        return;
    }

    // Validation de la ville
    else if (
        ville.value.trim() === "" ||
        !patern.test(ville.value.trim())
    ) {

        erreur5.textContent = "Veuillez entrer une ville valide.";
        formula.style.display = "block";
        ville.style.borderStyle = "solid";
        ville.style.borderColor = "red";

        return;
    }

    // Validation du lieu de naissance
    else if (
        villeDeNaissance.value.trim() === "" ||
        !patern.test(villeDeNaissance.value.trim())
    ) {

        erreur8.textContent = "Veuillez entrer un lieu de naissance valide.";
        formula.style.display = "block";
        villeDeNaissance.style.borderStyle = "solid";
        villeDeNaissance.style.borderColor = "red";

        return;
    }

    // Validation de la profession
    else if (
        profession.value.trim() === "" ||
        !patern.test(profession.value.trim())
    )
     {

        erreur6.textContent = "Veuillez entrer une profession valide.";
        formula.style.display = "block";
        profession.style.borderStyle = "solid";
        profession.style.borderColor = "red";

        return;
    }

    else {

        let dateNaissance = dateDeNaissance.value.trim();
        let lieuNaissance = villeDeNaissance.value.trim();
        let professionValue = profession.value.trim();

        let formData = {

            nom: nom,
            prenom: prenom,
            email: email,
            numero: numero,
            valueFavorite: valueFavorite,
            ville: villeResidence,
            dateNaissance: dateNaissance,
            lieuNaissance: lieuNaissance,
            profession: professionValue,
            photo: photoSelectionnee,
        };

        formula.style.display = "none";

        contacts.push(formData);

        localStorage.setItem("contacts", JSON.stringify(contacts));

        pageActuelle = 1;
        afficherContacts();

        formulaire.reset();

        let confirmation = document.getElementById("confirmation")

        confirmation.style.display = "flex";

        setTimeout(function () {
            confirmation.style.display = "none";
        }, 2000);
    }

});


function afficherContacts(liste = contacts) {

    listeContacts.innerHTML = "";

    let nombrePages = calculerNombrePages(liste);

    pageActuelle = Math.max(1, Math.min(pageActuelle, nombrePages || 1));
    let debut = (pageActuelle - 1) * contactsParPage;
    let fin = debut + contactsParPage;


    let contactsAfficher = liste.slice(debut, fin);



    contactsAfficher.forEach(contact => {

        // Bloc principal
        const bloc = document.createElement("div");
        bloc.className = "contact";

        // Photo
        const image = document.createElement("img");
        image.src = contact.photo || "exemple.png";
        image.alt = "Photo du contact";
        image.className = "photo-contact";

        // Informations
        const informations = document.createElement("div");
        informations.className = "infos-contact";

        // Nom et prénom
        const nom = document.createElement("h4");
        nom.textContent = `${contact.nom} ${contact.prenom}`;

        // Email
        const ligneEmail = document.createElement("div");
        ligneEmail.className = "ligne-contact";

        const emailIcon = document.createElement("img");
        emailIcon.src = "courrier.png";
        emailIcon.alt = "Email";

        const email = document.createElement("p");
        email.textContent = contact.email;

        ligneEmail.append(emailIcon, email);

        // Téléphone
        const ligneTelephone = document.createElement("div");
        ligneTelephone.className = "ligne-contact";

        const phoneIcon = document.createElement("img");
        phoneIcon.src = "telephone.png";
        phoneIcon.alt = "Téléphone";

        const telephone = document.createElement("p");
        telephone.textContent = contact.numero;

        ligneTelephone.append(phoneIcon, telephone);

        informations.append(nom, ligneEmail, ligneTelephone);

        // Favoris
        const etoile = document.createElement("img");
        etoile.src = "etoile.png";
        etoile.alt = "Favoris";
        etoile.className = "icone-action";

        etoile.style.opacity = contact.valueFavorite ? "1" : "0.3";

        // Bouton modifier
        const boutonEditer = document.createElement("button");
        boutonEditer.type = "button";
        boutonEditer.className = "bouton-editer";
        boutonEditer.title = "Modifier le contact";

        const stylo = document.createElement("img");
        stylo.src = "stylo.png";
        stylo.alt = "Modifier";

        boutonEditer.addEventListener("click", function() {

            indexContactAModifier = contacts.indexOf(contact);

            modifierNom.value = contact.nom;
            modifierPrenom.value = contact.prenom;
            modifierEmail.value = contact.email;
            modifierNumero.value = contact.numero;

            villeModifier.value = contact.ville || "";
            professionModifier.value = contact.profession || "";
            dateNaissanceModifier.value = contact.dateNaissance || "";
            lieuNaissanceModifier.value = contact.lieuNaissance || "";

            fenetreModification.style.display = "flex";

        });

        boutonEditer.append(stylo);

        // Bouton supprimer
        const boutonSupprimer = document.createElement("button");
        boutonSupprimer.type = "button";
        boutonSupprimer.className = "bouton-supprimer";
        boutonSupprimer.title = "Supprimer le contact";

        const poubelle = document.createElement("img");
        poubelle.src = "supprimer.png";
        poubelle.alt = "Supprimer";

        boutonSupprimer.appendChild(poubelle);

        boutonSupprimer.addEventListener("click", function() {

            contactASupprimer = contact;

            suppressionVerifier.style.display = "flex";

        });

        // Assemblage du contact
        bloc.append(
            image,
            informations,
            etoile,
            boutonEditer,
            boutonSupprimer
        );

        listeContacts.appendChild(bloc);

    });

    afficherPagination(liste);

}


let photoSelectionnee = "";

supressionFormulaire.addEventListener("submit", function(event) {

    event.preventDefault();

    contacts = contacts.filter(c => c !== contactASupprimer);

    localStorage.setItem("contacts", JSON.stringify(contacts));

    suppressionVerifier.style.display = "none";

    contactASupprimer = null;

    pageActuelle = 1;
    afficherContacts();

});

annulerSuppression.addEventListener("click", function() {

    suppressionVerifier.style.display = "none";

    contactASupprimer = null;

});



formModification.addEventListener("submit", function(event) {

    event.preventDefault();

    if (indexContactAModifier === null) {
        return;
    }

    // Modification des informations du contact
    contacts[indexContactAModifier].nom = modifierNom.value.trim();
    contacts[indexContactAModifier].prenom = modifierPrenom.value.trim();
    contacts[indexContactAModifier].email = modifierEmail.value.trim();
    contacts[indexContactAModifier].numero = modifierNumero.value.trim();

    contacts[indexContactAModifier].dateNaissance = dateNaissanceModifier.value;
    contacts[indexContactAModifier].lieuNaissance = lieuNaissanceModifier.value.trim();
    contacts[indexContactAModifier].ville = villeModifier.value.trim();
    contacts[indexContactAModifier].profession = professionModifier.value.trim();

    // Modification facultative de la photo
    if (photoSelectionnee !== "") {
        contacts[indexContactAModifier].photo = photoSelectionnee;
    }

    // Sauvegarde
    localStorage.setItem("contacts", JSON.stringify(contacts));

    afficherContacts();

    fenetreModification.style.display = "none";

    formModification.reset();

    photoSelectionnee = "";

    indexContactAModifier = null;

});



annulerModification.addEventListener("click", function() {

    fenetreModification.style.display = "none";

    formModification.reset();

    indexContactAModifier = null;

});



function calculerNombrePages(liste = contacts) {

    return Math.ceil(liste.length / contactsParPage);

}

function afficherPagination(liste = contacts) {

    pagination.innerHTML = "";

    let nombrePages = calculerNombrePages(liste);

    for (let i = 1; i <= nombrePages; i++) {

        let bouton = document.createElement("button");
        bouton.style.margin = "08px";
        bouton.style.padding = "08px";
        bouton.style.borderRadius = "08px";

        bouton.textContent = i;

        if (i === pageActuelle) {
            bouton.classList.add("active");
        }

        bouton.addEventListener("click", function() {

            pageActuelle = i;

            afficherContacts(liste);

        });

        pagination.appendChild(bouton);

    }

}

function lancerRecherche() {

    let searchTerm = searchInput.value.trim().toLowerCase();

    let filteredContacts = contacts.filter(contact => {

        return (
            contact.nom.toLowerCase().includes(searchTerm) ||
            contact.prenom.toLowerCase().includes(searchTerm) ||
            contact.email.toLowerCase().includes(searchTerm) ||
            contact.numero.includes(searchTerm)
        );

    });

    pageActuelle = 1;

    afficherContacts(filteredContacts);

}

searchButton.addEventListener("click", lancerRecherche);

searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        lancerRecherche();

    }

});



AddContacts.addEventListener("click", function() {

    formula.style.display = "block";

});

boutonFermer.addEventListener("click", function() {

    formula.style.display = "none";

});




boutonFavoris.addEventListener("click", function() {

    let favoris = contacts.filter(contact => contact.valueFavorite === true);

    boutonFavoris.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";
    boutonFavoris.style.transform = "translate(-5px) scale(1.02)";

    TousContacts.style.boxShadow = "none";

    contactsLigne.style.color = "rgba(255, 255, 255, 0.7)";
    contactsFavoris.style.color = "white";

    TousContacts.style.background = "#010147FF";
    boutonFavoris.style.background = "rgb(28 89 149 / 0.45)";

    pageActuelle = 1;

    afficherContacts(favoris);

});



TousContacts.addEventListener("click", function() {

    TousContacts.style.boxShadow = "0 0 10px 2px rgb(255 255 255 / 0.74)";
    boutonFavoris.style.boxShadow = "none";

    contactsLigne.style.color = "white";
    contactsFavoris.style.color = "rgba(255, 255, 255, 0.7)";

    TousContacts.style.background = "rgb(28 89 149 / 0.45)";
    boutonFavoris.style.background = "#010147FF";

    pageActuelle = 1;

    afficherContacts(contacts);

});

afficherContacts();


let ouvrirFenetrePhoto = document.getElementById("ouvrirFenetrePhoto");
let photoProfil = document.getElementById("photoProfil");

ouvrirFenetrePhoto.addEventListener("click", function() {
    photoProfil.style.display = "flex";
});

let inputPhoto = document.getElementById("Image");
let apercuPhoto = document.getElementById("apercuPhoto");
let confirmerPhoto=document.getElementById("confirmerPhoto")
let annulerPhoto=document.getElementById("annulerPhoto");

apercuPhoto.addEventListener("click", function() {
    inputPhoto.click();
});


inputPhoto.addEventListener("change", function() {

    let fichier = inputPhoto.files[0];

    if (fichier) {

        let lecteur = new FileReader();

        lecteur.onload = function() {

            photoSelectionnee = lecteur.result;
            apercuPhoto.src = photoSelectionnee;

        };

        lecteur.readAsDataURL(fichier);
    }

});

annulerPhoto.addEventListener("click", function() {
    photoProfil.style.display = "none";
})

confirmerPhoto.addEventListener("click", function() {

    if (photoSelectionnee !== "") {

        if (indexContactAModifier !== null) {

            // Modification d'un contact existant
            contacts[indexContactAModifier].photo = photoSelectionnee;

        }

    }

    photoProfil.style.display = "none";

});