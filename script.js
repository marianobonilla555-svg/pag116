let lista = document.getElementById("lista");

function previsualizarFoto(event) {
    let reader = new FileReader();
    reader.onload = function () {
        let img = document.getElementById("vistaPrevia");
        img.src = reader.result;
        img.style.display = "block";
    }
    reader.readAsDataURL(event.target.files[0]);
}

document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;
    let direccion = document.getElementById("direccion").value;
    let telefono = document.getElementById("telefono").value;
    let email = document.getElementById("email").value;
    let foto = document.getElementById("vistaPrevia").src;

    let item = document.createElement("li");
    item.innerHTML = `
        <strong>${nombre}</strong><br>
        Edad: ${edad}<br>
        Dirección: ${direccion}<br>
        Tel: ${telefono}<br>
        Email: ${email}<br>
        <img src="${foto}" width="80" height="80" style="border-radius:50%;">
    `;

    lista.appendChild(item);

    document.getElementById("formulario").reset();
    document.getElementById("vistaPrevia").style.display = "none";
});