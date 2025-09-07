// // Pega o elemento do visor

// var visor = document.getElementById("visor");

// // quando uma tecla for pressionada, seu valor vai pro visor
// function adicionar(tecla){
//     visor.value = visor.value + tecla;
// }

// // Quando o "c" for pressionado limpa o visor
// function limpezatotal(){
//     visor.value = "";
//     alert("Apagando...");
// }


// // quando o "=" for pressionado calcula
// function calcular () {
//     visor.value = eval(visor.value);
// }

// function media(){
//     let lista = [15,20,2];
//     let valor1 =  15;
//     let valor2 = 20;
//     let valor3 = 2;
//     let resultado = ((valor1+valor2+valor3)/3)
//     console.log( resultado );

// }

const { log } = require('console');
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});




function mediaLista() {
    let lista = [15, 20, 2];
    let resultado = ((lista[0] + lista[1] + lista[2]) / 3);
    console.log(resultado);

}


function mediaFor() {

    let divisor = 0;
    let lista = [];
    let resultado = 0;

    rl.question('Quantos números?', (numero) => {
        divisor = numero;
        let cont = 0;
        console.log(`Digite o Número ${cont + 1}:`);
        rl.on('line', (numero) => { 
            
            lista.push(+numero);
            // rl.close();
            cont++;
            if (cont < divisor) {
                console.log(`Digite o Número ${cont + 1}:`);
            }
            else {

                for (let j = 0; j < lista.length; j++) {
                    const element = lista[j];
                    resultado += element;
                }
                console.log(resultado / divisor);
                rl.close();
            }

        });
    });

}

mediaFor();
// media();
