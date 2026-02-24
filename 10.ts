// =======================================================
// 🔟 Enum – Clases de Personaje
// Crea un enum ClasePersonaje con: Guerrero, Mago, Arquero, Sanador.
// Haz una función que reciba un número y retorne el nombre de la clase.
// =======================================================

enum ClasePersonaje {
    Guerrero,
    Mago,
    Arquero,
    Sanador
}

function obtenerClase(numero: number): string {
    return ClasePersonaje[numero];
}

console.log(obtenerClase(0));
console.log(obtenerClase(1));