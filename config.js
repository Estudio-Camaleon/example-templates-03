const CONFIG = {
  storeName: "ExpressShop",
  whatsappNumber: "5491123456789", // Reemplaza con tu número (código de país + área + número) sin espacios ni signos +
  currency: "$",
  heroImage:
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070", // Imagen de fondo para el hero

  // Catálogo de productos (24 en total: 6 por categoría)
  products: [
    // --- TECNOLOGÍA ---
    {
      id: 1,
      name: "Auriculares Pro Wireless",
      category: "Tecnología",
      price: 49900,
      description:
        "Cancelación de ruido activa, resistencia al sudor y hasta 30 horas de autonomía total.",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      isStar: true,
    },
    {
      id: 5,
      name: "Mouse Gamer Ergonómico",
      category: "Tecnología",
      price: 25000,
      description:
        "Sensor óptico de alta precisión, iluminación RGB y diseño ultraligero.",
      image:
        "https://images.unsplash.com/photo-1527814050087-379381547969?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 6,
      name: "Teclado Mecánico Compacto",
      category: "Tecnología",
      price: 68000,
      description:
        "Switches azules táctiles, formato 60% ideal para setups minimalistas y conexión Bluetooth.",
      image:
        "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 7,
      name: "Cámara Web Full HD",
      category: "Tecnología",
      price: 34500,
      description:
        "Resolución 1080p, micrófono estéreo dual integrado y tapa de privacidad.",
      image:
        "https://images.unsplash.com/photo-1628126235206-5260b9ea6441?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 8,
      name: "Cargador Inalámbrico Rápido",
      category: "Tecnología",
      price: 15900,
      description:
        "Base de carga Qi de 15W, diseño antideslizante y luz LED indicadora.",
      image:
        "https://images.unsplash.com/photo-1615526675159-e248c3021d3f?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 9,
      name: "Micrófono de Estudio USB",
      category: "Tecnología",
      price: 52000,
      description:
        "Patrón polar cardioide, soporte antivibración y conexión plug and play.",
      image:
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=80",
      isStar: true,
    },

    // --- ACCESORIOS ---
    {
      id: 2,
      name: "Smartwatch Sport V2",
      category: "Accesorios",
      price: 75000,
      description:
        "Monitoreo cardíaco en tiempo real, GPS integrado y pantalla AMOLED de alta definición.",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      isStar: true,
    },
    {
      id: 10,
      name: "Lentes de Sol Polarizados",
      category: "Accesorios",
      price: 22000,
      description:
        "Protección UV400, marco ultraligero de policarbonato y diseño clásico.",
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 11,
      name: "Billetera Minimalista de Cuero",
      category: "Accesorios",
      price: 18500,
      description:
        "Cuero genuino, protección RFID y espacio para 6 tarjetas más billetes.",
      image:
        "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 12,
      name: "Funda Premium para Laptop",
      category: "Accesorios",
      price: 14000,
      description:
        'Interior acolchado de terciopelo, exterior repelente al agua. Para equipos de hasta 15".',
      image:
        "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 13,
      name: "Soporte de Aluminio Plegable",
      category: "Accesorios",
      price: 28000,
      description:
        "Mejora la postura y la ventilación de tu laptop. Diseño robusto y portátil.",
      image:
        "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 14,
      name: "Anillo de Luz LED con Trípode",
      category: "Accesorios",
      price: 21500,
      description:
        "3 tonos de luz, 10 niveles de brillo y soporte ajustable para smartphone.",
      image:
        "https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },

    // --- MODA ---
    {
      id: 3,
      name: "Mochila Urbana Impermeable",
      category: "Moda",
      price: 32000,
      description:
        "Compartimento acolchado para laptop de 15.6 pulgadas y puerto de carga USB exterior.",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 15,
      name: "Remera de Algodón Orgánico",
      category: "Moda",
      price: 15000,
      description:
        "Corte clásico, tela suave y transpirable. 100% algodón ecológico.",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 16,
      name: "Zapatillas Casuales Blancas",
      category: "Moda",
      price: 58000,
      description:
        "Suela antideslizante, diseño versátil para el día a día y costuras reforzadas.",
      image:
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80",
      isStar: true,
    },
    {
      id: 17,
      name: "Gorra Vintage Bordada",
      category: "Moda",
      price: 12500,
      description: "Estilo retro, visera curva y cierre ajustable de metal.",
      image:
        "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 18,
      name: "Buzo Canguro Oversize",
      category: "Moda",
      price: 35000,
      description:
        "Interior frisado, capucha con cordones ajustables y bolsillo frontal amplio.",
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 19,
      name: "Reloj Analógico Clásico",
      category: "Moda",
      price: 42000,
      description:
        "Malla de acero inoxidable, resistente al agua (3 ATM) y movimiento de cuarzo.",
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },

    // --- HOGAR ---
    {
      id: 4,
      name: "Botella Térmica Minimalista",
      category: "Hogar",
      price: 18500,
      description:
        "Acero inoxidable de doble capa. Mantiene 24hs frío y 12hs el calor.",
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 20,
      name: "Lámpara de Escritorio LED",
      category: "Hogar",
      price: 24000,
      description:
        "Control táctil, 3 modos de temperatura de color y puerto USB de carga.",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 21,
      name: "Taza de Cerámica Artesanal",
      category: "Hogar",
      price: 8500,
      description:
        "Diseño único pintado a mano, apta para microondas y lavavajillas.",
      image:
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 22,
      name: "Set de Cuchillos de Chef",
      category: "Hogar",
      price: 65000,
      description:
        "Hoja de acero al carbono, mangos ergonómicos y base de madera magnética.",
      image:
        "https://images.unsplash.com/photo-1593618998160-e34014e67546?auto=format&fit=crop&w=600&q=80",
      isStar: true,
    },
    {
      id: 23,
      name: "Difusor de Aromas Ultrasónico",
      category: "Hogar",
      price: 29900,
      description:
        "Capacidad de 300ml, luz LED ambiental de 7 colores y apagado automático.",
      image:
        "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
    {
      id: 24,
      name: "Organizador de Escritorio de Bambú",
      category: "Hogar",
      price: 16000,
      description:
        "Material ecológico, múltiples compartimentos para mantener tu área de trabajo limpia.",
      image:
        "https://images.unsplash.com/photo-1517036737273-0498305c215e?auto=format&fit=crop&w=600&q=80",
      isStar: false,
    },
  ],
};
