let totalSegundos = 2000
const horas = Math.floor(totalSegundos / 3600);
totalSegundos %= 3600;
const minutos = Math.floor(totalSegundos / 60);
totalSegundos %= 60;


const segundos = totalSegundos;

console.log(`${horas}:${minutos}:${segundos}`);