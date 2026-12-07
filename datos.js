// Datos SOLO de los documentos del piloto. Cada dato dice de dónde sale.
const PUNTOS = {
  SPHI: { nombre: "Chiclayo", lat: -(6 + 47.2 / 60), lon: -(79 + 49.7 / 60),
          fuente: "Jeppesen 10-9 SPHI (6 JAN 23), ARP", aerodromo: true,
          atis: "132.5", twr: "118.3", gnd: "121.9" },
  SPYO: { nombre: "Pacasmayo", lat: -7.4064, lon: -79.5731, aprox: true,
          fuente: "Aprox. desde tus notas (SPHI 157° 40 NM / SPRU 325° 49 NM; difieren 1.2 NM)" },
  SPRU: { nombre: "Trujillo", lat: -(8 + 4.9 / 60), lon: -(79 + 6.5 / 60),
          fuente: "Jeppesen 10-9 SPRU (26 MAY 23), ARP", aerodromo: true,
          atis: "132.75", twr: "118.7", app: "118.7" },
};

// Cartas Jeppesen que te dio la escuela (confirmar vigencia AIP/NOTAM)
const CARTAS = {
  SPHI: [
    ["SPHI_aeropuerto.jpg", "Aeropuerto 10-9"],
    ["SPHI_VOR_RWY19.jpg", "VOR RWY 19"],
    ["SPHI_ILS_V_RWY19.jpg", "ILS V RWY 19"],
    ["SPHI_RNP_RWY01.jpg", "RNP RWY 01"],
  ],
  SPRU: [
    ["SPRU_aeropuerto.jpg", "Aeropuerto 10-9"],
    ["SPRU_VOR_A.jpg", "VOR A"],
    ["SPRU_VOR_B.jpg", "VOR B"],
    ["SPRU_VOR_RWY02.jpg", "VOR RWY 02"],
    ["SPRU_ILS_RWY02.jpg", "ILS RWY 02"],
    ["SPRU_RNP_RWY20.jpg", "RNAV (RNP) RWY 20"],
  ],
};

// Velocidades de planificación de tus notas (Distancias.txt)
const AVIONES = { C152: { gs: 80 }, C172R: { gs: 90 } };

// Rutas guardadas (tus navegaciones)
const RUTAS = {
  "SPHI → SPRU (por Pacasmayo)": ["SPHI", "SPYO", "SPRU"],
  "SPRU → SPHI (por Pacasmayo)": ["SPRU", "SPYO", "SPHI"],
  "SPHI → SPYO": ["SPHI", "SPYO"],
  "SPRU → SPYO": ["SPRU", "SPYO"],
};
