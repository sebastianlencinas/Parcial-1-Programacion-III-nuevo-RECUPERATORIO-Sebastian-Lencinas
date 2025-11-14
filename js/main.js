/***************************************/

// ### Ejercicio 1 _____________  0.5 puntos
// Crea un array de objetos con 13 frutas. Cada objeto debe tener las siguientes claves:
// - id
// - nombre
// - precio
// - ruta de la imagen (correspondiente a la carpeta img).

/***************************************/

const fruta = [
    { id: 1, nombre: "anana", precio: 1000, rutaImagen: "../img/anana.jpg" },
    { id: 2, nombre: "arandano", precio: 800, rutaImagen: "../img/arandano.jpg" },
    { id: 3, nombre: "banana", precio: 600, rutaImagen: "../img/banana.jpg" },
    { id: 4, nombre: "frambuesa", precio: 800, rutaImagen: "../img/frambuesa.png" },
    { id: 5, nombre: "frutilla", precio: 1000, rutaImagen: "../img/frutilla.jpg" },
    { id: 6, nombre: "kiwi", precio: 700, rutaImagen: "../img/kiwi.jpg" },
    { id: 7, nombre: "mandarina", precio: 500, rutaImagen: "../img/mandarina.jpg" },
    { id: 8, nombre: "manzana", precio: 600, rutaImagen: "../img/manzana.jpg" },
    { id: 9, nombre: "naranja", precio: 500, rutaImagen: "../img/naranja.jpg" },
    { id: 10, nombre: "pera", precio: 600, rutaImagen: "../img/pera.jpg" },
    { id: 11, nombre: "pomelo amarillo", precio: 500, rutaImagen: "../img/pomelo-amarillo.jpg" },
    { id: 12, nombre: "pomelo rojo", precio: 500, rutaImagen: "../img/pomelo-rojo.jpg" },
    { id: 13, nombre: "sandia", precio: 1000, rutaImagen: "../img/sandia.jpg" }
];

/***************************************/

// ### Ejercicio 2 _____________   0.5 puntos
// Modifica la función inicializadora `init()` para incluir una función que imprima tu nombre  y apellido en el `<nav>` del HTML y también en la consola.

// Pasos:
// - Crea un objeto alumno con tus datos (dni, nombre, apellido).
// - Usa backticks (``) para mostrar en consola un mensaje que incluya estos datos desde el objeto.
// - Imprimí tu nombre y apellido en el `<nav>` y en la consola. 
// - Todo esto debe ser parte de la funcion imprimirDatosAlumno()

/***************************************/

const ALUMNO = {
    dni: "38834992",
    nombre: "Sebastian",
    apellido: "Lencinas"
};

function imprimirDatosAlumno() {
    console.log(`${ALUMNO.nombre} ${ALUMNO.apellido} ${ALUMNO.dni}`);

    let nombre = document.getElementById("nombre");
    nombre.textContent = `${ALUMNO.nombre} ${ALUMNO.apellido}`;
}

/***************************************/

// ### Ejercicio 3 _____________   0.5 puntos
// Implementa una función que imprima en pantalla los productos (frutas) del array de objetos. Agrega esta función dentro de `init()`.

// El HTML generado debe seguir esta estructura:
// ```html
//     <div class="card-producto">
//         <img src="" alt="">
//         <h3></h3>
//         <p>$</p>
//         <button>Agregar al carrito</button>
//     </div>
// ```

/***************************************/

// Función para mostrar los productos
const mostrarProductos = (productos) => {
    let cardFrutas = document.getElementById("cardFrutas"); 
    cardFrutas.innerHTML = '';

    productos.forEach(fruta => {
        let divProducto = document.createElement('div');
        divProducto.classList.add('card-fruta');

        divProducto.innerHTML = `
            <img src="${fruta.rutaImagen}" alt="${fruta.nombre}">
            <h3>${fruta.nombre}</h3>
            <p>$ ${fruta.precio}</p>
            <button class="add-to-cart">Agregar al carrito</button>
        `;

        cardFrutas.appendChild(divProducto);
    });
};

/***************************************/

// ### Ejercicio 4 _____________   0.5 puntos
// Implementar una función de filtro, que se dispare al escribir en un campo input, 
// filtrando los productos que coincidan con el campo de texto.

/***************************************/
const inputBusqueda = document.getElementById('buscar');

// Función de filtro
const filtro = (fruta, textoIngresado) => {
    return fruta.filter(fruta =>
        fruta.nombre.toLowerCase().includes(textoIngresado.toLowerCase())
    );
};

// Filtrar productos cuando el usuario escribe en el input
inputBusqueda.addEventListener('keyup', () => 
{
    const textoBusqueda = inputBusqueda.value;
    cargarProductosConFiltro(textoBusqueda);
});

// Cargar productos con filtro de búsqueda
const cargarProductosConFiltro = (textoBusqueda) => {
    
    const productosFiltrados = filtro(fruta, textoBusqueda);
    mostrarProductos(productosFiltrados);
};

// ### Ejercicio 5 _____________   1 punto
// 1. Implementar la funcionalidad de carrito, esta debe estar asociada al boton de cada elemento del carrito. El carrito debe mostrarse por `console.log()`

// 2. Incorporar la funcion `mostrarCarrito()` asociada al boton de cada elemento del carrito
//     El HTML generado debe seguir esta estructura:
//     ```html
//         <li class="bloque-item">
//             <p class="nombre-item">nombreProducto - precioProducto</p>
//             <button class="boton-eliminar">Eliminar</button>
//         </li>
//     ```


const init = () => {
    
    // Imprime nombre y apellido en el nav (ej:2)
    imprimirDatosAlumno();

    //Imprime los productos (ej:3)
    mostrarProductos(fruta);
    console.log(fruta);

}

window.onload = init;