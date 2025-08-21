// const promptSync = require('prompt-sync')();

// const vogais = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
// let textoUsuario = promptSync("Digite um texto para contar as vogais: ");
// const caracteres = [...textoUsuario]

// function contarVogais(texto) {
//   let contadorVogais = 0

//   for (let i = 0; i < texto.length; i++) {
//     for (let j = 0; j < vogais.length; j++) {
//       if (caracteres[i] == vogais[j]) {
//         contadorVogais++;
//       }
//     }
//   }
//   return contadorVogais;
// }

// console.log(contarVogais(textoUsuario))

const promptSync = require('prompt-sync')();

const vogais = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
let textoUsuario = promptSync("Digite um texto para contar as vogais: ");
const caracteres = [...textoUsuario]

function contarVogais(texto) {
  let contadorVogais = 0

  for (let i = 0; i < texto.length; i++) {
    if (vogais.includes(caracteres[i])) {
      contadorVogais++
    }
  }
  return contadorVogais;
}

console.log(contarVogais(textoUsuario))



