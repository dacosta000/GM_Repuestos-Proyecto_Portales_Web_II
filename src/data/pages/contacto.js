const contactoData = {
    pageTitle: "Contactenos | GM Repuestos",

    encabezado: {
        titulo: "Contactenos",
        subtitulo: "¿Buscas un repuesto, necesitas asesoramiento o tienes alguna consulta? Nuestro equipo está preparado para ayudarte."
    },

   contactMethods: [
        {
            icon: "☎",
            title: "Teléfono",
            value: "+504 9642-8045",
            description: "Comunícate con nosotros"
        },
        {
            icon: "✉",
            title: "Correo electrónico",
            value: "infogmrepuestos@gmail.com",
            description: "Envíanos tus consultas"
        },
        {
            icon: "◉",
            title: "WhatsApp",
            value: "+504 9642-8045",
            description: "Atención directa"
        }
    ],

    // Horarios de atención
    schedules: [
        {
            day: "Lunes a viernes",
            hours: "8:00 AM - 5:00 PM"
        },
        {
            day: "Sábados",
            hours: "8:00 AM - 12:00 PM"
        },
        {
            day: "Domingos",
            hours: "Cerrado"
        }
    ],

    // Marcas disponibles en el selector
    brands: [
        "Toyota",
        "Honda",
        "Nissan",
        "Hyundai",
        "Kia",
        "Ford",
        "Chevrolet",
        "Mitsubishi",
        "Otra"
    ],

    // Motivos disponibles en el selector
    subjects: [
        "Consulta de disponibilidad",
        "Cotización de repuestos",
        "Compatibilidad de piezas",
        "Información de pedidos",
        "Otro"
    ]
};

export default contactoData;