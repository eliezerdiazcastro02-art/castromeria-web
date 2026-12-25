export const rentals = {
  "gruas-y-plataformas": {
    id: 1,
    category: "CASTROMERIA ALQUILERES",
    name: "Servicio de Grúas",
    sku: "PLU: C-9034-GR",
    desc: "Grúas de alta capacidad con operador certificado. Para obras civiles, montajes industriales y mantenimiento.",
    images: ["/grua_spider_1.png"],
    features: [
      "Operadores certificados incluidos",
      "Mantenimiento preventivo al día",
      "Seguro de responsabilidad civil",
      "Disponibilidad 24/7 para emergencias"
    ]
  }
};

export type Rental = (typeof rentals)[keyof typeof rentals];
