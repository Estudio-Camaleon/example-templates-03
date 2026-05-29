const CONFIG = {
  storeName: "ExpressShop",
  whatsappNumber: "5491123456789", // Reemplaza con tu número (código de país + área + número) sin espacios ni signos +
  currency: "$",
  
  // Catálogo de productos
  products: [
    {
      id: 1,
      name: "Auriculares Pro Wireless",
      category: "Tecnología",
      price: 49900,
      description: "Cancelación de ruido activa, resistencia al sudor y hasta 30 horas de autonomía total.",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      isStar: true
    },
    {
      id: 2,
      name: "Smartwatch Sport V2",
      category: "Accesorios",
      price: 75000,
      description: "Monitoreo cardíaco en tiempo real, GPS integrado y pantalla AMOLED de alta definición.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      isStar: true
    },
    {
      id: 3,
      name: "Mochila Urbana Impermeable",
      category: "Moda",
      price: 32000,
      description: "Compartimento acolchado para laptop de 15.6 pulgadas y puerto de carga USB exterior.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      isStar: false
    },
    {
      id: 4,
      name: "Botella Térmica Minimalista",
      category: "Hogar",
      price: 18500,
      description: "Acero inoxidable de doble capa. Mantiene 24hs frío y 12hs el calor.",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80",
      isStar: false
    }
  ]
};