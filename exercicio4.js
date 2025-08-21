// Função Anonima: nao possuem nome especifico

// const multiplicar = function(valor1, valor2) {
//   return valor1 * valor2;
// }

// console.log(multiplicar(4,5));

const numeros = [1, 2, 3, 4, 5];

const somaQuadrados = function(...valores) {
  let result = 0;
  for (let i = 0; i < valores.length; i++) {
    result = (numeros[i] * numeros[i]) + result;
  }
  return result;
}

console.log(dobrar(...numeros))