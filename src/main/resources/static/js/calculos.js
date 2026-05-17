
function actualizarBoton() {
    const opcion = document.getElementById('opcionSelect').value;
    const boton = document.getElementById('accionBtn');

    if (opcion === 'primo' || opcion === 'par') {
        boton.innerText = 'Verificar';
    } else {
        boton.innerText = 'Calcular';
    }
}


function ejecutarOperacion() {
    const inputValor = document.getElementById('numeroInput').value;
    const opcion = document.getElementById('opcionSelect').value;
    const textoResultado = document.getElementById('resultadoTexto');

    if (inputValor === "" || isNaN(inputValor)) {
        textoResultado.innerText = "Resultado: Ingrese un número válido";
        return;
    }

    const numero = parseInt(inputValor);

    if (numero < 0 && opcion !== 'par') {
        textoResultado.innerText = "Resultado: Use números positivos";
        return;
    }

    let resultadoFinal = "";

    switch(opcion) {

        case 'primo':
            if (numero <= 1) {
                resultadoFinal = "No es primo";
            } else {
                let esPrimo = true;
                for (let i = 2; i <= numero / 2; i++) {
                    if (numero % i === 0) {
                        esPrimo = false;
                        break;
                    }
                }
                resultadoFinal = esPrimo ? "Sí es primo" : "No es primo";
            }
            break;

        case 'par':
            if (numero % 2 === 0) {
                resultadoFinal = "Sí es par";
            } else {
                resultadoFinal = "No es par";
            }
            break;

        case 'factorial':
            let factorial = 1;
            for (let i = 1; i <= numero; i++) {
                factorial *= i;
            }
            resultadoFinal = factorial;
            break;

        case 'sumapares':
            let sumaPares = 0;
            for (let i = 1; i <= numero; i++) {
                if (i % 2 === 0) {
                    sumaPares += i;
                }
            }
            resultadoFinal = sumaPares;
            break;

        case 'sumaimpares':
            let sumaImpares = 0;
            for (let i = 1; i <= numero; i++) {
                if (i % 2 !== 0) {
                    sumaImpares += i;
                }
            }
            resultadoFinal = sumaImpares;
            break;

        default:
            resultadoFinal = "Operación no válida";
    }

    textoResultado.innerText = "Resultado: " + resultadoFinal;
}