var A = 9;
var B = -5;
var C = 22;

const delta = (B * B) - (4 * A * C);

if (A === 0 || delta < 0) {
    console.log("Impossivel calcular");
} else {
    const R1 = (-B + Math.sqrt(delta)) / (2 * A);
    const R2 = (-B - Math.sqrt(delta)) / (2 * A);
    
    console.log(`R1 = ${R1.toFixed(5)}`);
    console.log(`R2 = ${R2.toFixed(5)}`);
}