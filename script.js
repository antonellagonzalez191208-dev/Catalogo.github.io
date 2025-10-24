const productos = [
    {
    nombre: 'Pingüino emperador',
    descripcion:'especie de pingüino más grande de todas.',
    precio: 1700,
    imagen: 'Imagen1.jpeg',
    },
    {
    nombre: 'Pingüino real',
    descripcion: 'exhibe unas plumas de color amarillo y anaranjado a modo de cejas',
    precio: 2000,
    imagen: 'Imagen2.jpeg'
    },
    {
    nombre: 'Pingüino de Fjordland',
    descripcion: ', las plumas de la cresta no se juntan en la frente sino que cada franja o ceja esindependiente y llega hasta el pico. ',
    precio: 1700,
     imagen: 'Imagen3.jpeg'
    },
    {
    nombre: 'Pingüino de las Galápagos',
    descripcion: 'Se les puede distinguir por una línea de plumas blancas que empieza detrás de los ojos y llega hasta la garganta',
    precio: 1700,
    imagen: 'Imagen4.jpeg'
    }
    ];
    const catalogo = document.getElementById('catalogo');
function crearTarjetaProducto(producto) {
const card = document.createElement('div');
card.className = 'producto-card';
const imagen = document.createElement('img');
imagen.src = producto.imagen;
imagen.alt = producto.nombre;
const titulo = document.createElement('h2');
titulo.textContent = producto.nombre;
const descripcion = document.createElement('p');
descripcion.textContent = producto.descripcion;
const precio = document.createElement('span');
precio.className = 'precio';
precio.textContent = `$${producto.precio.toFixed(2)}`;
const boton = document.createElement('button');
boton.className = 'btn-comprar';
boton.textContent = 'Comprar';
card.appendChild(imagen);
card.appendChild(titulo);
card.appendChild(descripcion);
card.appendChild(precio);
card.appendChild(boton);
return card;
}
function renderizarCatalogo() {
    productos.forEach(producto => {
    const tarjeta = crearTarjetaProducto(producto);
    catalogo.appendChild(tarjeta);
    });
    }

    window.onload = renderizarCatalogo;

