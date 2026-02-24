// =======================================================
// 1️⃣5️⃣ Gestión de juego
// Crea una clase base Jugador con nombre, nivel y salud.
// Subclases:
// JugadorGuerrero → fuerza
// JugadorMago → mana
// Crea un array de 4 jugadores mezclando tipos.
// Recorre el array y muestra la información de cada jugador.
// =======================================================

class Jugador {
    constructor(
        public nombre: string,
        public nivel: number,
        public salud: number
    ) {}

    mostrarInfo(): void {
        console.log(`${this.nombre} - Nivel: ${this.nivel} - Salud: ${this.salud}`);
    }
}

class JugadorGuerrero extends Jugador {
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

class JugadorMago extends Jugador {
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

let jugadores: Jugador[] = [
    new JugadorGuerrero("Leon", 5, 120, 30),
    new JugadorMago("Ezra", 6, 90, 150),
    new JugadorGuerrero("Bjorn", 7, 140, 45),
    new JugadorMago("Lyra", 4, 80, 200)
];

jugadores.forEach(j => j.mostrarInfo());