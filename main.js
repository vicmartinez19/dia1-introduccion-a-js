// este es un comentario en javascript

// Tipos de datos

//number: enteros o decimales
let edad = 24;
let precio = 199.99;

console.log("number:");
console.log(edad);
console.log(precio);
console.log(typeof edad);
console.log(typeof precio);

//String (Texto)
let nombre = 'Victor';
let saludo = 'Hola mundo';
console.log("Tipo de dato String[]");
console.log(nombre);
console.log(saludo);
console.log(typeof nombre);
console.log(typeof saludo);

// Boolean (Verdadero y falso)
let esMayorDeEdad = true;
let tienePermiso = false;
console.log("Tipo de dato Boolean;");
console.log(esMayorDeEdad);
console.log(tienePermiso);
console.log(typeof esMayorDeEdad);

// Undefined (variable declarada sin valor)
let telefono;
console.log("Tipo de dato Undefined");
console.log(telefono);
console.log(typeof telefono);

// Null (valor intencionalmente vacio)
console.log("Tipo de dato Null");
let direccion = null;
console.log(direccion);
console.log(typeof direccion);
// Sale object porque es un error historico que no se corriguio 

// Object (estructura de datos con propiedades)
let persona = {
    nombre: 'Diego',
    edad: '22',
    ciudad: 'CDMX'
};
console.log("Tipo de dato Object");
console.log(typeof persona);
console.log(persona);

//Symbol(identificador unico)
let id = Symbol("id");
console.log("Tipo de datos Symbol:");
console.log(id);
console.log(typeof id);

/* Se pone ; al final de cada linea de codigo 
por buenas practicas y evitar errores */

let a = "pera";
let fruta = "mango";// Usar nombre descriptivos para las variables