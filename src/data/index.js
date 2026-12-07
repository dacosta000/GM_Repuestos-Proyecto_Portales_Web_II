
import inicioData from './pages/inicio.js';
import politicasData from './pages/politicas.js';
import nosotrosData from './pages/nosotros.js';
import catalogoData from './pages/catalogo.js';
import atencionData from './pages/atencion.js';
import productoData from './pages/producto.js';
import faqData from './pages/faq.js';
import marcasData from './pages/marcas.js';
import testimoniosData from './pages/testimonios.js';
import ubicacionData from './pages/ubicacion.js';
import contactoData from './pages/contacto.js';

const getPageContext = (pagePath) => {
    let pageData = {};

    switch (pagePath) {

        case '/index.html':
        case '/':
            pageData = inicioData;
            break;

        case '/politicas.html':
            pageData = politicasData;
            break;

        case '/catalogo.html':
            pageData = catalogoData;
            break;

        case '/nosotros.html':
            pageData = nosotrosData;
            break;

        case '/atencion.html':
            pageData = atencionData;
            break;

        case '/producto.html':
            pageData = productoData;
            break;

        case '/faq.html':
            pageData = faqData;
            break;

        case '/marcas.html':
            pageData = marcasData;
            break;

        case '/testimonios.html':
            pageData = testimoniosData;
            break;

        case '/ubicacion.html':
            pageData = ubicacionData;
            break;

        case '/contacto.html':
            pageData = contactoData;
            break;

        default:
            pageData = {};
            break;
    }

    return {
        ...pageData,
        year: new Date().getFullYear(),
        siteName: "GM Repuestos"
    };
};

export default getPageContext;
