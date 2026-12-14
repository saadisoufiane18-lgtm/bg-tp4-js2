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

        // vider les champs
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

// affiche le tableau persons dans la console (vu dans le slide 33, ch.4 JavaScript)
function consoleTableau() {
    console.log(persons);
}

// appel de la fonction au démarrage
init();
