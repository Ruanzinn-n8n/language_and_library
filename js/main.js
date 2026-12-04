// Const x Let

const x = 10
//x = 5 --> dá erro porque const não aceita ser alterada futuramente!

let y = 10
y = 5 // é aceito

// Strings

const message = "Hello world"

console.log(message.length) // recebe o tamanho da string

// Concatenação de strings
const firstName = "Ruan"
const secName = "Ferraz"

alert("Nome: "+firstName+"\nSobrenome: "+secName)

// Template Strings
console.log(`Meu nome é ${firstName} ${secName}`)

// Métodos upper e lower

console.log(firstName.toUpperCase() + " " + secName.toLowerCase())
console.log(" ")

// String to List
const games = "Minecraft,Rocket League,Roblox,Grand Theft Auto VI"
const games_list = games.split(",")

console.log(games_list)

// tentando inverter um nome

const nome = prompt("Digite seu nome:")
const new_name = nome.toLowerCase().split("").reverse().join("")

console.log(new_name)