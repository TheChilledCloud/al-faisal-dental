'use strict';

const $ = selector => document.querySelector(selector);
const icon = name => '<svg class="ico" aria-hidden="true"><use href="#i-' + name + '"></use></svg>';
const pair = ([en, ar]) => '<span>' + en + '</span><span lang="ar" dir="rtl">' + ar + '</span>';
const shot = ({category, photo, sheet}) => `<span aria-hidden="true" class="shot" style="background-image:url(images/${sheet || category}.webp);background-position:${photo % 2 * 100}% ${Math.floor(photo / 2) * 100}%"></span>`;
const byId = Object.fromEntries(products.map(p => [p.id, p]));
const key = 'al-faisal:inquiry:v1';
const list = new Map();
const query = $('#query');
const notes = $('#notes');
let filter = 'all';


syncList();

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

if (query) {
  const clean = s => s.toLowerCase().normalize('NFKD').replace(/[\u0640\u064b-\u065f\u0670]/g, '')
    .replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x));
  const terms = new Map(products.map(p=>[p.id,clean([p.name,p.unit,p.keywords,categories[p.category],...p.variants].flat().join(' '))]));
  const params = new URLSearchParams(location.search);
  const items = [...document.querySelectorAll('.item[data-id]')];
  if (Object.hasOwn(categories,params.get('group'))) filter = params.get('group');
  query.value = params.get('q') || '';
  $('#filters').innerHTML = Object.entries(categories).map(([k,v])=>'<button class="duo" data-filter="'+k+'">'+pair(v)+'</button>').join('');
  function renderCatalog(updateUrl=true) {
    const words = clean(query.value.trim()).split(/\s+/);
    let count=0;
    for (const card of items) {
      const p=byId[card.dataset.id];
      card.hidden = (filter!=='all' && p.category!==filter) || !words.every(term=>terms.get(p.id).includes(term));
      if (!card.hidden) count++;
    }
    for (const b of document.querySelectorAll('[data-filter]')) b.setAttribute('aria-pressed', b.dataset.filter===filter);
    $('#no-results').hidden=!!count;
    $('.search label').hidden=!!query.value;
    $('#reset-query').hidden=!query.value;
    $('#result-status').innerHTML=pair([count+' of '+products.length+' products','النتائج '+count.toLocaleString('ar-EG')+' من '+products.length.toLocaleString('ar-EG')]);
    if (updateUrl && location.protocol!=='file:') {
      const next = new URL(location.href);
      next.hash='';
      if(filter==='all') next.searchParams.delete('group');
      else next.searchParams.set('group',filter);
      if(!query.value) next.searchParams.delete('q');
      else next.searchParams.set('q',query.value);
      history.replaceState(null,'',next);
    }
  }
  $('#filters').onclick=e=>{
    const button=e.target.closest('button');
    if(!button) return;
    filter=button.dataset.filter;
    renderCatalog();
  };
  query.oninput=()=>renderCatalog();
  $('#reset-query').onclick=()=>{query.value=''; renderCatalog(); query.focus();};
  $('#clear').onclick=()=>{filter='all'; $('#reset-query').click();};
  renderCatalog(false);
}

function openPanel(panel) {
  const active = $('dialog[open]');
  if (active && active !== panel) active.close();
  panel.showModal();
  panel.scrollTop = 0;
}
$('#open-menu').onclick = () => openPanel($('#nav'));
if (query && location.hash === '#query') query.focus();
$('#open-list').onclick = openList;
document.querySelectorAll('[data-list]').forEach(button => button.onclick = openList);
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

function addItems(lines,form) {
  const warning=form.querySelector('.warning');
  if(!lines.length){
    warning.innerHTML=pair(['Select at least one product.','اختر منتجًا واحدًا على الأقل.']);
    return;
  }
  const pending=new Map(list);
  for(const {id,count,variant} of lines){
    const row=id+'-'+variant;
    const total=(pending.get(row)?.count||0)+count;
    if(!Number.isInteger(total)||total<1||total>999) {
      warning.innerHTML=pair(['Choose 1–999 per option, including items already on your list.','اختر كمية بين ١ و٩٩٩ لكل خيار، شاملة ما أضفته سابقًا.']);
      return;
    }
    pending.set(row,{id,count:total,variant});
  }
  warning.innerHTML='';
  pending.forEach((value,k)=>list.set(k,value));
  persist();
  openList();
}
const productForm=$('[data-product]');
if(productForm){
  productForm.onsubmit=e=>{
    e.preventDefault();
    addItems([{id:productForm.dataset.product,count:+productForm.querySelector('input[type=number]').value,variant:+productForm.elements.variant.value}],productForm);
  };
  $('#add-question').onclick=()=>{
    const text=[...document.querySelectorAll('.lead span')].map((s,i)=>byId[productForm.dataset.product].name[i]+' — '+s.textContent).join('\n');
    const next=[notes.value,text].filter(Boolean).join('\n');
    if(notes.value.includes(text)) $('#question-status').textContent='Already in notes / السؤال موجود في الملاحظات';
    else if(next.length>notes.maxLength) $('#question-status').textContent='Shorten your notes first. / اختصر الملاحظات أولًا.';
    else {
      notes.value=next;
      persist();
      $('#question-status').textContent='Added to inquiry notes / أُضيف السؤال إلى الملاحظات';
    }
  };
}
for(const form of document.querySelectorAll('.kit')){
  for(const checkbox of form.querySelectorAll('input[type=checkbox]')) {
    const toggle=()=>{
      for(const field of checkbox.parentElement.querySelectorAll('select,input[type=number]'))field.disabled=!checkbox.checked;
    };
    checkbox.onchange=toggle;
    toggle();
  }
  form.onsubmit=e=>{
    e.preventDefault();
    const lines=[...form.querySelectorAll('input[type=checkbox]:checked')].map(check=>{
      const row=check.closest('.supply');
      return {id:row.dataset.code,variant:+row.querySelector('select').value,count:+row.querySelector('input[type=number]').value};
    });
    addItems(lines,form);
  };
}
if($('#result')){
  const fields=[...document.querySelectorAll('.calculator input')];
  const calculate=()=>{
    if(!fields.every(x=>x.validity.valid)){
      $('#result').innerHTML=pair(['Enter whole numbers. Pack size must be at least one.','أدخل أعدادًا صحيحة. يجب أن تحتوي العبوة على قطعة واحدة على الأقل.']);
      return;
    }
    const [target,have,size]=fields.map(x=>+x.value);
    const packs=Math.max(0,Math.ceil((target-have)/size));
    const total=packs*size+have;
    $('#result').innerHTML=pair(['Packs to add: '+packs+'<br>Final stock: '+total,'العبوات المطلوبة: '+packs.toLocaleString('ar-EG')+'<br>المجموع بعد الإضافة: '+total.toLocaleString('ar-EG')]);
  };
  $('.calculator').oninput=calculate;
  $('#reset-calc').onclick=()=>{ for(const x of fields)x.value=x.defaultValue; calculate(); };
  calculate();
}

function drawList() {
  $('#export').hidden = !list.size && !notes.value;
  $('#manual').hidden = true;
  $('#feedback').textContent = '';
  $('#lines').innerHTML = !list.size
    ? `<div class="blank">${icon('list')}<p class="pair">${pair(['Your list is empty. Choose a product to get started.', 'قائمتك فارغة. اختر منتجًا لإضافته إليها.'])}</p></div>`
    : [...list].map(([row, {id, variant, count}]) => {
      const p = byId[id];
      return `<div class="line" data-row="${row}">
        ${shot(p)}
        <div>
          <h3><a class="pair" href="product-${id}.html">${pair(p.name)}</a></h3>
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

// Re-read a list restored through browser history or changed in another tab.
function syncList() {
  let saved;
  try { saved=JSON.parse(localStorage.getItem(key)); } catch { return; }
  if (!Array.isArray(saved?.lines)) return;
  list.clear();
  for(const {id,variant,count} of saved.lines) {
    if (Number.isInteger(variant) && byId[id]?.variants?.[variant] && Number.isInteger(count) && count>0 && count<=999) {
      list.set(id+'-'+variant,{id,variant,count});
    }
  }
  notes.value=typeof saved.notes==='string'?saved.notes.slice(0,1200):'';
  updateCount();
  if($('#basket').open) drawList();
}
window.addEventListener('pageshow',e=>{ if(e.persisted) syncList(); });
window.addEventListener('storage',e=>{ if(e.key===key) syncList(); });
const header = $('#header');
addEventListener('scroll', () => header.classList.toggle('scrolled', scrollY > 24), {passive:true});
