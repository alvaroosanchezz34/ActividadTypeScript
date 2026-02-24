// =======================================================
// 9️⃣ Funciones con interfaces – Presentación
// Crea una función que reciba un objeto Personaje y muestre:
// "Soy <nombre>, nivel <nivel>, con <salud> puntos de vida".
// =======================================================

function presentar(personaje: Personaje): void {
    console.log(`Soy ${personaje.nombre}, nivel ${personaje.nivel}, con ${personaje.salud} puntos de vida`);
}

presentar(personaje1);