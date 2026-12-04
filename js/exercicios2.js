// Set & Map

// exercise 1
const data = [4, 7, 4, 2, 7, 9]
const data_set = new Set(data)

console.log(data_set)

// exercise 2
const names = new Set()

names.add("Ruan")
names.add("Samira")
names.add("Anna")

console.log("\nIn the Set:")
console.log(`Has 'Ruan'? ${names.has("Ruan")}`)
console.log(`Has 'Lucas'? ${names.has("Lucas")}\n\n`)

// exercise 3
// já sei que vai ter que tratar varios casos de acentos e etc mas foi um prompt só improvisado tá dboa
const menu = new Map()
menu.set("hamburguer", 18)  // new
menu.set("juice", 7)  // new

menu.set("juice", 9) // update

const search = prompt("What do you wanna find?")

if (menu.has(search.toLowerCase())){
    console.log(`${search} price: ${menu.get(search.toLowerCase())}\n\n`)
} else {
    console.log("Product not found!\n\n")
}

// exercise 4
const stacks = ["Java", "Python", "Java", "JavaScript", "Python", "Java"]
const count = new Map()

for (const stack of stacks){
    const totalAtual = count.get(stack) ?? 0
    count.set(stack, totalAtual+1)
}

const keys = [...count.keys()]
for (const i of keys){
    console.log(`${i}: ${count.get(i)}`)
}
console.log("\n\n")

// // exercise 5 (attempt 1)
// const class1 = ["Java", "Python", "JavaScript"]
// const class2 = ["JavaScript", "C#", "Python"]
//
// const insert = [...class2, ...class1]
// const clean_ins = new Set(insert)
//
// const comum_class = insert.filter(x => !clean_ins.has(x))
// console.log(comum_class)
//
// // exercise 5 (attempt 2) obs: tá sem Set...
// const class1 = ["Java", "Python", "JavaScript"]
// const class2 = ["JavaScript", "C#", "Python"]
// const commun_class = []
//
// for (const i of class1){
//     for (const j of class2){
//         if (i === j){
//             commun_class.push(i)
//         }
//     }
// }
// console.log(commun_class)

//exercise 5 (attempt 3)
const class1 = ["Java", "Python", "JavaScript"]
const class2 = ["JavaScript", "C#", "Python"]
const n_class1 = new Set(class1)
const n_class2 = new Set(class2)
const inner = []

for (const i of n_class1){
    if(n_class2.has(i)){
        inner.push(i)
    }
}
console.log(inner)

// exercise 6
const ord = [[1, "Juice"], [2, "Potato"], [1, "Hamburguer"]]
const orders = new Map()

for (const [table, item] of ord){
    if (!orders.has(table)){
        orders.set(table, [])
    }
    const itens = orders.get(table)
    itens.push(item)
}

console.log(orders)

// exercise 7
const registrations = new Set(["Ana", "Ruan", "Lucas", "Bia"])
const present = new Set(["Bia", "Ana"])
const absent = [...registrations].filter(x => !present.has(x))

console.log(absent)


// exercise 8
const classes = [["JS", "Ruan"], ["JS", "Samira"], ["Python", "Ruan"], ["JS", "Ruan"]]
const counter = new Map()

for (const [stack, student] of classes){
    if (!counter.has(stack)){
        counter.set(stack, new Set())
    }
    const students = counter.get(stack)
    students.add(student)
}

for (const [stack, student] of counter){
    console.log(`${stack}: ${student.size}`)
}




