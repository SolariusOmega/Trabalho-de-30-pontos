let codigo = 12830;
let quantidade = 192;
let preco = 0;

if (codigo === 1) preco = 4.00;
else if (codigo === 2) preco = 4.50;
else if (codigo === 3) preco = 5.00;
else if (codigo === 4) preco = 2.00;
else if (codigo === 5) preco = 1.50;

const total = preco * quantidade;
console.log(`Total: R$ ${total.toFixed(2)}`);