// Las dos pinturas comparten encuadre y acabado. La máscara contiene el peso
// del color secundario, incluidos los degradados y el suavizado de los bordes.
window.MendizOctane = {
  palette(common, model, slug) {
    return {
      ...common,
      capas: `assets/img/${slug}/capas/`,
      serie: model.serie,
      fijas: { sombra: 'sombra', componentes: 'componentes', brillos: 'brillos',
        brillos2: slug === 'ef21' ? 'brillos-secundarios' : null },
      pegatinas: common.pegatinas.map(p => ({ ...p, capa: 'pegatinas-' + p.id })),
      disenos: [...common.disenos, {
        id: 'diseno-5', label: 'Diseño 5', sub: 'Diseño propio de la ' + model.modelo,
        colores2: common.colores.std,
      }],
    };
  },

  compose(primary, secondary, mask) {
    function layer(image, operation) {
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0);
      ctx.globalCompositeOperation = operation;
      ctx.drawImage(mask, 0, 0);
      return canvas;
    }
    const result = layer(primary, 'destination-out');
    const ctx = result.getContext('2d');
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(layer(secondary, 'destination-in'), 0, 0);
    return result;
  },

  present(root, model, slug) {
    const back = root.querySelector('.configurator__back');
    back.href = slug + '.html#montajes';
    back.lastChild.textContent = model.modelo;
    for (const [selector, text] of [
      ['.configurator__ghost', model.modelo], ['#configurator-title span', model.modelo],
      ['.configurator-bar__name strong', model.modelo], ['#configurator-checkout-title', 'Tu ' + model.modelo],
      ['#configurator-info-title', 'Resumen de tu ' + model.modelo],
    ]) root.querySelector(selector).textContent = text;
    document.querySelector('meta[name="description"]').content =
      'Elige el montaje, la talla, el diseño, los colores y el acabado de tu Mendiz ' + model.modelo + '.';
    root.querySelector('[data-configurator-origin]').hidden = true;
    for (const layer of root.querySelectorAll('[data-layer]')) layer.removeAttribute('src');
    root.querySelector('[data-layer="color"]').src = `assets/img/${slug}/${slug}-hero.webp`;
    const gloss = root.querySelector('[data-layer="brillos"]');
    root.querySelector('[data-layer="componentes"]').before(gloss);
    if (slug === 'ef21') {
      const secondary = gloss.cloneNode(false);
      secondary.dataset.layer = 'brillos2';
      gloss.before(secondary);
    }
    // Las tecnologías de la F14 sólo corresponden a su propia ficha.
    const details = root.querySelectorAll('#resumen .faq > details');
    for (const item of [...details].slice(1)) item.remove();
    const geometry = root.querySelector('#geometria');
    const image = new Image();
    image.src = model.geometria;
    image.alt = 'Geometría de la Mendiz ' + model.modelo;
    image.className = 'geometry__image';
    const measurements = document.createElement('table');
    measurements.className = 'geometry-table';
    measurements.innerHTML = '<thead><tr><th>Talla</th><th>Stack (mm)</th><th>Reach (mm)</th></tr></thead><tbody>' +
      model.tallas.map(s => `<tr><th scope="row"><button type="button" data-size-pick="${s.id}">${s.id}</button></th><td>${s.stack}</td><td>${s.reach}</td></tr>`).join('') + '</tbody>';
    geometry.replaceChildren(image, measurements);
  },
};
