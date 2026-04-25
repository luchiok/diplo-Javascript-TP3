"use strict";
// ==============================
// Definición de tipos (interface)
// ==============================
// ==============================
// Variable GLOBAL (scope global)
// ==============================
const tiendaNombre = "Mi Tienda Online";
// ==============================
// Lista de productos (inmutable)
// ==============================
const productos = [
    { nombre: "Laptop", categoria: "Electrónica", precio: 1200 },
    { nombre: "Mouse", categoria: "Electrónica", precio: 25 },
    { nombre: "Teclado", categoria: "Electrónica", precio: 50 },
    { nombre: "Silla", categoria: "Muebles", precio: 300 },
    { nombre: "Mesa", categoria: "Muebles", precio: 450 }
];
// ==============================
// Función para calcular promedio
// ==============================
function calcularPrecioPromedio(lista) {
    const suma = lista.reduce((acc, producto) => acc + producto.precio, 0);
    return suma / lista.length;
}
// ==============================
// Filtrar por categoría
// ==============================
function filtrarPorCategoria(lista, categoria) {
    return lista.filter(producto => producto.categoria === categoria);
}
// ==============================
// Filtrar por rango de precios
// ==============================
function filtrarPorPrecio(lista, min, max) {
    return lista.filter(producto => producto.precio >= min && producto.precio <= max);
}
// ==============================
// Función flecha (transformación)
// ==============================
const aplicarDescuento = (lista, descuento) => {
    return lista.map(producto => (Object.assign(Object.assign({}, producto), { precio: producto.precio - (producto.precio * descuento) })));
};
// ==============================
// Mostrar productos en consola
// ==============================
function mostrarProductos(lista) {
    console.log(`\n📦 Productos en ${tiendaNombre}:\n`);
    lista.forEach(producto => {
        console.log(`- ${producto.nombre} | ${producto.categoria} | $${producto.precio}`);
    });
}
// ==============================
// Ejemplo de scope (local vs global)
// ==============================
function ejemploScope() {
    const mensajeLocal = "Soy una variable LOCAL";
    console.log(mensajeLocal);
    // Accede a la variable global
    console.log(`Tienda: ${tiendaNombre}`);
}
// ==============================
// Aplicacion  principal
// ==============================
// Mostrar todos los productos
mostrarProductos(productos);
// Calcular promedio
const promedio = calcularPrecioPromedio(productos);
console.log(`\n💰 Precio promedio: $${promedio}`);
// Filtrar por categoría
const electronica = filtrarPorCategoria(productos, "Electrónica");
console.log("\n🔎 Productos de Electrónica:");
mostrarProductos(electronica);
// Filtrar por preccio
const baratos = filtrarPorPrecio(productos, 0, 100);
console.log("\n💸 Productos baratos:");
mostrarProductos(baratos);
// Aplico el descuento
const conDescuento = aplicarDescuento(productos, 0.1);
console.log("\n🏷️ Productos con 10% de descuento:");
mostrarProductos(conDescuento);
// Demostración de scope
console.log("\n🧠 Ejemplo de scope:");
ejemploScope();
