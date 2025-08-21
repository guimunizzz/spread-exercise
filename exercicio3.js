// Função Anonima: nao possuem nome especifico

// const multiplicar = function(valor1, valor2) {
//   return valor1 * valor2;
// }

// console.log(multiplicar(4,5));


const numeros = [1, 2, 3, 10, 12, 25, 7]

const maiorNumero = function(...numeros) {
  let maximo = Math.max(...numeros)
  return maximo;
}

console.log(maiorNumero(...numeros))