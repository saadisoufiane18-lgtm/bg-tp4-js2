"use strict"; // mode strict (vu dans le slide 51, ch.4 JavaScript)

// tableau d'objets qui contient les personnes (vu dans le slide 40, ch.4 JavaScript)
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

// nombre de lignes du tableau (variable avec let, vu dans le slide 51, ch.4 JavaScript)
let lignes = 0;

// somme des points
let total_points = 0;

// ajoute une ligne à la fin du tableau (manipulation du DOM, vu dans le slide 105, ch.4 JavaScript)
function doInsertRowTable(num, nom, prenom, points) {
    // récupérer le tableau par son id (vu dans le slide 62, ch.4 JavaScript)
    const table = document.getElementById("table");

    // créer les nouveaux éléments avec createElement (vu dans le slide 105, ch.4 JavaScript)
    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    // remplir les cellules avec innerText (vu dans le slide 90, ch.4 JavaScript)
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    const chk = document.createElement("input");
    chk.setAttribute("type", "checkbox");
    col5.append(chk);

    // ajouter les classes CSS avec setAttribute (vu dans le slide 107, ch.4 JavaScript)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // append ajoute les éléments enfants (vu dans le slide 98, ch.4 JavaScript)
    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

// calcule le numéro, insère la ligne et met à jour le résumé
function doInsert(nom, prenom, points) {
    lignes++; // incrémentation (vu dans le slide 41, ch.4 JavaScript)
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
    total_points += points;
    update_summary();
}

// met à jour la barre de résumé avec innerText (vu dans le slide 90, ch.4 JavaScript)
function update_summary() {
    const p1 = document.getElementById("p1");
    const p3 = document.getElementById("p3");
    p1.innerText = lignes + " ligne(s)";
    p3.innerText = "Total point(s)= " + total_points;
    update_average();
}

// remplit le tableau au chargement de la page
function init() {
    // boucle for...of sur le tableau (vu dans le slide 44, ch.4 JavaScript)
    for (const p of persons) {
        doInsert(p.nom, p.prenom, p.points);
    }
}

// lit le formulaire et ajoute une nouvelle personne
function doNewData() {
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    // propriété value d'un champ input (vu dans le slide 93, ch.4 JavaScript)
    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    if (nom == "" || prenom == "" || Number.isNaN(points)) {
        window.alert("Formulaire incomplet !"); // boîte d'alerte (vu dans le slide 116, ch.4 JavaScript)
    } else {
        doInsert(nom, prenom, points);
        persons.push({ nom: nom, prenom: prenom, points: points }); // push (vu dans le slide 38, ch.4 JavaScript)

        searchPerson(); // garder le filtre de recherche

        // vider les champs
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

// supprime les lignes sélectionnées
function deleteRow() {
    // 1) tableau vide
    if (lignes == 0) {
        window.alert("Le tableau est vide !");
        return;
    }

    // 2) cases cochées : querySelectorAll avec un sélecteur CSS (vu dans le slide 77, ch.4 JavaScript)
    const table = document.querySelector("#table");
    const checked = table.querySelectorAll(".col_chkbox input:checked");

    // 3) rien n'est coché
    if (checked.length == 0) {
        window.alert("Sélectionnez au moins une ligne !");
        return;
    }

    // 4) confirmation (window.confirm)
    if (!window.confirm("Voulez-vous vraiment supprimer ?")) {
        return;
    }

    // 5) toutes les lignes du tableau (la ligne 0 est l'entête)
    const rows = table.querySelectorAll("tr");

    // 6) parcours à l'envers pour ne pas décaler les indices de persons
    for (let i = rows.length - 1; i > 0; i--) { // boucle for (vu dans le slide 44, ch.4 JavaScript)
        const chk = rows[i].querySelector(".col_chkbox input");
        if (chk.checked) {
            const points = parseInt(rows[i].cells[3].innerText); // 4ème cellule
            total_points -= points;
            lignes--;
            rows[i].remove();         // supprimer du DOM (vu dans le slide 100, ch.4 JavaScript)
            persons.splice(i - 1, 1);
        }
    }

    renumber();

    // 7) message de succès et mise à jour du résumé
    window.alert("Suppression effectuée avec succès !");
    update_summary();
}

// affiche le tableau persons dans la console (vu dans le slide 33, ch.4 JavaScript)
function consoleTableau() {
    console.log(persons);
}

/* ========== 3 fonctions supplémentaires ========== */

// 1) renuméroter la colonne N° après une suppression
function renumber() {
    const cells = document.querySelectorAll("#table td:first-child");
    let num = 1;
    for (const cell of cells) {
        cell.innerText = num;
        num++;
    }
}

// 2) moyenne des points affichée au milieu de la barre de résumé (p2)
function update_average() {
    const p2 = document.getElementById("p2");
    if (lignes == 0) {
        p2.innerText = "";
    } else {
        p2.innerText = "Moyenne= " + (total_points / lignes).toFixed(2);
    }
}

// 3) rechercher une personne par nom ou prénom
function searchPerson() {
    const text = document.getElementById("search").value.toLowerCase();
    const rows = document.querySelectorAll("#table tr");

    for (let i = 1; i < rows.length; i++) {
        const nom = rows[i].cells[1].innerText.toLowerCase();
        const prenom = rows[i].cells[2].innerText.toLowerCase();

        if (nom.includes(text) || prenom.includes(text)) {
            rows[i].style.display = ""; // afficher (propriété style, vu dans le slide 95, ch.4 JavaScript)
        } else {
            rows[i].style.display = "none"; // cacher
            // une ligne cachée ne doit pas rester cochée
            rows[i].querySelector(".col_chkbox input").checked = false;
        }
    }
}

// appel de la fonction au démarrage
init();
