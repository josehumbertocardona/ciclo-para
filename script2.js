function iniciar() {
    let seguir = 1;
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    while (seguir === 1) {

        let producto = prompt("ingrese un producto");

        if (producto === null) {
            break;
        }

        // Corregido: Se usan comillas invertidas (backticks) para que funcione ${producto}
        resultado.innerHTML += `<p>producto: <strong>${producto}</strong></p>`;

        seguir = Number(prompt("1 para seguir \n2 para salir"));

        while (seguir !== 1 && seguir !== 2) {
            seguir = Number(prompt("opcion invalida.\n1 para seguir\n2 para salir"));
        }
    } // Aquí cierra correctamente el ciclo while principal

    // Ahora esta línea se ejecuta correctamente al terminar el ciclo
    resultado.innerHTML += "<h3>fue un placer.vuelva pronto.</h3>";
} // Aquí cierra correctamente la función iniciar