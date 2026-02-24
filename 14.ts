// =======================================================
// 1️⃣4️⃣ Funciones genéricas – Loot
// Crea una función genérica que reciba un array de ítems (string o number)
// y retorne el primero. Prueba con armas y pociones.
// =======================================================

function obtenerPrimero<T>(items: T[]): T {
    return items[0];
}

console.log(obtenerPrimero(["Espada", "Arco"]));
console.log(obtenerPrimero([10, 20, 30]));