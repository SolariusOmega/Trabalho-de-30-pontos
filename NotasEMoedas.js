let valor = 80;
valor += 0.0001;
const notas = [100, 50, 20, 10, 5, 2];
const moedas = [1, 0.50, 0.25, 0.10, 0.05, 0.01];
console.log("NOTAS:");
for (let nota of notas) {
    let qtd = Math.floor(valor / nota);
    console.log(`${qtd} nota(s) de R$ ${nota.toFixed(2)}`);
    valor %= nota;
}

console.log("MOEDAS:");
for (let moeda of moedas) {
    let qtd = Math.floor(valor / moeda);
    console.log(`${qtd} moeda(s) de R$ ${moeda.toFixed(2)}`);
    valor = (valor % moeda);
}