// insere as notas dos atletas
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

// ordena as notas de cada atleta em ordem crescente
atletas.forEach(atleta => {
    atleta.notas.sort((a, b) => a - b);
});
console.log(atletas);

// remove a maior e a menor nota de cada atleta
atletas.forEach(atleta => {
    atleta.notas.pop(); // remove a maior nota
    atleta.notas.shift(); // remove a menor nota
});
console.log(atletas);

// calcula a média das notas restantes de cada atleta
atletas.forEach(atleta => {
    let soma = atleta.notas.reduce((acc, nota) => acc + nota, 0);
    atleta.media = (soma / atleta.notas.length);
});
console.log(atletas);
