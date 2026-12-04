// exercise 1
const name = "Ruan"
const city = "Divisa Alegre"

console.log(`My name is ${name} and I live in ${city}\n`)

// exercise 2
const price = 18
const quantity = 3

const total = quantity*price
console.log(`\nTotal value: R$${total}\n`)

// exercise 3
const num = prompt("Even or odd?\nWrite a number:")
if (num === null || num.trim() === ""){
    console.log("Invalid value!")
} else {
    const _num = Number(num)
    if (Number.isInteger(_num)){
        if (_num % 2 === 0){
            console.log("\nEven")
        } else {
            console.log("\nOdd")
        }
    } else {
        console.log("Invalid value!")
    }
}

// exercise 4
const grade = 7.0

if (grade >= 7){
    console.log("Approved")
} else if (grade >= 5){
    console.log("Recovery")
} else {
    console.log("Failed")
}

// exercise 5
const num1 = 9
const num2 = 9
const num3 = 2

let bigger = num1

if (num2 >= num1 && num2 >= num3){
    bigger = num2
} else if (num3 >= num1 && num3 >= num2) {
    bigger = num3
}

console.log(`The biggest is ${bigger}\n\n`)

// exercise 6
const number = 4

var multiplicand = number
for (let i = 1; i <= 10; i++){
    const product = multiplicand*i
    console.log(`${multiplicand}x${i} = ${product}`)
}

// exercise 7
const n = prompt("Write a number: ")

let sum = 0
for (let i = 1; i <= n; i++){
    sum += i;
}
console.log(sum)

// exercise 8
const grades = [6, 8, 4, 10, 7, 5]

let count = 0
for (const grade of grades){
    if (grade >= 7){
        count += 1
    }
}
console.log(`${count} students passed.`)

// exercise 9
const numbers = [-8, -3, -12, -5]
var largest = numbers[0]

for (const num of numbers){
    if (num > largest){
        largest = num
    }
}

console.log(`The biggest is ${largest}\n\n`)

// exercise 10
function calcularMedia(array){
    let sum = 0
    for (const grade of array){
        sum += grade
    }
    const mean = sum/array.length
    return mean;
}

const grades = [7, 8, 9]

console.log(`The mean is ${calcularMedia(grades).toFixed(2)}pts`)