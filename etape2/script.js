"use strict"; // mode strict (vu dans le slide 51, ch.4 JavaScript)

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
