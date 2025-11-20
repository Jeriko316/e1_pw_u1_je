 var formulario = document.getElementById("formulario");
var tablaBody = document.getElementById("tablaBody");

    formulario.addEventListener("submit", function(e) {
        e.preventDefault();

        var provincia = document.getElementById("provincia").value;
        var canton = document.getElementById("canton").value;

       
        var fila = document.createElement("tr");

        var celda1 = document.createElement("td");
        celda1.textContent = provincia;

        var celda2 = document.createElement("td");
        celda2.textContent = canton;

        fila.appendChild(celda1);
        fila.appendChild(celda2);

        tablaBody.appendChild(fila);

       
        formulario.reset();
    });