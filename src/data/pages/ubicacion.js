const ubicacionData = {
    pageTitle: "Sucursales y Ubicacion | GM Repuestos",
    encabezado: {
        titulo: "Sucursales y Ubicacion",
        subtitulo: "Visita cualquiera de nuestras sucursales y encuentra los repuestos que necesitas para tu vehículo."
    },
     statistics: [

        {
            value: "3",
            label: "Sucursales disponibles"
        },

        {
            value: "2",
            label: "Ciudades principales"
        },

        {
            value: "100%",
            label: "Atención al cliente"
        }

    ],

    // INFORMACIÓN DE LAS SUCURSALES
    branches: [

        {
            city: "Tegucigalpa",
            department: "FRANCISCO MORAZÁN",
            image: "./public/img/sucursal_tg.jpeg",
            address: "Cuarta Avenida, Tegucigalpa, Honduras.",
            schedule: "Lunes a sábado: 8:00 AM - 5:00 PM",
            phone: "+504 9642-8045",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Tegucigalpa+Honduras",
            mainBranch: true
        },

        {
            city: "San Pedro Sula",
            department: "CORTÉS",
            image: "./public/img/sucursal_sps.jpeg",
            address: "Zona comercial, San Pedro Sula, Honduras.",
            schedule: "Lunes a sábado: 8:00 AM - 5:00 PM",
            phone: "+504 9642-8045",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=San+Pedro+Sula+Honduras",
            mainBranch: false
        },

        {
            city: "La Ceiba",
            department: "ATLÁNTIDA",
            image: "./public/img/sucursal_ceiba.jpeg",
            address: "Centro de La Ceiba, Atlántida, Honduras.",
            schedule: "Lunes a sábado: 8:00 AM - 5:00 PM",
            phone: "+504 9642-8045",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=La+Ceiba+Honduras",
            mainBranch: false
        }

    ]

};

export default ubicacionData;