
import inicioData from './pages/inicio.js';
import politicasData from './pages/politicas.js';
import nosotrosData from './pages/nosotros.js';
import catalogoData from './pages/catalogo.js';
import atencionData from './pages/atencion.js';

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
