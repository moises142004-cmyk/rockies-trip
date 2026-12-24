/* Detalles de cada lugar para la ficha (toque en un lugar): dirección, horario de las fechas del viaje,
   qué pedir, links. Clave = pk del lugar (o id del tesoro). Revisado el 14 dic 2026: los horarios de
   fiestas que dicen "2025" son el patrón del año pasado, confirmalos ese día. */
window.PLACE_INFO = {
 yyz:{name:"Aeropuerto Pearson (YYZ)",addr:"Porter llega a la Terminal 3 · UP Express en la Terminal 1",web:"https://www.torontopearson.com",
  entry:"UP Express a Union: $9.25 tocando tarjeta (el ticket de papel es $12.35). Tocá al subir y al bajar."},
 bagsaway:{name:"BagsAway · guardar la maleta",addr:"SkyWalk, al lado del UP Express · Union Station",web:"https://bagsaway.com/map/upexpress-union-station-baggage-storage",
  hours:"Lunes a viernes 7 AM – 11:59 PM. El 24 sin confirmar: reservá en línea antes de ir.",
  entry:"$11 por día la maleta normal ($13.60 la grande), más impuesto."},
 stlawrence:{name:"St. Lawrence Market · Carousel Bakery",addr:"93 Front St E · piso de arriba, puesto 42",web:"https://www.stlawrencemarket.com",
  hours:"Cerrado los lunes. El 24 abre temprano y cierra a media tarde; cerrado el 25, el 26 y el 1 de enero.",
  order:"El sándwich de peameal bacon (~$9). Ponele mostaza del mostrador; con huevo y queso si tenés hambre.",pay:"Efectivo, débito, Visa y Mastercard."},
 eatoncentre:{name:"CF Toronto Eaton Centre",addr:"220 Yonge St",web:"https://shops.cadillacfairview.com/property/cf-toronto-eaton-centre",
  hours:"24 dic: cierra temprano (9 AM – 5 PM en 2025). 25: cerrado. 26, Boxing Day: abre temprano (7–8 AM).",
  order:"Para comer barato: Urban Eatery (abajo, lado norte, ~25 locales) o Queen's Cross Food Hall (lado sur). Se pide en el mostrador y no se deja propina."},
 katsugyu:{name:"Kyoto Katsugyu",addr:"134 Dundas St E",web:"https://www.blogto.com/restaurants/kyoto-katsugyu-toronto/",
  hours:"Almuerzo de 12 a 3 PM y cena desde las 5 PM. El 24 confirmá en Google Maps.",
  order:"Set de wagyu (~$45 c/u) o el de lomo (~$28). Viene con arroz con cebada, sopa miso, repollo, wasabi fresco y tres salsas. Sellalo poco: un toque por lado en la piedra.",pay:"Tarjeta. Se deja ~15% de propina."},
 rolsan:{name:"Rol San",addr:"388 Spadina Ave",web:"https://rolsan.website",tel:"+14169771128",
  hours:"Dim sum todo el día: de 10 AM a medianoche (viernes y sábado hasta las 3 AM).",
  order:"Har gow (camarón), siu mai, rollos de arroz con camarón y bollos de cerdo BBQ. Pedí 5–6 platitos para los dos.",pay:"Efectivo y tarjeta."},
 casaloma:{name:"Casa Loma",addr:"1 Austin Terrace",web:"https://casaloma.ca",
  hours:"Christmas at the Castle: de 9:30 AM a 5 PM, última entrada 4:30. Confirmá que abra el 1 de enero.",
  entry:"Por fuera y desde la entrada: gratis. Adentro: ~$45 + impuestos c/u, mejor comprado online. No está en su CityPASS (eligieron zoo, AGO y ROM).",
  order:"Adentro: el pasadizo secreto a las caballerizas, las torres (escaleras angostas) y el gran salón decorado."},
 baldwinsteps:{name:"Baldwin Steps",addr:"Spadina Rd y Davenport Rd",
  hours:"Abierto siempre. Atardecer el 1 de enero ~4:50 PM.",
  entry:"Gratis. Los escalones pueden tener hielo: bajen por el lado de la baranda."},
 bentway:{name:"The Bentway · pista de patinaje",addr:"250 Fort York Blvd",web:"https://thebentway.ca/event/winter-skating",
  hours:"Del 12 dic al 3 ene: todos los días de 12 a 9 PM. Temporada hasta el 28 feb.",
  entry:"Patinar es gratis. Alquilan patines, cascos, gorros y guantes ahí."},
 holidayhills:{name:"Holiday Hills · STACKT market",addr:"28 Bathurst St",web:"https://stacktmarket.com/holiday-hills/",
  hours:"En 2025: de 12 a 10 PM hasta el 28 dic, cerrado los lunes. Confirmá las fechas 2026.",
  entry:"Gratis. Las bebidas y la comida de los contenedores se pagan aparte."},
 vvweston:{name:"Value Village · Weston Rd",addr:"2549 Weston Rd",web:"https://stores.savers.com/on/toronto/valuevillage-thrift-store-2179.html",
  hours:"Lunes a sábado de 9 AM a 9 PM, domingo de 10 AM a 8 PM. No publica horario de feriados.",
  order:"Chaquetas, hoodies y jeans primero: es lo que más rota.",pay:"Tarjeta y efectivo."},
 epoch:{name:"Mercado europeo · Ritz-Carlton",addr:"181 Wellington St W",
  entry:"Entrar es gratis."},
 greta:{name:"GRETA Bar",addr:"590 King St W",
  entry:"Los juegos se pagan aparte: pónganse un tope antes de entrar."},
 airbnb:{addr:"Fort York Blvd (la dirección exacta está en tu app de Airbnb)",web:"https://www.airbnb.com.co/rooms/1678874488020539606",
  hours:"Check-in jue 24: 2:10 PM, llegada autónoma. Temprano (desde las 2 PM) o salida tarde: $30 por hora, pedilo con un día de anticipación.",
  entry:"Registro del edificio obligatorio 48 h antes: nombre, foto del pasaporte, teléfono, correo y hora de llegada."},
 loblawslk:{addr:"15A Bathurst St · edificio del reloj",web:"https://www.loblaws.ca",
  hours:"8 AM – 10 PM. 24 dic: cierra temprano. 25 dic y 1 ene: cerrado.",
  order:"Lista: huevos, pan, fruta, café, yogurt, cosas para sándwiches (picnic del zoo), pasta, un pollo asado para Navidad y snacks para el día de Niagara."},
 nps:{name:"Nathan Phillips Square",addr:"100 Queen St W",hours:"La plaza está abierta siempre; el letrero TORONTO se ilumina de noche."},
 torontozoo:{name:"Toronto Zoo",addr:"2000 Meadowvale Rd, Scarborough",web:"https://www.torontozoo.com",
  hours:"25 dic: 11 AM – 4 PM. Resto de las fiestas: 9:30 AM – 4:30 PM.",entry:"CityPASS, sin reserva."},
 alfies:{name:"Alfie's Sandwiches + Market",addr:"36 Baldwin St",
  hours:"Martes a domingo, 11 AM – 7 PM. Se agota antes de cerrar: lleguen al mediodía.",
  order:"Salame Inferno ($20) o la Laura con burrata entera ($27). Uno grande alcanza para los dos."},
 livestock:{name:"Ruta hype de Spadina",addr:"Livestock 112 Spadina · Stüssy 241 Spadina · Nomad 310 Spadina · OD 273 Queen W"},
 blackmarket:{name:"Vintage de Queen West",addr:"Black Market 256 Queen W · Curato 692 Queen W · Value Village Boutique 639 Queen W"},
 graffiti:{name:"Graffiti Alley",addr:"Rush Lane, detrás de Queen St W entre Spadina y Portland",hours:"Calle abierta. Con luz, antes de las 4:45."},
 kinton:{name:"Kinton Ramen · Queen & Spadina",addr:"402 Queen St W",tel:"+1 647-350-8666",web:"https://www.kintonramen.com/location/kinton-ramen-queen-spadina",menu:"https://www.kintonramen.com/menu/",
  hours:"Todos los días, 11:30 AM – 10:30 PM.",order:"Ramen de cerdo con caldo shoyu o miso. Para compartir: gyoza o karaage."},
 finalrentals:{name:"Final Rentals · oficina de Mississauga",addr:"996 Westport Crescent, unidad 2B, Mississauga",tel:"+1 647-298-3251",
  hours:"Oficina lun–vie 10 AM – 6 PM. La recogida del domingo 27 es fuera de horario (ya pagada).",
  entry:"Mostrador: C$172 a la tarjeta de crédito + depósito retenido de C$350. Llevá licencia física y pasaporte."},
 kensington:{name:"Kensington Market",addr:"Kensington Ave y Augusta Ave",hours:"Las tiendas abren ~11 AM – 7 PM.",
  order:"Vintage: Courage My Love (14 Kensington), Exile (62 Kensington), Public Butter y Bungalow en Augusta."},
 sevenlives:{name:"Seven Lives Tacos y Mariscos",addr:"69 Kensington Ave",ig:"https://www.instagram.com/sevenlivesto/",
  hours:"Todos los días, ~12 – 8 PM (confirmá ese día).",
  order:"El Gobernador (marlín ahumado, camarón y queso) y el de pescado Baja. Probá sus tres salsas de la casa.",pay:"Llevá efectivo por si acaso."},
 wonderland:{name:"Canada's Wonderland · WinterFest",addr:"1 Canada's Wonderland Dr, Vaughan",web:"https://www.sixflags.com/canadaswonderland/events/winterfest",
  hours:"Fechas selectas hasta el 3 ene. El 27 las fuentes no coinciden (12–8 PM o 3–9 PM): confirmalo en el calendario del parque.",
  entry:"Desde $39 + impuestos c/u, más barato online. Parqueo pagado."},
 ago:{name:"Art Gallery of Ontario (AGO)",addr:"317 Dundas St W",web:"https://ago.ca",
  hours:"28 dic: 10:30 AM – 5:30 PM (patrón 2025). Cerrado el 25.",entry:"CityPASS, reservado para el 28 sin hora."},
 sherway:{name:"CF Sherway Gardens",addr:"25 The West Mall, Etobicoke",web:"https://shops.cadillacfairview.com/property/cf-sherway-gardens",
  order:"Almuerzo en el food court (~$30 los dos) y rebajas de Boxing Week."},
 conservatory:{name:"Centennial Park Conservatory",addr:"151 Elmcrest Rd, Etobicoke",hours:"Todos los días 10 AM – 5 PM (última entrada 4:45).",entry:"Gratis."},
 kinka:{name:"Kinka Izakaya Original",addr:"398 Church St",tel:"+1 416-977-0999",web:"https://kinkaizakaya.getbento.com/location/kinka-izakaya",
  res:"https://www.opentable.com/r/kinka-izakaya-original-toronto-1",
  hours:"Dom–jue 5 – 10:30 PM · vie–sáb 5 PM – 12 AM. Las mesas tienen límite de ~90 min.",
  order:"Salmón aburi, karaage y bibimbap en olla caliente. Te reciben gritando: es parte del show."},
 niagara:{name:"Horseshoe Falls · Table Rock",addr:"Table Rock Centre, 6650 Niagara Pkwy",web:"https://www.niagaraparks.com",
  hours:"Mirador abierto siempre. Las cataratas se iluminan cada noche desde ~4:30 PM."},
 cliftonhill:{name:"Clifton Hill",addr:"Clifton Hill, Niagara Falls",web:"https://www.cliftonhill.com",
  order:"Algo rápido y una vuelta a pie viendo los neones. Sin Fun Pass: eran $79 los dos."},
 butterfly:{name:"Butterfly Conservatory",addr:"2565 Niagara Pkwy",web:"https://www.niagaraparks.com/visit/attractions/butterfly-conservatory",
  hours:"Abre todo el año, sin hora fija de entrada.",entry:"$25 c/u + 13% de impuesto (~$56 los dos)."},
 wfol:{name:"Winter Festival of Lights",addr:"Niagara Pkwy, Queen Victoria Park y Fallsview",web:"https://www.niagarafallstourism.com",
  hours:"Todas las noches desde ~5 PM, hasta el 10 ene.",entry:"Gratis."},
 horseshoe:{name:"Fuegos sobre las cataratas",addr:"Queen Victoria Park, Niagara Falls",web:"https://www.niagarafallstourism.com/fireworks/",
  hours:"Todas las noches del 18 dic al 2 ene a las 8 PM, 5 minutos. Show de luces sobre el agua a las 6, 7 y 8.",entry:"Gratis. Solo si el clima está bien: con nieve, salgan a las 6."},
 yorkdale:{name:"Yorkdale Shopping Centre",addr:"3401 Dufferin St",web:"https://yorkdale.com",
  hours:"Horario normal: lun–sáb 10 AM – 9 PM, dom 11 – 7. El 31 cierra temprano.",entry:"Parqueo gratis."},
 mistaboiga:{name:"Mista Boiga",addr:"191 Geary Ave",ig:"https://www.instagram.com/mista.boiga/",
  hours:"El horario lo publican en su Instagram. Tienen app para saltarse la fila.",
  order:"Smash burgers en tres sabores: la clásica all-dressed es la apuesta segura."},
 rom:{name:"Royal Ontario Museum (ROM)",addr:"100 Queen's Park",web:"https://www.rom.on.ca",
  hours:"Fiestas: ~10 AM – 5:30 PM. Cerrado el 25.",entry:"CityPASS, reservado para el 30 sin hora. Entrá por Queen's Park."},
 kith:{name:"Kith Toronto",addr:"78 Yorkville Ave",web:"https://ca.kith.com/pages/kith-toronto",
  hours:"Lun–sáb 11 AM – 8 PM, dom 11 – 7. 31 dic: 11 – 7 · 1 ene: 11 – 6."},
 capsule:{name:"Capsule + Out This World",addr:"Capsule: 69 Yorkville Ave · OTW: Bloor St"},
 maximes:{name:"Maxime's",addr:"77 Portland St",tel:"+1 647-484-7476",web:"https://maximestoronto.com",menu:"https://maximestoronto.com/food-menu/",
  res:"https://www.opentable.com/r/maximes-toronto-2",hours:"Todos los días, 5 PM – 2 AM. DJ desde las 8:30.",
  order:"Vos: wagyu australiano NY striploin 6 oz ($79). Jime: las 3 mini wagyu burgers ($24). Papas para compartir. ~$150 con impuesto y propina."},
 upexpress:{name:"UP Express · Union Station",addr:"Union Station, 65 Front St W",web:"https://www.upexpress.com",
  hours:"Cada 15 min; 25 min a Pearson.",entry:"$9.25 tocando tarjeta (ticket de papel $12.35). Cada uno con su tarjeta, la misma para entrar y salir."},
 distillery:{name:"Distillery Winter Village",addr:"55 Mill St",web:"https://thedistillerywintervillage.com",
  hours:"Hasta el 3 ene, desde el mediodía; cierra 9 PM (10 PM vie–sáb). Cerrado el 25.",
  entry:"Gratis de día; algunas horas pico piden ticket desde $16. La fiesta de la noche del 31 es aparte.",order:"BeaverTails y chocolate caliente."},
 cntower:{name:"CN Tower",addr:"290 Bremner Blvd",web:"https://www.cntower.ca",
  hours:"El 31 abre hasta tarde (en 2025, hasta la 1 AM).",entry:"CityPASS, reservada a las 4:45 PM. Lleguen 4:30 por la fila de seguridad."},
 amsterdam:{name:"Amsterdam Brewhouse",addr:"245 Queens Quay W",tel:"+1 416-504-1020",web:"https://amsterdambeer.com/pages/brewhouse-by-the-lake",
  res:"https://www.opentable.com/amsterdam-brewhouse-and-restaurant",hours:"31 dic: 11 AM – 2 AM. 24 dic: 11 AM – 5 PM. 25: cerrado.",
  order:"Fish and chips y una cerveza de la casa."},
 harbourfront:{name:"Waterfront · Harbourfront",addr:"Queens Quay W"},
 nyefireworks:{name:"Fuegos de Año Nuevo",addr:"Waterfront, Queens Quay",hours:"Medianoche del 31. El TTC es gratis de 7 PM a 8 AM."},
 ripleys:{name:"Ripley's Aquarium of Canada",addr:"288 Bremner Blvd",web:"https://www.ripleys.com/attractions/ripleys-aquarium-of-canada",
  hours:"Abre los 365 días, normalmente 9 AM – 9 PM. El 1 de enero se llena después del mediodía.",entry:"CityPASS, sin reserva."},
 craigs:{name:"Craig's Cookies · Union Station",addr:"Union Station, Front Street Promenade",order:"Una galleta gorda para cada uno; tienen sabores raros que rotan."},
 raptors:{name:"Raptors vs Clippers (opcional)",addr:"Scotiabank Arena, 40 Bay St",web:"https://www.nba.com/raptors",entry:"Ticketmaster. No está en el presupuesto."},
 mattys:{name:"Matty's Patty's Burger Club",addr:"923A Queen St W, frente a Trinity Bellwoods",web:"https://mattyspattysburgerclub.com",ig:"https://www.instagram.com/mattyspattysburgerclub/",
  order:"La doble con queso y la salsa Matty's; el combo con papas ronda los $20. Ventana para llevar: cómanla en el parque."},
 carhartt:{name:"Carhartt WIP Toronto",addr:"49 Ossington Ave",tel:"+1 416-534-9191",web:"https://us.carhartt-wip.com/en-us/stores/toronto",
  hours:"Lun–vie 12 – 7 PM · sáb 11 AM – 7 PM · dom 12 – 6 PM."},
 batch:{name:"Batch Vintage + The General's Store",addr:"Batch: 77 Florence St · General's Store: 146 Brock Ave",hours:"Viernes a domingo desde las 12."}
};

/* Libreta: tips del viaje. Los mismos bloques se ven en el celular (pestaña Libreta) y en la compu (Plan y $). */
window.TIPS = [
 {id:"ahorro",ic:"💸",t:"Plan ahorro",s:"Comida, actividades y transporte más baratos",html:`
<p>Lo que cambió el 14 de diciembre para gastar menos, sin perder lo lindo del viaje.</p>
<h5>Comida: ~$1.170 para los dos (antes ~$1.415)</h5>
<ul><li><b>Desayuno en el Airbnb todos los días.</b> Solo el 24 desayunan afuera (Carousel).</li>
<li><b>Tres cenas en casa:</b> Nochebuena, Navidad y el 1 de enero, cuando casi todo está cerrado.</li>
<li><b>Kyoto Katsugyu se queda</b> el 24: el wagyu que sellan ustedes en la piedra (~$115 los dos).</li>
<li><b>Picnic en el zoo</b> con sándwiches del Airbnb.</li>
<li><b>Las tres cenas lindas se quedan:</b> Kinka (28), Maxime's (30) y Amsterdam (31).</li>
<li><b>Cambios:</b> Pai → Kinton Ramen · Jongro y la poutine → cena en casa · sin Kith Treats · Bonito's cerró → Matty's Patty's.</li></ul>
<h5>Actividades: ~$156 en la puerta</h5>
<ul><li>Wonderland (~$100) y las mariposas (~$56). Sin el Fun Pass de Clifton Hill ($79) y sin comprar trineo ($20).</li>
<li><b>Gratis para llenar los ratos libres:</b> patinar en The Bentway (25 y 1), Holiday Hills (26), Baldwin Steps y Casa Loma por fuera (1), el mercado europeo del Ritz (31). Thrift: Value Village de Weston Rd (28).</li></ul>
<h5>Transporte: ~$115 (antes ~$190)</h5>
<ul><li>Los detalles están en <a href="#" data-tip="moverse">Moverse barato</a>.</li></ul>
<p class="tip-note">Tus números personales (débito, tarjeta y regalos) están en <a href="plata.html">💰 Plata</a>, con contraseña.</p>`},
 {id:"moverse",ic:"🚆",t:"Moverse barato",s:"UP Express a $9.25, tranvía con maletas, TTC",html:`
<ul><li><b>UP Express: tocá tu tarjeta, no compres el ticket.</b> Tocando tarjeta sale $9.25 en vez de $12.35. Cada uno con su propia tarjeta (débito o crédito), y la misma para entrar y para salir. Si la de Jime falla, una tarjeta PRESTO cuesta $4.</li>
<li><b>Con las maletas, tranvía 509.</b> De Union a Fleet St (~15 min) y 5 min a pie al Airbnb. $3.30 c/u en vez de ~$20 de Uber.</li>
<li><b>TTC: $3.30 tocando tarjeta</b>, con transbordo gratis de 2 horas entre bus, tranvía y metro. No compren el pase del día ($13.50): no lo van a usar 5 veces en un día.</li>
<li><b>El auto lo recogés y lo devolvés solo.</b> Son dos pasajes de UP menos.</li>
<li><b>Caminen lo corto.</b> Queen West, Graffiti Alley, la CN Tower y Ripley's quedan a 20–25 min a pie del Airbnb.</li>
<li><b>Noche del 31:</b> el TTC es gratis de 7 PM a 8 AM. Uber después de medianoche sale con tarifa dinámica.</li>
<li><b>Uber solo como plan B</b> (shuttle de la rentadora que no aparece, o tarde y con frío).</li></ul>`},
 {id:"manejo",ic:"🚗",t:"Manejo en invierno",s:"Cómo manejar en nieve y hielo, y la regla de Niagara",html:`
<p>En invierno las llantas agarran mucho menos: en hielo, frenar puede tomar hasta diez veces más distancia. Todo (frenar, girar, acelerar) va más lento y más suave.</p>
<h5>Qué cambia</h5>
<ul><li><b>Hielo negro:</b> una capa fina y transparente que parece asfalto mojado. Se forma primero en puentes, pasos elevados, rampas, en la sombra y de noche cuando baja la temperatura.</li>
<li><b>Nieve compactada y aguanieve:</b> la nieve pisada patina y el aguanieve jala el auto hacia un lado.</li>
<li><b>Llantas:</b> las normales se endurecen bajo ~7° y agarran menos; las de invierno se mantienen blandas. Preguntá en Final Rentals si el Camry tiene llantas de invierno.</li>
<li><b>Visibilidad:</b> las rachas de nieve llegan rápido y la sal ensucia el parabrisas.</li></ul>
<h5>Cómo manejan los que saben</h5>
<ol><li><b>Más lento y más distancia:</b> 8–10 segundos detrás del de adelante, no 2–3.</li>
<li><b>Suave:</b> nada brusco. Una cosa a la vez: frenás en recta antes de la curva, girás, y acelerás suave al salir.</li>
<li><b>ABS:</b> en una emergencia, pisá fuerte y mantenelo. No bombees. El pedal vibra y suena: es normal. Seguí mirando y girando hacia donde querés ir.</li>
<li><b>Si patina:</b> soltá el acelerador y el freno, mirá hacia donde querés ir (no a lo que vas a chocar) y girá suave hacia allá.</li>
<li><b>Puentes y rampas = hielo:</b> no frenes ni cambies de carril encima.</li>
<li><b>Sin control de crucero</b> con nieve o pavimento mojado.</li>
<li><b>Carril derecho:</b> dejá que pasen los locales. Nunca pases una quitanieves.</li>
<li><b>Auto listo:</b> líquido limpiaparabrisas de invierno, toda la nieve afuera (techo incluido), luces encendidas, medio tanque o más, teléfono cargado y abrigos adentro.</li>
<li><b>Si se pone feo, parás:</b> una gasolinera o un Tim Hortons, y esperás. Así hacen los de acá.</li>
<li><b>Cansado no:</b> que Jime te vaya hablando y, si te empezás a apagar, te orillás.</li></ol>
<h5>Antes de arrancar</h5>
<ul><li><b>Práctica del 27:</b> al recoger el auto, en el parqueo vacío de la oficina, frená fuerte una o dos veces a baja velocidad para sentir el ABS.</li>
<li><b>Regla de Niagara (29):</b> pronóstico despejado → se quedan a los fuegos de las 8 y vuelven ~9:45. Nieve o lluvia helada → salen a las 6, sin discusión. Revisá <a href="https://511on.ca" target="_blank" rel="noopener">511on.ca</a> antes de volver.</li></ul>`},
 {id:"comida",ic:"🛒",t:"Súper y comida",s:"Dónde comprar, qué días cierra todo",html:`
<ul><li><b>Loblaws Lakeshore</b> (15A Bathurst, 8 min a pie): el súper grande. De 8 AM a 10 PM.</li>
<li><b>Farm Boy</b> (29 Bathurst, 9 min): comida lista y ensaladas para una cena sin cocinar.</li>
<li><b>Navs Grocery</b> (3 min) para básicos y <b>Little Basket</b> en Queens Quay, abierto 24 horas.</li>
<li><b>Feriados:</b> el 24 el súper y el LCBO cierran temprano; el 25 y el 1 de enero está casi todo cerrado. Compra grande el 24 después del check-in y otra el 31 (la hace Jime mientras devolvés el auto).</li>
<li><b>Food courts y mostradores:</b> sin propina. En restaurante con mesero, 15%.</li></ul>`},
 {id:"propina",ic:"💵",t:"Propina",s:"No viene en la factura como en Costa Rica",html:`
<ul><li>En Canadá la propina <b>no viene incluida</b>. La ley no la obliga, pero en restaurante con mesero se da siempre.</li>
<li><b>Con mesero: 15%</b>, 18% si estuvo excelente. Así viene en el presupuesto.</li>
<li>Calculala sobre el <b>subtotal antes del impuesto</b>. La maquinita sugiere 18/20/25% sobre el total: tocá <b>Custom</b> o <b>%</b> y poné 15.</li>
<li>Si la factura ya dice <b>Gratuity</b> o <b>Service charge</b>, no des otra vez (pasa a veces en Año Nuevo).</li>
<li><b>Mostrador, Tim Hortons, food courts y para llevar:</b> 0%. Tocá "No tip" sin pena.</li>
<li><b>Bar:</b> $1–2 por bebida. <b>Uber:</b> opcional, 10% si ayudó con maletas.</li></ul>`},
 {id:"auto",ic:"🔑",t:"Auto · Final Rentals",s:"Recogida el 27, devolución el 31",html:`
<ul><li><b>Dónde:</b> 996 Westport Crescent, unidad 2B, Mississauga. <b>No es en la terminal.</b></li>
<li><b>Recogida, dom 27, 11 AM (vas solo):</b> 509 a Union → UP Express a Pearson Terminal 1 → llamá al <a href="tel:+16472983251">+1 647-298-3251</a> y deciles en qué puerta estás → su shuttle gratis te lleva (~10 min). Confirmalo el sáb 26: el domingo están fuera de horario.</li>
<li><b>Devolución, jue 31, 11 AM (vas solo):</b> la misma oficina, con la gasolina como te lo dieron. Shuttle a la Terminal 1 → UP Express a Union.</li>
<li><b>Plata:</b> C$408.40 ya pagados · <b>C$172</b> en el mostrador, a la tarjeta · <b>C$350</b> de depósito retenido que liberan unos días después.</li>
<li><b>Llevá:</b> licencia física, pasaporte y tarjeta de crédito a tu nombre.</li>
<li><b>Parqueo de noche (27–30):</b> Green P Fleet &amp; Strachan (271), 800 Fleet St, máx. $15 por 12 h. Plan B: Green P Bentway (266), enfrente.</li>
<li><b>Plan B:</b> Uber del Airbnb a la oficina (~25 min, ~C$50).</li></ul>`},
 {id:"airbnb",ic:"🏠",t:"Airbnb · Fort York",s:"Reglas, súper cerca y cómo moverse",html:`
<ul><li>Depa entero de 1 cuarto + estudio en Fort York Blvd, entre el fuerte y el lago. ✅ Pagado.</li>
<li><b>Registro del edificio obligatorio 48 h antes.</b> Llegada temprano (desde las 2 PM) y salida tarde a $30 por hora, con un día de anticipación.</li>
<li>Sin zapatos adentro, prohibido fumar (multa de $500), sin visitas y silencio desde las 10 PM (11 PM el finde).</li>
<li><b>Comer a pie:</b> Parisco Cafe (2 min), The Morning After (10 min), Old York Tavern (8 min), Wellington Market en The Well (13 min).</li>
<li><b>Planes cerca:</b> Holiday Hills en STACKT (8 min), Fort York y The Bentway, King West y Queens Quay.</li>
<li><b>Moverse:</b> tranvía 509 en Fleet St (~5 min a pie) a Union en ~15 min; 511 Bathurst al norte para Queen West.</li></ul>`},
 {id:"citypass",ic:"🎟️",t:"CityPASS",s:"Zoo, AGO, ROM, CN Tower y Ripley's",html:`
<ul><li><b>Zoo · vie 25,</b> 11 AM – 4 PM, sin reserva. Acá empieza a correr la CityPASS: 9 días seguidos.</li>
<li><b>AGO · lun 28,</b> reservado sin hora: entren a las 10:30.</li>
<li><b>ROM · mié 30,</b> reservado sin hora: a la 1:30, entre Mista Boiga y Kith.</li>
<li><b>CN Tower · jue 31 a las 4:45 PM</b>: justo el atardecer. Lleguen 4:30.</li>
<li><b>Ripley's · vie 1 ene,</b> sin reserva: a las 11, antes de que se llene.</li>
<li>Guardá los códigos offline en el teléfono. Casa Loma no entra.</li></ul>`},
 {id:"equipaje",ic:"🧳",t:"Equipaje",s:"Lo que incluye el e-ticket",html:`
<ul><li><b>1 artículo personal cada uno</b> (mochila de 13×31×43 cm) y <b>1 maleta documentada de 23 kg</b> a nombre de Moises. No incluye carry-on de cabina.</li>
<li>Con el shopping, la maleta es para los dos. Revisá en la app de Kiwi que aplique también a la vuelta.</li>
<li>Si van a comprar mucho, cotizá una segunda maleta antes de viajar: en el aeropuerto sale más cara.</li></ul>`},
 {id:"vuelos",ic:"✈️",t:"Vuelos",s:"PD790 y TS112, tarifa Saver",html:`
<ul><li><b>Ida:</b> Porter PD790 · SJO mié 23 dic 11:55 PM → YYZ jue 24 dic 6:10 AM.</li>
<li><b>Vuelta:</b> Air Transat TS112 · YYZ sáb 2 ene 7:20 PM → SJO 11:50 PM.</li>
<li>Tarifa Saver: no se puede cambiar. Para Air Transat, Kiwi pide los datos de pasajeros 24 h antes.</li></ul>`},
 {id:"zaza",ic:"🌿",t:"Zaza · reglas",s:"Solo tiendas legales",html:`
<ul><li>Solo tiendas legales (las del mapa): cierran a más tardar a las 11 PM, así que una "dispensary 24 horas" no es legal.</li>
<li>Hay que tener 19+ y llevar el pasaporte. Máximo 30 g encima.</li>
<li>Nada en el auto, ni de pasajero, y no se maneja después.</li>
<li>En el Airbnb está prohibido fumar (multa de $500): afuera.</li>
<li>No lo lleven en el vuelo de vuelta: sacarlo de Canadá es ilegal, y en Costa Rica también.</li></ul>`},
 {id:"clima",ic:"🌡️",t:"Clima",s:"Toronto −1° / −8° · Niagara 0° / −6°",html:`
<ul><li><b>Toronto:</b> −1° / −8° típico. El viento del lago hace que se sienta más frío que el número.</li>
<li><b>Niagara Falls:</b> 0° / −6°. La niebla de la catarata moja y se congela: capas y guantes.</li>
<li>El pronóstico real aparece en el Plan cuando faltan menos de 16 días. La ropa está en el <a href="inventario.html">Inventario</a>.</li></ul>`}
];

/* Pendientes antes del viaje: el check se guarda en el teléfono. */
window.TODO = [
 {id:"registro",t:"Registro del edificio",s:"Por el chat de Airbnb a Caldera Stays: nombre de los dos, foto del pasaporte, teléfono, correo y hora de llegada. Máximo el 21 dic.",hot:true},
 {id:"early",t:"Pedir llegada temprano",s:"Desde las 2 PM a $30 la hora, con un día de anticipación. Preguntá primero la hora normal de llegada.",hot:true},
 {id:"shuttle",t:"Confirmar el shuttle de Final Rentals",s:"Llamá el sáb 26 al +1 647-298-3251. Preguntá también si el auto tiene llantas de invierno."},
 {id:"reservas",t:"Confirmar las 3 cenas",s:"Kinka (lun 28, 7:30 PM), Maxime's (mié 30, 7:30 PM) y Amsterdam (jue 31, 7 PM) en OpenTable."},
 {id:"wonderland",t:"Wonderland del 27",s:"Confirmá el horario en el calendario del parque y comprá la entrada online."},
 {id:"citypass",t:"CityPASS offline",s:"Guardá los códigos en el teléfono antes de salir."},
 {id:"offline",t:"Guardar el mapa offline",s:"Con Wi-Fi, en esta Libreta (más abajo)."},
 {id:"kiwi",t:"Datos para Air Transat",s:"Mandale los datos de pasajeros a Kiwi el 1 de enero (24 h antes)."},
 {id:"tarjetas",t:"Tarjeta de Jime para el UP Express",s:"Que pruebe pagar algo en línea en dólares canadienses; si falla, compran una PRESTO de $4 en el aeropuerto."}
];
