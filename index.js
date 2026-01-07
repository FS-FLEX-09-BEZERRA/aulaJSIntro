// Conceito de Variável 

//Redeclaração e Reatribuição
// var nome = "Nayara"

// var nome = "Beatriz"

let nome = "Nayara"

nome = "Beatriz" 

const idade = 18

let sobrenome

sobrenome = "Queiroz"

// Tipos de dados

//Tipo String
const nomeCompleto = "Nayara Queiroz Calenzo";

// Tipo Number
const telefone = 85992268967;

// Tipo Boolean
const dev = true;

//Tipo undefined
let number;

//Tipo null


// function
function mudarVariavel (nome2) {
 let nome = nome2
 return nome
}

console.log(mudarVariavel("Mariana"))
console.log(mudarVariavel("Paulo"))
console.log(mudarVariavel("Carlo"))
console.log(mudarVariavel("João"))
console.log(mudarVariavel(nome))

//object

let usuario = {
  nome: "Pedro",
  email: "pedro@teste.com",
  senha: "123",
  telefone: "85992268967"
}

let categoriaFrutas = {
  citricos: ["Limão", "Laranja", "Acerola"]
}

//array
let frutas = ["Banana", "Maçã", "Mamão"]

//array de objetos

let produtos = [
  {
    id: 1,
    nome: "Tênis",
    categoria: "Calçado",
    numeros: [36,37,38,39]
  }, 
  {
    id: 1,
    nome: "Camisa Gola Polo",
    categoria: "Roupa",
    cores: ["Branco", "Azul"]
  }
]

console.log(produtos[0].numeros[0])  //output: 36

// métodos de entrada 

// nome = prompt("Digite seu nome")

// métodos de saída
alert(nome)

confirm("Deseja receber notificações?")

console.log(nome)


