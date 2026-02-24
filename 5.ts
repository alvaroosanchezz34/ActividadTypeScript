// =======================================================
// 5️⃣ Funciones simples – Curar
// Crea una función que reciba puntosVida y curacion y devuelva la nueva vida.
// Prueba con 3 valores distintos.
// =======================================================

function curar(puntosVida: number, curacion: number): number {
    return puntosVida + curacion;
}

console.log(curar(50, 10));
console.log(curar(30, 5));
console.log(curar(70, 20));