// =======================================================
// 1️⃣2️⃣ Herencia – Especializaciones
// Crea subclases Guerrero (con fuerza) y Mago (con mana).
// Sobrescribe mostrarInfo() para incluir la propiedad extra.
// =======================================================

class Guerrero extends PersonajeJuego {
    constructor(
        nombre: string,
        nivel: number,
        salud: number,
        public fuerza: number
    ) {
        super(nombre, nivel, salud);
    }

    mostrarInfo(): void {
        console.log(`${this.nombre} (Guerrero) - Nivel: ${this.nivel} - Salud: ${this.salud} - Fuerza: ${this.fuerza}`);
    }
}

class Mago extends PersonajeJuego {
    constructor(
        nombre: string,
        nivel: number,
        salud: number,
        public mana: number
    ) {
        super(nombre, nivel, salud);
    }

    mostrarInfo(): void {
        console.log(`${this.nombre} (Mago) - Nivel: ${this.nivel} - Salud: ${this.salud} - Mana: ${this.mana}`);
    }
}