// =======================================================
// 1️⃣1️⃣ Clase básica – Juego
// Crea una clase PersonajeJuego con nombre, nivel y salud.
// Crea un método mostrarInfo() que imprima sus datos.
// Crea un objeto y pruébalo.
// =======================================================

class PersonajeJuego {
    constructor(
        public nombre: string,
        public nivel: number,
        public salud: number
    ) {}

    mostrarInfo(): void {
        console.log(`${this.nombre} - Nivel: ${this.nivel} - Salud: ${this.salud}`);
    }
}

const pj = new PersonajeJuego("Thrall", 12, 200);
pj.mostrarInfo();