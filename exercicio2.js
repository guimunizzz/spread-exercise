// Função Anonima: nao possuem nome especifico

// const multiplicar = function(valor1, valor2) {
//   return valor1 * valor2;
// }

// console.log(multiplicar(4,5));

const numeros = [1, 2, 3, 4, 5];
const numerosDobro = [];

const dobrar = function(...valores) {
  for (let i = 0; i < valores.length; i++) {
    numerosDobro.push(valores[i] * 2)
  }
  return numerosDobro;
}

console.log(dobrar(...numeros))