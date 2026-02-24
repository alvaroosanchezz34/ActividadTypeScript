// =======================================================
// 8️⃣ Interfaces – Personaje
// Define una interfaz Personaje con nombre, nivel y salud.
// Crea un objeto que implemente esta interfaz.
// =======================================================

interface Personaje {
    nombre: string;
    nivel: number;
    salud: number;
}

let personaje1: Personaje = {
    nombre: "Arthas",
    nivel: 10,
    salud: 150
};