// ==============================
// Definición del tipo Estudiante
// ==============================

interface Estudiante {
    nombre: string;
    edad: number;
    curso: string;
    calificacion: number;
}

// ==============================
// Lista de estudiantes
// ==============================

const estudiantes: Estudiante[] = [
    { nombre: "Juan", edad: 20, curso: "Programación", calificacion: 8 },
    { nombre: "Ana", edad: 22, curso: "Programación", calificacion: 6 },
    { nombre: "Pedro", edad: 19, curso: "Programación", calificacion: 4 },
    { nombre: "Lucía", edad: 21, curso: "Programación", calificacion: 9 }
];

// ==============================
// Calcular promedio de notas
// ==============================

function calcularPromedio(lista: Estudiante[]): number {
    const suma = lista.reduce((acc, est) => acc + est.calificacion, 0);
    return suma / lista.length;
}

// ==============================
// Obtener estudiantes aprobados
// ==============================

function obtenerAprobados(lista: Estudiante[]): Estudiante[] {
    return lista.filter(est => est.calificacion >= 6);
}

// ==============================
// Mostrar estudiantes en consola
// ==============================

function mostrarEstudiantes(lista: Estudiante[]): void {
    lista.forEach(est => {
        console.log(`${est.nombre} | Edad: ${est.edad} | Nota: ${est.calificacion}`);
    });
}

// ==============================
// Ejemplo de inferencia de tipos
// ==============================

let mensaje = "Listado de estudiantes"; // TypeScript infiere que es string
console.log("\n" + mensaje);

// ==============================
// Ejemplo de error de tipos (comentado)
// ==============================

// estudiantes[0].edad = "veinte"; 
// ❌ Error: TypeScript no permite asignar string a number

// ==============================
// Programa principal
// ==============================

console.log("\n📚 Todos los estudiantes:");
mostrarEstudiantes(estudiantes);

// Promedio
const promedio = calcularPromedio(estudiantes);
console.log(`\n📊 Promedio de notas: ${promedio}`);

// Aprobados
const aprobados = obtenerAprobados(estudiantes);
console.log("\n✅ Estudiantes aprobados:");
mostrarEstudiantes(aprobados);