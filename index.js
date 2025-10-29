const prompt = require("prompt-sync")();
// PUNTO 1 Variables y Tipos de Datos
// Ejercicio 1
let nombre = "sebastian";
let edad = 22;
let esEstudiante = true;

// Ejercicio 2
let sinValor;
let valorNulo = null;

// PUNTO 2 Ingreso de Datos por Teclado
// Ejercicio 1
let añoDeNacimiento = prompt("Escriba su año de nacimiento");
let añoActual = 2025;
edad = añoActual - añoDeNacimiento;
console.log(edad);

// Ejercicio 2
let num1 = +prompt("Digite el primer número");
let num2 = +prompt("Digite el primer número");
suma = num1 + num2;
console.log("La suma de los dos números es: ",suma);

// PUNTO 3 Condicional if
// Ejercicio 1
let edads = +prompt("Digite su edad: ");
if (edads >= 18){
    console.log("Puedes entrar");
}   else{
        console.log("No puedes entrar")
    }

// Ejercicio 2
let numero = +prompt("Digite el numero: ");
if (numero > 0){
    console.log("Es positivo")
}   else if (numero === 0){
        console.log("Es cero")
}   else{
        console.log("Es negativo")
}

// PUNTO 4 Bucle while
// Ejercicio 1
let count = 1;
let hasta = +prompt("Digite hasta que numero desea el conmtador: ");
while(count <= hasta){
    console.log(count)
    count ++;
}

// Ejercicio 2
let contraseña = 1234;
let contra = null;
while(contraseña != contra){
    let contra = +prompt("Digite su contraseña: ");
    if (contra === contraseña){
        console.log("Contraseña correcta");
        break
    }   else{
        console.log("Contraseña incorrecta");
    }
}

// PUNTO 5 Bucle for
// Ejercicio 1
for (let i = 1; i <= 10; i++){
    console.log(i);
}

// Ejercicio 2
let nume = +prompt("Digite el numero del cual desea la tabla de multiplicar");
for (let i = 1; i <= 10; i++){
    multiplicacion = nume * i;
    console.log(i,"*",nume,"=",multiplicacion);
}