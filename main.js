let opcion;
do {
    opcion = prompt("-----Hola bienvenido!!-----\n\n Selecciona una opcion\n\n 1. Adivina el número \n 2. Piedra Papel o Tijera \n 3. Salir\n");
    switch (opcion) {

        case '1':
            adivina_numero();
            break;
        case '2':
            piedra_papel_tijera();
            break;
        case '3':
            alert("Hasta la vista Baby")
            break;
    }

} while (opcion != '3');


function adivina_numero() {
    let numero_ganador = Math.floor(Math.random() * 10) + 1;
    let chances = 3;
    let adivinando = false;
    do {
        let numero_usuario = parseInt(prompt("Elegi un numero del 1 al 10, tenes " + chances + " chances"));

        if (isNaN(numero_usuario) || numero_usuario > 10 || numero_usuario <= 0) {
            alert("Por favor, ingresa un número válido.");
            continue;
        }

        if (numero_usuario == numero_ganador) {
            alert("Felcitaciones! Acertaste el número!");
            let adivinando = true;
            return 0; //el break no funciona, tuve que usar return
        }
        else {
            alert("Error, ese no es el numero!");
            chances--;
            alert("te quedan " + chances + " chances");
            console.log(numero_ganador);  // para verificar solo por consola, cual es el número 


        }
    } while (chances > 0);

    if (!adivinando) {
        alert("PERDISTE!!!. El numero era el " + numero_ganador);
    }

}

function piedra_papel_tijera() {

    let victorias_usuario = 0;
    let victorias_cpu = 0;
    let partidas = 0;

    do {
        const opciones = ["piedra", "papel", "tijera"];
        let eleccion_computadora = opciones[Math.floor(Math.random() * 3)];
        let eleccion = parseInt(prompt(("Jugemos! \n Elige 1. Piedra, 2. Papel o 3. Tijera\n")));
        let eleccion_usuario = opciones[eleccion];

        if (isNaN(eleccion) || eleccion > 3 || eleccion <= 0) {
            alert("Por favor, ingresa un número válido.");
            continue;
        }

        if (eleccion_usuario === eleccion_computadora) {
            alert("Es un Empate");
            partidas++;
        }
        else if ((eleccion_usuario === "piedra" && eleccion_computadora === "tijera") ||
            (eleccion_usuario === "papel" && eleccion_computadora === "piedra") ||
            (eleccion_usuario === "tijera" && eleccion_computadora === "papel")) {
            // Gana el usuario
            alert("¡Ganaste!\n");
            partidas++;
            victorias_usuario++;
        }
        else {
            // gana la CPU
            alert("¡Perdiste!\n");
            partidas++;
            victorias_cpu++;
        }

    } while (partidas < 3)

    if (victorias_usuario > victorias_cpu) {
        alert("Ganaste el Torneo!\n Marcador \n Tu " + victorias_usuario + " a " + victorias_cpu + " CPU\n");

    }
    else if (victorias_usuario === victorias_cpu) {
        alert("Es un empate!!\n Marcador \n Tu " + victorias_usuario + " a " + victorias_cpu + " CPU\n");

    }
    else {
        alert("Perdiste el Torneo!\n Marcador \n Tu " + victorias_usuario + " a " + victorias_cpu + " CPU\n");

    }

}
