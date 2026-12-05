import catalogoData from '../data/pages/catalogo.js';

const { productos } = catalogoData;
const id = Number(new URLSearchParams(window.location.search).get('id'));
const indice = productos.findIndex((p) => p.id === id);

const tarjeta = (p) => `
    <article class="producto-card">
        <div class="producto-image-container">
            <img src="${p.imagen}" alt="${p.nombre}" class="producto-img" />
        </div>
        <div class="producto-info">
            <span class="producto-categoria">${p.categoria}</span>
            <h3>${p.nombre}</h3>
            <p>${p.descripcion}</p>
            <a href="producto.html?id=${p.id}" class="producto-btn">Consultar producto</a>
        </div>
    </article>`;

if (indice === -1) {
    document.getElementById('producto-titulo').textContent = 'Producto no encontrado';
    document.getElementById('producto-subtitulo').textContent = '';
    document.getElementById('producto-no-encontrado').hidden = false;
} else {
    const producto = productos[indice];
    const detalle = document.getElementById('producto-detalle');

    document.title = `${producto.nombre} | GM Repuestos`;
    document.getElementById('producto-titulo').textContent = producto.nombre;
    document.getElementById('producto-subtitulo').textContent = producto.categoria;

    detalle.querySelectorAll('[data-campo]').forEach((el) => {
        el.textContent = producto[el.dataset.campo];
    });

    const img = document.getElementById('producto-img');
    img.src = producto.imagen;
    img.alt = producto.nombre;

    document.getElementById('producto-aplicaciones').innerHTML =
        producto.aplicaciones.map((a) => `<li>${a}</li>`).join('');

    const otros = [...productos.slice(indice + 1), ...productos.slice(0, indice)].slice(0, 3);
    document.getElementById('relacionados').innerHTML = otros.map(tarjeta).join('');

    detalle.hidden = false;
    document.getElementById('producto-relacionados').hidden = false;
}
