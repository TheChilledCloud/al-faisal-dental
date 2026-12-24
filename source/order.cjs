const {categories} = require('../products');
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
const pair = ([en, ar]) => '<span>' + en + '</span><span lang="ar" dir="rtl">' + ar + '</span>';
const shot = ({category, photo, sheet}) => `<span aria-hidden="true" class="shot" style="background-image:url(images/${sheet || category}.webp);background-position:${photo % 2 * 100}% ${Math.floor(photo / 2) * 100}%"></span>`;
function stepper(n) {
  return `<div class="stepper">
    <button type="button" data-step="-1" aria-label="Decrease / إنقاص" ${n === 1 ? 'disabled' : ''}>${icon('sub')}</button>
    <input type="number" min="1" max="999" step="1" inputmode="numeric" value="${n}" aria-label="Quantity / الكمية" required>
    <button type="button" data-step="1" aria-label="Increase / زيادة" ${n === 999 ? 'disabled' : ''}>${icon('add')}</button>
  </div>`;
}
function orderForm(p) {
  return `
    <div class="product-art">${shot(p)}</div>
    <form data-product="${p.id}">
      <p class="pair category">${pair(categories[p.category])}</p>
      <h1 class="pair" id="product-name">${pair(p.name)}</h1>
      <p class="pair unit">${pair(p.unit)}</p>
      <p class="pair description">${pair(p.description)}</p>
      <fieldset>
        <legend class="sr">Options / الخيارات</legend>
        ${p.variants.map(([en,ar],i) =>
          `<label><input type="radio" name="variant" value="${i}" ${i ? '' : 'checked'}><span class="duo">${en === ar ? en : pair([en,ar])}</span></label>`
        ).join('')}
      </fieldset>
      <div class="quantity"><span>Quantity</span>${stepper(1)}<span dir="rtl" lang="ar">الكمية</span></div>
      <p class="pair warning" role="alert"></p>
      <button type="submit" class="button">${icon('add')}${pair(['Add to list','أضف إلى القائمة'])}</button>
    </form>`;
}
module.exports = {orderForm,icon,pair,shot};
