class ejercicios_numeros {
    serieFibonacci(n) {
  let a = 0, b = 1, c=0;
  let arreglo_fibonacci = []
  arreglo_fibonacci.push(a)
  arreglo_fibonacci.push(b)
  for (let i = 3; i <= n; i++) {
    c = a + b;
  arreglo_fibonacci.push(c)
    a = b;
    b = c;
  }
  return arreglo_fibonacci
}
divisores(n){
    let arreglo_divisores = []
    for (let i=1 ; i <= n ; i++){
    if (n % i == 0){
    arreglo_divisores.push(i)
    }
    }
    return arreglo_divisores
}
sumadivisores(arr){
    let suma = 0
    for (let i = 0 ; i < arr.length ; i++){
        suma+= arr[i]
    }
    return suma
}
perfectos(per , num , base1 , base2){
    if (per == num ){
    return base1
    } else if (per !== num){
        return base2
    }
}
primos( div , base1 , base2){
        if (div.length == 2){
        return base1
        } 
        else 
            return base2
    }
    invertir(num){
        let digitos= num + ""
        let invertido = ""
        let digitos_invertidos = 0
        for (let i = digitos.length - 1 ; i >= 0 ; i--){
        invertido +=  digitos[i]
        }
        digitos_invertidos=parseFloat(invertido)
    return digitos_invertidos
    }
    contar(num){
       let digitos = num + ""
       let contador = 0
    for (let i = 0 ; i < digitos.length ; i++){
        contador++
    }
    return contador
    }
factorial(num){
    let factorial = num
    for (let i=num-1 ; i>0 ; i--){
        factorial = factorial * i
    }
    return factorial
}
   sumasucesiva (num , veces){
    let total = 0
    for (let i = 0 ; i < veces ; i++){
        total+=num
    }
    return total
   } 
   restasucesivas (num1 , num2 ){
    let total = num1
    for ( let i = total ; i >= 0 ; i = i - num2){
       total = i 
    }
       return total
   }

    }


function ejercicio_1(){
debugger
let eje = new ejercicios_numeros()
const nume = {numero: 8}
console.log(eje.serieFibonacci(nume.numero))
}
function ejercicio_2(){
debugger
let ejer = new ejercicios_numeros()
const nume = {numero : 12}
console.log(ejer.divisores(nume.numero))
}
function ejercicio_3(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero : 12}
    let divisores = ejer.divisores(nume.numero)
    console.log(ejer.sumadivisores(divisores))
}
function ejercicio_4(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero: 6 , base1 :"Es perfecto" , base2 : "No es perfecto"}
    let divisores = ejer.divisores (nume.numero)
    let perfecto = ejer.sumadivisores(divisores) - nume.numero
    console.log (ejer.perfectos(perfecto , nume.numero , nume.base1 , nume.base2))
}
function ejercicio_5(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = { numero : 1 , base1 : "Es primo" , base2 : "No es primo"}
    let divisores = ejer.divisores (nume.numero)
    console.log (nume.numero)
    console.log (ejer.primos( divisores , nume.base1 , nume.base2))
}
function ejercicio_6(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero : 1234}
    console.log(ejer.invertir(nume.numero))
}
function ejercicio_7(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero : 9876}
    console.log(ejer.contar(nume.numero))
}
function ejercicio_8(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero : 5}
    console.log(ejer.factorial(nume.numero))
}
function ejercicio_9(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero : 3 , veces : 4}
    console.log (ejer.sumaveces(nume.numero , nume.veces))
}
function ejercicio_10(){
    debugger
    let ejer = new ejercicios_numeros()
    const nume = {numero1 : 15 , numero2 : 4 }
    console.log (ejer.restasucesivas(nume.numero1 , nume.numero2))
}
function ejercicio_11(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros = [{numero: 5}, {numero: 8}, {numero : 10}]
    for (let i = 0 ; i < numeros.length ; i++){
    console.log(ejer.serieFibonacci(numeros[i].numero))
    }
}
    function ejercicio_12(){
        debugger
    let ejer = new ejercicios_numeros()
    const numeros = [{numero: 6}, {numero: 10}, {numero : 15}]
    for (let i = 0 ; i < numeros.length ; i++){
    console.log(`Divisores del numero : ${numeros[i].numero}`)
    console.log(ejer.divisores(numeros[i].numero)) 
    }
    }
    function ejercicio_13(){
        debugger
        let ejer = new ejercicios_numeros()
        const numeros = [{"numero": 6}, {"numero": 12}, {"numero": 28}]
        for ( let i = 0 ; i < numeros.length ; i++){
            console.log (`Suma del divisores del numero : ${numeros[i].numero}`)
            let divisores = ejer.divisores(numeros[i].numero)
            console.log (ejer.sumadivisores(divisores))
        }
    }
function ejercicio_14(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros = [{"numero": 6 , base1 :"es perfecto" , base2 : "no es perfecto "}, {"numero": 10 , base1 :"es perfecto" , base2 : "no es perfecto "}, {"numero": 28 , base1 :"es perfecto" , base2 : "no es perfecto "}, {"numero": 30 , base1 :"es perfecto" , base2 : "no es perfecto "}]
    for (let i = 0 ; i < numeros.length ; i++){
        console.log(`El numero ${numeros[i].numero} :`)
let divisores = ejer.divisores (numeros[i].numero)
    let perfecto = ejer.sumadivisores(divisores) - numeros[i].numero
    console.log (ejer.perfectos(perfecto , numeros[i].numero , numeros[i].base1 , numeros[i].base2))
    } 
}
function ejercicio_15(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros =  [{"numero": 5 , base1:" primo" , base2: "no primo"}, {"numero": 6 , base1:" primo" , base2: "no primo"}, {"numero": 7 , base1:" primo" , base2: "no primo"}, {"numero": 8 , base1:" primo" , base2: "no primo"} , {"numero": 11 , base1:" primo" , base2: "no primo"}]
for (let i = 0 ; i < numeros.length ; i++){
    console.log (`El numero ${numeros[i].numero} es : `)
    let divisores = ejer.divisores (numeros[i].numero)
    console.log (ejer.primos( divisores , numeros[i].base1 , numeros[i].base2))
}
}
function ejercicio_16(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros = [{"numero": 123}, {"numero": 456}, {"numero": 780}]
    for (let i = 0 ; i < numeros.length ; i++){
        console.log(`El inverso del  ${numeros[i].numero} es :`)
        console.log(ejer.invertir(numeros[i].numero))
    }
}
function ejercicio_17(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros = [{"numero": 45}, {"numero": 678}, {"numero": 12345}]
    for (let i = 0 ; i < numeros.length ; i++){
        console.log (`La cantidad de digitos del numero ${numeros[i].numero} son :`)
        console.log (ejer.contar(numeros[i].numero))
    }
}
function ejercicio_18(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros = [{"numero": 3}, {"numero": 4}, {"numero": 5}]
        for (let i = 0 ; i < numeros.length ; i++){
console.log (`El factorial del numero ${numeros[i].numero} es : `)
console.log (ejer.factorial(numeros[i].numero))
        }
    }
function ejercicio_19(){
    debugger
    let ejer = new ejercicios_numeros()
    const numeros = [
 {"numero": 2, "veces": 4},
 {"numero": 3, "veces": 4},
 {"numero": 4, "veces": 4}
    ]
    for (let i=0 ; i < numeros.length ; i++){
console.log (ejer.sumasucesiva(numeros[i].numero , numeros[i].veces))
    }
}
function ejercicio_20(){
debugger
    let ejer= new ejercicios_numeros()
    const numeros = [
 {"numero": 15, "numero2": 4},
 {"numero": 22, "numero2": 4},
 {"numero": 30, "numero2": 4}
]
for(i=0 ; i < numeros.length ; i++){
    console.log(ejer.restasucesivas(numeros[i].numero , numeros[i].numero2))
}
}
