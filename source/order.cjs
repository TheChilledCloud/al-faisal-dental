const {categories} = require('../products');
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
const escapeAttr = text => String(text).replaceAll('&', '&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const pair = ([en,ar]) => `<span data-en="${escapeAttr(en)}">${ar}</span>`;
const shot = ({category, photo, sheet}) => `<span aria-hidden="true" class="shot" style="background-image:url(images/${sheet || category}.webp);background-position:${photo % 2 * 100}% ${Math.floor(photo / 2) * 100}%"></span>`;
function stepper(n) {
  return `<div class="stepper">
    <button type="button" data-step="-1" aria-label="إنقاص" data-en-aria-label="Decrease" ${n === 1 ? 'disabled' : ''}>${icon('sub')}</button>
    <input type="number" min="1" max="999" step="1" inputmode="numeric" value="${n}" aria-label="الكمية" data-en-aria-label="Quantity" required>
    <button type="button" data-step="1" aria-label="زيادة" data-en-aria-label="Increase" ${n === 999 ? 'disabled' : ''}>${icon('add')}</button>
  </div>`;
}
function orderForm(p) {
  return `
    <div class="product-art">${shot(p)}</div>
    <form data-product="${p.id}">
      <p class="category">${pair(categories[p.category])}</p>
      <h1 id="product-name">${pair(p.name)}</h1>
      <p class="unit">${pair(p.unit)}</p>
      <p class="description">${pair(p.description)}</p>
      <fieldset>
        <legend class="sr"><span data-en="Options">الخيارات</span></legend>
        ${p.variants.map(([en,ar],i) =>
          `<label><input type="radio" name="variant" value="${i}" ${i ? '' : 'checked'}><span class="choice">${en === ar ? en : pair([en,ar])}</span></label>`
        ).join('')}
      </fieldset>
      <div class="quantity"><span data-en="Quantity">الكمية</span>${stepper(1)}</div>
      <p class="warning" role="alert"></p>
      <button type="submit" class="button">${icon('add')}${pair(['Add to list','أضف إلى القائمة'])}</button>
    </form>`;
}
module.exports = {escapeAttr,orderForm,icon,pair,shot};
