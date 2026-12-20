// Datos SOLO de los documentos del piloto. Cada dato dice de dónde sale.
// Aeródromos: ARP, elevación, pistas (rumbo magnético QFU), variación y frecuencias de las cartas Jeppesen 10-9
// que te dio la escuela (confirmar vigencia con AIP/NOTAM). Otros aeródromos: los agregas tú en «Planificar vuelo»
// con las coordenadas de la AIP de CORPAC.
const PUNTOS = {
  SPUR: { nombre: "Piura", lat: -(5 + 12.3 / 60), lon: -(80 + 37.0 / 60), elev: 116, var: -1,
          pistas: [["01", 13], ["19", 193]], aerodromo: true,
          fuente: "Jeppesen 10-9 SPUR (4 MAR 22), ARP", atis: "132.9", twr: "118.4" },
  SPHI: { nombre: "Chiclayo", lat: -(6 + 47.2 / 60), lon: -(79 + 49.7 / 60), elev: 97, var: -2,
          pistas: [["01", 9], ["19", 189]], aerodromo: true,
          fuente: "Jeppesen 10-9 SPHI (6 JAN 23), ARP", atis: "132.5", twr: "118.3", gnd: "121.9" },
  SPYO: { nombre: "Pacasmayo", lat: -7.4064, lon: -79.5731, aprox: true,
          fuente: "Aprox. desde tus notas (SPHI 157° 40 NM / SPRU 325° 49 NM; difieren 1.2 NM)" },
  SPRU: { nombre: "Trujillo", lat: -(8 + 4.9 / 60), lon: -(79 + 6.5 / 60), elev: 128, var: -1,
          pistas: [["02", 18], ["20", 198]], aerodromo: true,
          fuente: "Jeppesen 10-9 SPRU (26 MAY 23), ARP", atis: "132.75", twr: "118.7", app: "118.7" },
  // Puntos de notificación visual de la costa (no son aeródromos). Posición = el pueblo en OpenStreetMap,
  // comprobada con las distancias de tus notas (Distancias.txt). Confirmar con la carta VFR/AIP vigente.
  CHERREPE: { nombre: "Cherrepe", lat: -7.1744, lon: -79.6891, vfr: true,
          fuente: "Pueblo en OpenStreetMap; tus notas: SPHI 24 NM (da 24.7), Pacasmayo 16 NM (da 15.5)" },
  SPLLOC: { nombre: "San Pedro de Lloc", lat: -7.4247, lon: -79.5033, vfr: true,
          fuente: "Pueblo en OpenStreetMap; tus notas: Pacasmayo 5 NM (da 4.3)" },
  MALABRIGO: { nombre: "Puerto Malabrigo (Chicama)", lat: -7.7020, lon: -79.4372, vfr: true,
          fuente: "Pueblo en OpenStreetMap; tus notas: Pacasmayo 18 NM (da 19.5), SPRU 30 NM (da 30.0)" },
  SALAVERRY: { nombre: "Salaverry", lat: -8.2241, lon: -78.9764, vfr: true,
          fuente: "Pueblo en OpenStreetMap; tus notas: SPRU 12 NM (da 11.6)" },
  STGOCAO: { nombre: "Santiago de Cao", lat: -7.9624, lon: -79.2388, vfr: true,
          fuente: "Pueblo en OpenStreetMap; tus notas: SPRU 12 NM al N (da 10.6 NM, MC 314°)" },
  BSAIRES: { nombre: "Buenos Aires (Trujillo)", lat: -8.1435, lon: -79.0562, vfr: true,
          fuente: "Barrio de Víctor Larco en OpenStreetMap; en tus notas sin distancia (da 4.8 NM de SPRU, MC 141°)" },
  SPJC: { nombre: "Lima-Callao", lat: -(12 + 1.3 / 60), lon: -(77 + 7.2 / 60), elev: 113, var: -2,
          pistas: [["16L", 156], ["34R", 336], ["16R", 156], ["34L", 336]], aerodromo: true,
          fuente: "Jeppesen 10-9 SPJC (29 SEP 23), ARP", atis: "127.9", clr: "118.5", gnd: "121.75 / 121.9", twr: "118.7 / 118.1" },
  SPQU: { nombre: "Arequipa", lat: -(16 + 20.4 / 60), lon: -(71 + 34.2 / 60), elev: 8400, var: -6,
          pistas: [["10", 99], ["28", 279]], aerodromo: true,
          fuente: "Jeppesen 10-9 SPQU (23 DEC 22), ARP", atis: "130.9", gnd: "121.9", twr: "118.7" },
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
// gph: consumo de crucero de tus notas (C152 6.0 GPH; C172R 8.2 GPH, QRC crucero normal)
// xw: viento cruzado máximo demostrado de tus notas del POH (C152 12 kt; C172R 15 kt, no es limitación)
// usable: combustible utilizable (gal) de tus notas del POH. rodaje: arranque, rodaje y despegue (gal), editable en el plan
const AVIONES = { C152: { gs: 80, gph: 6.0, xw: 12, usable: 24.5, rodaje: 1.0 }, C172R: { gs: 90, gph: 8.2, xw: 15, usable: 53, rodaje: 1.4 } };

// Rutas guardadas (tus navegaciones). Las que armes en «Planificar vuelo» se guardan en el aparato.
const RUTAS = {
  "SPHI → SPRU (por Pacasmayo)": ["SPHI", "SPYO", "SPRU"],
  "SPRU → SPHI (por Pacasmayo)": ["SPRU", "SPYO", "SPHI"],
  "SPHI → SPYO": ["SPHI", "SPYO"],
  "SPRU → SPYO": ["SPRU", "SPYO"],
};
