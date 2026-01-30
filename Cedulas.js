let valor = 85;
console.log(valor); 

const notas = [100, 50, 20, 10, 5, 2, 1];

for (let nota of notas) {
    let qtdNotas = Math.floor(valor / nota);
    console.log(`${qtdNotas} nota(s) de R$ ${nota},00`);
    valor %= nota;
}