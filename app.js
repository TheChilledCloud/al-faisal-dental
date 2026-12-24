'use strict';

const $ = selector => document.querySelector(selector);
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
const pair = ([en, ar]) => '<span>' + en + '</span><span lang="ar" dir="rtl">' + ar + '</span>';
const shot = ({category, photo}) => `<span aria-hidden="true" class="shot" style="background-image:url(images/${category}.webp);background-position:${photo % 2 * 100}% ${Math.floor(photo / 2) * 100}%"></span>`;
const byId = Object.fromEntries(products.map(p => [p.id, p]));
const key = 'al-faisal:inquiry:v1';
const list = new Map();
const query = $('#query');
const notes = $('#notes');
let filter = 'all';
let expanded = false;

try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Array.isArray(saved?.lines)) {
    for (const {id, variant, count} of saved.lines) {
      if (Number.isInteger(variant) && byId[id]?.variants?.[variant] && Number.isInteger(count) && count > 0 && count <= 999) {
        list.set(id + '-' + variant, {id, variant, count});
      }
    }
    if (typeof saved.notes === 'string') notes.value = saved.notes.slice(0, 1200);
  }
} catch { /* The list works in memory when browser storage is disabled. */ }

function updateCount() {
  const count = [...list.values()].reduce((total, item) => total + item.count, 0);
  $('#amount').textContent = count;
  $('#open-list').setAttribute('aria-label', 'Inquiry list / قائمة الاستفسار (' + count + ')');
}

function persist() {
  updateCount();
  $('#manual').hidden = true;
  $('#feedback').textContent = '';
  try {
    localStorage.setItem(key, JSON.stringify({lines:[...list.values()], notes:notes.value}));
  } catch {
    $('#feedback').textContent = 'Save before closing this page. / احفظ نسخة قبل إغلاق الصفحة.';
  }
}
updateCount();

const normalize = s => s.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f\u0670]/g, '')
  .replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x));
const index = new Map(products.map(p => [p.id, normalize([p.name, p.keywords, p.unit, categories[p.category], ...p.variants].flat().join(' '))]));

$('#filters').innerHTML = Object.entries(categories).map(([id, title]) =>
  `<button data-filter="${id}" class="duo">${pair(title)}</button>`).join('');

function showProducts() {
  const words = normalize(query.value.trim()).split(/\s+/);
  const hits = products.filter(p => (filter === 'all' || p.category === filter) &&
    words.every(word => index.get(p.id).includes(word)));
  $('#filters').querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', button.dataset.filter === filter));
  $('.search label').hidden = !!query.value;
  $('#reset-query').hidden = !query.value;
  $('#more').hidden = expanded || hits.length <= 8;
  $('#no-results').hidden = !!hits.length;
  $('#result-status').textContent = hits.length + ' products / عدد المنتجات ' + hits.length;
  $('#grid').innerHTML = hits.slice(0, expanded ? hits.length : 8).map(p =>
    `<button class="item" data-id="${p.id}" aria-haspopup="dialog">
      <span class="photo">${shot(p)}<span class="round">${icon('add')}</span></span>
      <span class="pair item-name">${pair(p.name)}</span>
      <span class="pair unit">${pair(p.unit)}</span>
    </button>`).join('');
}
showProducts();
query.addEventListener('input', () => { expanded = false; showProducts(); });
$('#filters').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  filter = btn.dataset.filter;
  expanded = false;
  showProducts();
});
$('#reset-query').onclick = () => { query.value = ''; showProducts(); query.focus(); };
$('#clear').onclick = () => { filter = 'all'; expanded = false; $('#reset-query').click(); };
$('#more').onclick = () => {
  expanded = true;
  showProducts();
  const first = $('#grid').children[8];
  first.focus({preventScroll:true});
  first.scrollIntoView({block:'start'});
};

function openPanel(panel) {
  const active = $('dialog[open]');
  if (active && active !== panel) active.close();
  panel.showModal();
  panel.scrollTop = 0;
}
$('#open-menu').onclick = () => openPanel($('#nav'));
$('#open-search').onclick = () => query.focus({preventScroll:true});
$('#open-list').onclick = openList;
$('[data-list]').onclick = openList;
document.querySelectorAll('dialog').forEach(d => {
  d.addEventListener('click', e => {
    if (e.target.closest('[data-close], a')) d.close();
    if (e.target !== d) return;
    const r = d.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
  });
});

function stepper(n) {
  return `<div class="stepper">
    <button type="button" data-step="-1" aria-label="Decrease / إنقاص" ${n === 1 ? 'disabled' : ''}>${icon('sub')}</button>
    <input type="number" min="1" max="999" step="1" inputmode="numeric" value="${n}" aria-label="Quantity / الكمية" required>
    <button type="button" data-step="1" aria-label="Increase / زيادة" ${n === 999 ? 'disabled' : ''}>${icon('add')}</button>
  </div>`;
}
function adjust(input, delta) {
  const n = Math.min(999, Math.max(1, (Math.round(Number(input.value)) || 1) + delta));
  input.value = n;
  input.previousElementSibling.disabled = n === 1;
  input.nextElementSibling.disabled = n === 999;
  const row = input.closest('[data-row]');
  if (row) {
    list.get(row.dataset.row).count = n;
    persist();
  }
}
document.addEventListener('click', e => {
  const step = e.target.closest('[data-step]');
  if (step) adjust(step.parentElement.querySelector('input'), +step.dataset.step);
});
document.addEventListener('change', e => {
  if (e.target.matches('.stepper input')) adjust(e.target, 0);
});

function openProduct(p) {
  $('#detail').innerHTML = `
    <div class="product-art">${shot(p)}</div>
    <form>
      <p class="pair category">${pair(categories[p.category])}</p>
      <h2 class="pair" id="product-name">${pair(p.name)}</h2>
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
  const form = $('#detail form');
  form.onsubmit = e => {
    e.preventDefault();
    const variant = +form.elements.variant.value;
    const row = p.id + '-' + variant;
    const count = (list.get(row)?.count || 0) + +form.querySelector('input[type=number]').value;
    if (count > 999) {
      $('.warning').innerHTML = pair(['Up to 999 per option, including items already on your list.', 'الحد الأقصى لكل خيار ٩٩٩ بما في ذلك الكميات المضافة سابقًا.']);
      return;
    }
    list.set(row, {id:p.id, variant, count});
    persist();
    openList();
  };
  openPanel($('#product'));
}
$('#grid').onclick = e => {
  const btn = e.target.closest('[data-id]');
  if (btn) openProduct(byId[btn.dataset.id]);
};

function drawList() {
  $('#export').hidden = !list.size;
  $('#manual').hidden = true;
  $('#feedback').textContent = '';
  $('#lines').innerHTML = !list.size
    ? `<div class="blank">${icon('list')}<p class="pair">${pair(['Your list is empty. Choose a product to get started.', 'قائمتك فارغة. اختر منتجًا لإضافته إليها.'])}</p></div>`
    : [...list].map(([row, {id, variant, count}]) => {
      const p = byId[id];
      return `<div class="line" data-row="${row}">
        ${shot(p)}
        <div>
          <h3 class="pair">${pair(p.name)}</h3>
          <p class="pair unit">${pair(p.unit.map((u,i) => u + ' · ' + p.variants[variant][i]))}</p>
          <div class="edit">${stepper(count)}
            <button type="button" class="remove duo">${pair(['Remove', 'حذف'])}</button>
          </div>
        </div>
      </div>`;
    }).join('');
}
function openList() {
  drawList();
  openPanel($('#basket'));
}
$('#lines').onclick = e => {
  const remove = e.target.closest('.remove');
  if (remove) {
    list.delete(remove.closest('[data-row]').dataset.row);
    drawList();
    persist();
    ($('#lines button:not(:disabled)') || $('[data-browse]')).focus({preventScroll:true});
  }
};
notes.addEventListener('input', persist);

function inquiryText() {
  const lines = ['Al-Faisal Dental Supplies  |  الفيصل لتجهيزات طب الأسنان',
    'Homs, Syria  |  حمص، سوريا', '', 'Price and availability inquiry  |  استفسار عن الأسعار والتوافر', ''];
  for (const {id, variant, count} of list.values()) {
    const p = byId[id];
    lines.push(count + ' × ' + p.name[0] + ' — ' + p.variants[variant][0] + ' (' + p.unit[0] + ')',
      '‏' + p.name[1] + ' — ' + p.variants[variant][1] + ' (' + p.unit[1] + ') × ' + count.toLocaleString('ar-EG'), '');
  }
  if (notes.value.trim()) lines.push('Notes  |  ملاحظات', notes.value.trim());
  return lines.join('\n');
}
$('#copy').onclick = async () => {
  const text = inquiryText();
  try {
    await navigator.clipboard.writeText(text);
    $('#feedback').textContent = 'Copied / تم النسخ';
  } catch {
    const manual = $('#manual');
    manual.value = text;
    manual.hidden = false;
    manual.select();
    $('#feedback').textContent = 'Copy the selected text / انسخ النص المحدّد';
  }
};
$('#download').onclick = () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\ufeff',inquiryText()], {type:'text/plain;charset=utf-8'}));
  link.download = 'Al-Faisal-inquiry.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
};
function preparePrint() {
  $('#printout').textContent = inquiryText();
}
window.addEventListener('beforeprint', preparePrint);
$('#print').onclick = () => { preparePrint(); window.print(); };

const header = $('#header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 24), {passive:true});
