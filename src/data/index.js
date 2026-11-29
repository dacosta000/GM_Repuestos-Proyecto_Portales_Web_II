import inicioData from './pages/inicio.js';
import politicasData from './pages/politicas.js';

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
        // Aquí tus compañeros agregarán /catalogo.html, /nosotros.html, etc.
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