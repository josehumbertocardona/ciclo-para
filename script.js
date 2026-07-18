function iniciar() {
    let seguir = 1;
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    while (seguir === 1) {

        let producto = prompt("ingrese un producto");

        if (producto === null) {
            break;
        }

        // CORREGIDO: Se cambiaron las comillas simples por comillas invertidas (backticks)
        resultado.innerHTML += `<p>producto: <strong>${producto}</strong></p>`;

        seguir = Number(prompt("1 para seguir \n2 para salir"));

        while (seguir !== 1 && seguir !== 2) {
            seguir = Number(prompt("opcion invalida.\n1 para seguir\n2 para salir"));
        } // CORREGIDO: Esta llave cierra el while de la opción inválida
    } // CORREGIDO: Esta llave ahora cierra correctamente tu while principal

    // CORREGIDO: Esta línea ya no queda huérfana, está dentro de la función iniciar()
    resultado.innerHTML += "<h3>fue un placer.vuelva pronto.</h3>";
} // CORREGIDO: Esta llave cierra la función iniciar()


//function iniciar() {
   // let seguir = 1;
  //  let resultado = document.getElementById("resultado");
  //  resultado.innerHTML = "";

  //  while (seguir === 1 ) {

   //     let producto = prompt("ingrese un producto");

 //   if (producto === null) {
  //      break;
   // }

   // resultado.innerHTML += '<p>producto: <strong>${producto}</strong></p>' ;

   // seguir = Number(prompt("1 para seguir\n2 para salir"));

   // while (seguir !== 1 && seguir !== 2) {
   // seguir = Number(prompt("opcion invalida.\n1 para seguir\n2 para salir"));
//}
 //   }
//resultado.innerHTML += "<h3>fue un placer.vuelva pronto.</h3>";
//}//


