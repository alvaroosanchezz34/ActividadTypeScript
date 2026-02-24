// =======================================================
// 1️⃣3️⃣ Arreglo de objetos – Batalla
// Crea un arreglo con 4 personajes mezclando Guerrero y Mago.
// Recorre el arreglo y muestra la información de cada uno.
// =======================================================

let personajes: PersonajeJuego[] = [
    new Guerrero("Grom", 8, 180, 40),
    new Mago("Jaina", 9, 120, 200),
    new Guerrero("Varok", 7, 170, 35),
    new Mago("Medivh", 15, 100, 300)
];

personajes.forEach(p => p.mostrarInfo());
