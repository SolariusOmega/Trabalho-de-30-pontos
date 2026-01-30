const A = 2;
const B = 3;
const C = 4;

if ((A + B > C) && (A + C > B) && (B + C > A)) {
    const perimetro = A + B + C;
    console.log(`Perimetro = ${perimetro.toFixed(1)}`);
} else {
    
    const area = ((A + B) * C) / 2;
    console.log(`Area = ${area.toFixed(1)}`);
}