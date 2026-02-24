// =======================================================
// 6️⃣ Arreglos y forEach – Inventario
// Crea un arreglo de armas (string) y un arreglo de puntos de vida (number).
// Recorre ambos con forEach() y muéstralos.
// =======================================================

let armas: string[] = ["Espada", "Arco", "Bastón"];
let puntosVida: number[] = [100, 80, 60];

armas.forEach(arma => {
    console.log("Arma:", arma);
});

puntosVida.forEach(vida => {
    console.log("Vida:", vida);
});