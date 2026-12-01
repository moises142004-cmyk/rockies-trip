/* Auto · datos de los alquileres (precios verificados en DiscoverCars el 1 dic 2026, conductor de 22, residencia Costa Rica).
   Todos son de Finalrentals (en Pearson lo opera Regional Car Rentals): daño con deducible $0, robo, responsabilidad civil,
   cargo de menor de 25 y km libres incluidos. Depósito: CAD 350 retenido en tarjeta de crédito ≈ US$245. */
const DEPOSIT = 245;
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';

/* Medidas reales aproximadas (largo, ancho, alto en m) de la generación actual de cada modelo.
   El motor y la cajuela son típicos: la reserva es "este carro o similar". */
const MODELS = {
  elantra: {name:'Hyundai Elantra', body:'sedan', cls:'Compacto · sedán', dims:[4.71,1.83,1.42], seats:5, eng:'2.0 L, 4 cilindros · ~147 hp', fuel:'Gasolina', drive:'Delantera', trunk:'~400 L', paint:'#d8dce1',
    good:'El más barato. Fácil de parquear en el centro.',
    photos:[['elantra-ext','Exterior','Mr.choppers','2021 Hyundai Elantra Limited in Quartz White, front right.jpg'],
            ['elantra-int-a','Interior · tablero','','Hyundai Elantra CN7 PE 1.6 Premium HEV Black Leather.jpg'],
            ['elantra-int-b','Interior · de frente','','MIAS 2025 - Hyundai Elantra CN7 1.6 Premium HEV 04.jpg'],
            ['elantra-int2','Interior','Damian B Oh','2020 Hyundai Elantra Interior.jpg']]},
  rvr: {name:'Mitsubishi RVR', body:'cuv', cls:'SUV pequeña', dims:[4.37,1.81,1.64], seats:5, eng:'2.0 L, 4 cilindros · ~148 hp', fuel:'Gasolina', drive:'Delantera (4x4 en algunas)', trunk:'~615 L', paint:'#b9bfc7',
    good:'Altura de SUV para la nieve, 6 días por $634.',
    photos:[['rvr-ext','Exterior','Mr.choppers','2020 Mitsubishi Outlander Sport ES FWD, front right (Flushing).jpg'],
            ['rvr-int-a','Interior · versión con volante a la derecha','','The interior of Mitsubishi RVR G 2WD (5BA-GA4W-XTHX).jpg']]},
  corolla: {name:'Toyota Corolla', body:'sedan', cls:'Compacto · sedán', dims:[4.63,1.78,1.44], seats:5, eng:'2.0 L, 4 cilindros · ~169 hp', fuel:'Gasolina (algunos híbridos)', drive:'Delantera', trunk:'~370 L', paint:'#2c3646',
    good:'El sedán más cómodo de los baratos.',
    photos:[['corolla-ext','Exterior','Mateusmatsuda','Toyota Corolla sedan E210 hydrid.jpg'],
            ['corolla-int-a','Interior · de frente','','Toyota Corolla Monrepos 2019 IMG 1901.jpg'],
            ['corolla-int2','Interior · tablero','','Toyota Corolla Hybrid (E210) Leonberg 2019 IMG 0125.jpg']]},
  corollacross: {name:'Toyota Corolla Cross', body:'cuv', cls:'SUV pequeña', dims:[4.46,1.83,1.62], seats:5, eng:'2.0 L, 4 cilindros · ~169 hp', fuel:'Gasolina', drive:'Delantera (AWD en algunas)', trunk:'~690 L', paint:'#7c848f',
    good:'SUV para la nieve a precio de carro pequeño.',
    photos:[['corollacross-ext','Exterior','','2025 Toyota Corolla Cross 1.8 V HEV in Celestite Gray Metallic, front right.jpg'],
            ['corollacross-int-a','Interior · desde la puerta','','Toyota Corolla Cross 1.8 G interior 20221019.jpg'],
            ['corollacross-int-b','Interior · versión con volante a la derecha','','2020 Toyota Corolla Cross Hybrid Premium Safety (Cockpit).jpg'],
            ['corollacross-trunk','Cajuela','','2020 Toyota Corolla Cross 1.8 ZSG10R trunk (20201113).jpg']]},
  camry: {name:'Toyota Camry', body:'sedan', cls:'Estándar · sedán', dims:[4.92,1.84,1.45], seats:5, eng:'2.5 L híbrido · ~225 hp en total', fuel:'Híbrido', drive:'Delantera (AWD en algunos)', trunk:'~430 L', paint:'#c3c7cb',
    good:'El más suave en carretera a Niagara.',
    photos:[['camry-ext','Exterior · un Camry 2025 que fue de alquiler','Mr.choppers','2025 Toyota Camry Hybrid LE in Celestial Silver Metallic, front left.jpg'],
            ['camry-int','Interior (versión XSE)','Autosdeprimera','2025 Toyota Camry Hybrid XSE (United States) interior.png']]},
  rav4: {name:'Toyota RAV4', body:'suv', cls:'SUV mediana', dims:[4.60,1.86,1.69], seats:5, eng:'2.5 L · ~200 hp', fuel:'Gasolina o híbrido', drive:'Delantera o AWD', trunk:'~1,060 L', paint:'#a3242a',
    good:'La más completa: nieve, espacio y comodidad.',
    photos:[['rav4-ext','Exterior','','Toyota RAV4 2019 (XA50) CUV Quarter Front.jpg'],
            ['rav4-int','Interior','','Toyota RAV4 2019 (XA50) CUV Interior.jpg'],
            ['rav4-int2','Interior · versión con volante a la derecha','Vauxford','2019 Toyota RAV4 Interior.jpg'],
            ['rav4-trunk','Cajuela','','Toyota RAV4 2019 (XA50) CUV Trunk.jpg']]},
  outlander: {name:'Mitsubishi Outlander', body:'suv', cls:'SUV mediana', dims:[4.71,1.86,1.75], seats:5, eng:'2.5 L, 4 cilindros · ~181 hp', fuel:'Gasolina', drive:'Delantera o 4x4', trunk:'~950 L', paint:'#e6e4df',
    good:'La más grande de los 4 días.',
    photos:[['outlander-ext','Exterior','MercurySable99','2022 Mitsubishi Outlander.jpg'],
            ['outlander-int','Interior','','2023 Mitsubishi Outlander interior.jpg']]},
  santafe: {name:'Hyundai Santa Fe', body:'suv', cls:'SUV grande · 7 asientos', dims:[4.83,1.90,1.72], seats:7, eng:'2.5 L turbo o híbrido · ~230–280 hp', fuel:'Gasolina o híbrido', drive:'Delantera o AWD', trunk:'~1,150 L sin la 3ª fila', paint:'#56604f',
    good:'SUV grande con tercera fila.',
    photos:[['santafe-ext','Exterior','Mr.choppers','2024 Hyundai Santa Fe Calligraphy AWD in Rockwood Green Pearl, front right.jpg'],
            ['santafe-int-a','Interior · de frente','','Hyundai Santa Fe MX5 1.6T Calligraphy HEV Black Ink.jpg'],
            ['santafe-int-b','Interior · desde la puerta','','Hyundai Santa Fe Calligraphy 2.5T AWD (2024) (53624691362).jpg'],
            ['santafe-int','Interior','','MIAS 2024 - 2024 Hyundai Santa Fe 2.5 Calligraphy AWD (interior).jpg']]},
  durango: {name:'Dodge Durango', body:'suv', cls:'SUV grande · 7 asientos', dims:[5.10,1.93,1.80], seats:7, eng:'3.6 L V6 · ~293 hp', fuel:'Gasolina', drive:'Trasera o AWD', trunk:'~1,225 L sin la 3ª fila', paint:'#6c7075',
    good:'La más grande y potente.',
    photos:[['durango-ext','Exterior','','2021 Dodge Durango GT (facelift), front 6.21.22.jpg'],
            ['durango-ext2','Exterior','','2021 Dodge Durango SXT Blacktop Package in Destroyer Grey, front right, 2026-05-24.jpg'],
            ['durango-int','Interior','deathpallie325','2021 Dodge Durango interior.jpg']]}
};

/* Cada link "Reservar" abre la oferta exacta en DiscoverCars. Las ofertas vencen a los 1–2 días:
   si dice "Page not found", buscá de nuevo con los mismos datos (botón "Buscar de nuevo"). */
const PLANS = [
  {key:'six', name:'6 días', tag:'Recomendado', when:'Jue 24 dic, 11:00 → Mié 30 dic, 11:00', days:6, limit:650,
   young:96.57, after:0, cancel:'mar 22 dic, 11:00',
   note:'Recogés el carro el día que llegás y lo devolvés el 30. Horario de oficina: sin cargo fuera de horario.',
   pre:'https://www.discovercars.com/offer/d25de94a-3a1a-485f-8865-77181728d3d1-',
   sq:'eyJQaWNrdXBMb2NhdGlvbklkIjo1NDQzLCJEcm9wT2ZmTG9jYXRpb25JZCI6NTQ0MywiUGlja3VwRGF0ZVRpbWUiOiIyMDI2LTEyLTI0VDExOjAwOjAwIiwiRHJvcE9mZkRhdGVUaW1lIjoiMjAyNi0xMi0zMFQxMTowMDowMCIsIlJlc2lkZW5jZUNvdW50cnkiOiJDUiIsIkRyaXZlckFnZSI6MjIsIkhhc2giOiI0YzMxNWVlMzkzM2U3MTFkNjk4N2UzNWM5YjQwOWYyNyJ9',
   cars:[{m:'elantra',code:'7YBD',now:263.28,tot:359.85},{m:'rvr',code:'T7V8',now:292.94,tot:389.51,pick:true},{m:'corolla',code:'UCCH',now:302.83,tot:399.40}]},
  {key:'four', name:'4 días', tag:'Plan original', when:'Dom 27 dic, 11:00 → Jue 31 dic, 11:00', days:4, limit:650,
   young:64.38, after:55.98, cancel:'vie 25 dic, 11:00',
   note:'Los días del itinerario actual. Domingo es fuera de horario: +$55.98.',
   pre:'https://www.discovercars.com/offer/edfe0822-2be0-4dc4-a378-37241dee2b82-',
   sq:'eyJQaWNrdXBMb2NhdGlvbklkIjo1NDQzLCJEcm9wT2ZmTG9jYXRpb25JZCI6NTQ0MywiUGlja3VwRGF0ZVRpbWUiOiIyMDI2LTEyLTI3VDExOjAwOjAwIiwiRHJvcE9mZkRhdGVUaW1lIjoiMjAyNi0xMi0zMVQxMTowMDowMCIsIlJlc2lkZW5jZUNvdW50cnkiOiJDUiIsIkRyaXZlckFnZSI6MjIsIkhhc2giOiJkYzllYzM5OWY4MDAwNzUyY2VlOWQ3ODg1YTI2MmNmNiJ9',
   cars:[{m:'elantra',code:'YNW2',now:175.51,tot:295.87},{m:'corollacross',code:'R6EJ',now:211.76,tot:332.12},{m:'camry',code:'9NK8',now:218.07,tot:338.43},{m:'rav4',code:'YQYH',now:234.84,tot:355.20},{m:'outlander',code:'34QM',now:248.03,tot:368.39}]},
  {key:'big', name:'4 días · más grande', tag:'Hasta $700', when:'Dom 27 dic, 11:00 → Jue 31 dic, 11:00', days:4, limit:700,
   young:64.38, after:55.98, cancel:'vie 25 dic, 11:00',
   note:'SUV grandes de 7 asientos. El Durango queda a $0.93 del tope.',
   pre:'https://www.discovercars.com/offer/edfe0822-2be0-4dc4-a378-37241dee2b82-',
   sq:'eyJQaWNrdXBMb2NhdGlvbklkIjo1NDQzLCJEcm9wT2ZmTG9jYXRpb25JZCI6NTQ0MywiUGlja3VwRGF0ZVRpbWUiOiIyMDI2LTEyLTI3VDExOjAwOjAwIiwiRHJvcE9mZkRhdGVUaW1lIjoiMjAyNi0xMi0zMVQxMTowMDowMCIsIlJlc2lkZW5jZUNvdW50cnkiOiJDUiIsIkRyaXZlckFnZSI6MjIsIkhhc2giOiJkYzllYzM5OWY4MDAwNzUyY2VlOWQ3ODg1YTI2MmNmNiJ9',
   cars:[{m:'santafe',code:'THP6',now:317.24,tot:437.60},{m:'durango',code:'BVRB',now:333.71,tot:454.07}]}
];

/* Lo que probé y no entra */
const LEFT_OUT = [
  ['5 días · sáb 26 → jue 31 dic','Elantra $411.83 + depósito = $656.83: se pasa por $6.83 (sábado es fuera de horario).'],
  ['6 días · dom 27 dic → sáb 2 ene','Elantra $471.81 + depósito = $716.81: domingo y sábado cobran fuera de horario.'],
  ['yesaway · Kia K4, 6 días','$456.78, pero el depósito es $350.90: $807.68 en total.'],
  ['Routes · 4 días','Desde $412.37, depósito $350 y ~$1,400 de deducible si hay daño.'],
  ['Jaguar F-Pace · Mercedes C300 · Range Rover Velar','4 días entre ~$486 y ~$520: pasan los $700 con el depósito.'],
  ['SIXT','Desde $839.41 por 4 días.']
];
