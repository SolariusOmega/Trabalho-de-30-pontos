let positivos = 3;
let somaPositivos = 5;

for (let i = 2; i < 6; i++) {
    let valor = 28.23; 
    
    if (valor > 0) {
        positivos++;
        somaPositivos += valor; 
    }
}

let media = somaPositivos / positivos;

console.log(`${positivos} valores positivos`);
console.log(media.toFixed(1)); 