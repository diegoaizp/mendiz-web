/* ==========================================================================
   F14 MPL — Montajes cerrados (MPL Concept, edición limitada)
   Cuatro montajes MPL de la ficha F14 (f14-sl-slp.html#montajes, filtro «MPL»).
   Los tres acabados de serie se muestran sobre el montaje F14.02C.
   Usado por js/montaje-cerrado.js en montaje-f14-mpl.html (?montaje=<code>).
   ========================================================================== */

(() => {
  const di2_105 = {
    Mandos: 'Shimano 105 Di2 7170',
    Cambio: 'Shimano 105 Di2 7150',
    Desviador: 'Shimano 105 Di2 7150',
    Bielas: 'Shimano 105 7100 34/50',
    Cassette: 'Shimano 105 R7100 11/34',
    Frenos: 'Shimano 105 7170',
    Disco: 'Shimano RT70 140 mm',
  };
  const ultegra = {
    Mandos: 'Shimano Ultegra Di2 R8170',
    Cambio: 'Shimano Ultegra Di2 R8150',
    Desviador: 'Shimano Ultegra Di2 R8150',
    Bielas: 'Shimano Ultegra 34/50 o 36/52',
    Cassette: 'Shimano R8100 11/34',
    Frenos: 'Shimano Ultegra R8170',
    Disco: 'Shimano CL800 160/140 mm',
  };
  const duraAce = {
    Mandos: 'Shimano Dura-Ace Di2 R9270',
    Cambio: 'Shimano Dura-Ace Di2',
    Desviador: 'Shimano Dura-Ace Di2 R9250',
    Bielas: 'Shimano Dura-Ace R9200 36/52',
    Cassette: 'Shimano R8100 12v 11/34',
    Frenos: 'Shimano Dura-Ace R9270',
    Disco: 'Shimano CL900 160/140 mm',
  };
  const metron = 'Vision Metron 5D SMR, integrado';

  // La versión de mayor tamaño no lleva sufijo.
  const foto = (nombre, anchos) => {
    const ruta = 'assets/img/f14-sl-slp/' + nombre;
    const img = ruta + '.webp';
    const srcset = anchos.map((w, i) => (i === anchos.length - 1 ? img : ruta + '-' + w + '.webp') + ' ' + w + 'w').join(', ');
    return { img, srcset, width: anchos[anchos.length - 1] };
  };
  const serie = (nombre) => foto('heros/' + nombre, [900, 1500, 2500]);
  const tarjeta = (nombre, color) => ({ color, ...foto('montajes/' + nombre, [600, 900, 1200, 1600]) });

  const montaje = (code, grupo, desarrollo, ruedas, precio, extra = {}, peso = null) => ({
    code, grupo, desarrollo, ruedas, precio, peso,
    componentes: { Cuadro: 'F14 MPL, carbono monocasco', Grupo: grupo, Desarrollo: desarrollo, ...extra, Ruedas: ruedas },
  });

  window.MENDIZ_MONTAJE_CERRADO = {
    modelo: 'F14 MPL',
    slug: 'f14-mpl',
    coleccion: 'MPL Concept',
    porDefecto: 'F14S.05',
    colores: [
      { id: 'blanco', label: 'Blanco / Oro', sw: 'linear-gradient(90deg, #fff 50%, #cba481 50%)', ...serie('f14-mpl-blanco-oro') },
      { id: 'negro', label: 'Negro mate / Oro', sw: 'linear-gradient(90deg, #18191b 50%, #cba481 50%)', ...serie('f14-mpl-negro-oro') },
      { id: 'verde', label: 'Verde inglés / Oro', sw: 'linear-gradient(90deg, #1d373f 50%, #cba481 50%)', ...serie('f14-mpl-verde-oro') },
    ],
    // Al coincidir color y montaje, conservar los componentes de la tarjeta.
    fotos: {
      'F14S.05': tarjeta('f14s-05', 'verde'),
      'F14.05C': tarjeta('f14s-05c', 'blanco'),
      'F14.01C': tarjeta('f14s-01c', 'verde'),
    },
    montajes: [
      montaje('F14S.05', 'Shimano 105 Di2', '34/50 · 11-34', 'DT Swiss A-1800', 2990, { ...di2_105, Manillar: 'Vision Metron SMR' }),
      montaje('F14.05C', 'Shimano 105 Di2', '34/50 · 11-34', 'Vision TC45 Carbon', 3390, { ...di2_105, Manillar: metron }),
      montaje('F14.02C', 'Shimano Ultegra Di2', '34/50 o 36/52 · 11-34', 'Vision TC45 Carbon', 3890, { ...ultegra, Manillar: metron }, '7,6 kg'),
      montaje('F14.01C', 'Shimano Dura-Ace Di2', '36/52 · 11-34', 'Fulcrum Soniq 42/47', 5130, { ...duraAce, Manillar: metron }, '7,4 kg'),
    ],
  };
})();
