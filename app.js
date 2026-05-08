"use strict";
var Genero;

(function (Genero) {
    Genero["Romantica"] = "Romantica";
    Genero["Comedia"] = "Comedia";
    Genero["Suspenso"] = "Supenso";
    Genero["Biografica"] = "Biografica";
})(Genero || (Genero = {}));

var País;
(function (País) {
    País["USA"] = "Estados Unidos";
    País["UK"] = "Inglaterra";
    País["SouthKorea"] = "Corea del Sur";
    País["Mexico"] = "Mexico";
})(País || (País = {}));

////PRIMERA PELICULA///
let pelicula1 = {
    nombre: "Amarte duele",
    genero: Genero.Romantica,
    pais: País.Mexico,
};
////SEGUNDA PELICULA ///
let pelicula2 = {
    nombre: "Orgullo y Prejuicio",
    genero: Genero.Comedia,
    pais: País.UK,
};
////TERCERA PELICULA ///
let pelicula3 = {
    nombre: "Estacion Zombie",
    genero: Genero.Suspenso,
    pais: País.SouthKorea,
};
////CUARTA PELICULA ///
let pelicula4 = {
    nombre: "Michael",
    genero: Genero.Biografica,
    pais: País.USA,
};

console.log("--- Listado de Películas ---");
console.log("--- PELÍCULA 1 ---");
console.log("Nombre:", pelicula1.nombre);
console.log("Genero:", pelicula1.genero);
console.log("País:", pelicula1.pais);

console.log("--- PELÍCULA 2 ---");
console.log("Nombre:", pelicula2.nombre);
console.log("Genero:", pelicula2.genero);
console.log("País:", pelicula2.pais);

console.log("--- PELÍCULA 3 ---");
console.log("Nombre:", pelicula3.nombre);
console.log("Genero:", pelicula3.genero);
console.log("País:", pelicula3.pais);

console.log("--- PELÍCULA 4 ---");
console.log("Nombre:", pelicula4.nombre);
console.log("Genero:", pelicula4.genero);
console.log("País:", pelicula4.pais);
