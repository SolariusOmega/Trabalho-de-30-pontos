let contadorPares = 0;

for (let i = 0; i < 5; i++) {
    let valor = 90;
    
    if (valor % 2 === 0) {
        contadorPares++;
    }
}

console.log(`${contadorPares} valores pares`);