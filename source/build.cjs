// Run node source/build.cjs after changing the product list, templates or copy.
const fs = require('node:fs');
const path = require('node:path');
const {categories, products} = require('../products');
const {guides,kits,questions} = require('./content.cjs');
const prompts = require('./questions.cjs');
const {orderForm,icon,pair,shot,escapeAttr} = require('./order.cjs');
const read = name => fs.readFileSync(path.join(__dirname,name + '.html'), 'utf8').trim();
const root = path.dirname(__dirname);
const layout = read('layout').replace('{{icons}}',read('icons')).replace('{{dialogs}}',read('dialogs'));
const brand = ['Al-Faisal Dental Supplies','الفيصل لتجهيزات طب الأسنان'];
const pages = {
  index:['Home','الرئيسية'],catalog:['Catalog','المنتجات'],'clinic-lists':['Clinic lists','قوائم العيادة'],
  guides:['Guides','أدلّة الشراء'],about:['About us','عن الفيصل'],faq:['FAQ','أسئلة شائعة']
};
const chosen = Object.fromEntries(products.map(p=>[p.id,p]));
const label = (text,kind='intro') => `<p class="${kind}">${pair(text)}</p>`;
const heading = (text,tag='h2') => `<${tag} class="heading">${pair(text)}</${tag}>`;
const cta = (href,text) => `<a class="button outline cta" href="${href}">${pair(text)} ${icon('arrow')}</a>`;
const area = (title,inner,tag='h2') => `<section class="wrap area">${heading(title,tag)}${inner}</section>`;
const faqEntry = ([q,a]) => `<details><summary>${pair(q)} ${icon('add')}</summary>${label(a,'answer')}</details>`;
const files = [];
function make(slug,title,description,body,section=slug) {
  const links = Object.entries(pages).map(([id,name])=>{
    const current = id === slug ? ' aria-current="page"' : id === section ? ' class="parent"' : '';
    return `<a href="${id}.html"${current}>${pair(name)}</a>`;
  });
  const values = {
    title: slug==='index' ? brand[1] : title[1]+' | الفيصل',
    titleEn: escapeAttr(slug==='index' ? brand[0] : title[0]+' | Al-Faisal'),
    description: escapeAttr(description[1]),
    descriptionEn: escapeAttr(description[0]),
    rail:`<div class="rail" role="navigation" aria-label="أقسام الموقع" data-en-aria-label="Sections">${links.slice(1).join('')}</div>`,
    nav:links.join('\n      '),
    footlinks:`<div class="footer-links">${links.join('')}</div>`,
    body:'\n'+body+'\n  '
  };
  if(files.includes(slug)) throw Error('Repeated slug '+slug);
  files.push(slug);
  const html=layout.replace(/{{(\w+)}}/g,(_,key)=>values[key]);
  if(/undefined|{{\w+}}/.test(html)) throw Error('Incomplete '+slug);
  fs.writeFileSync(path.join(root,slug+'.html'),html.replace(/[ \t]+$/gm,'')+'\n');
}
function card(p) {
  return `<a class="item" href="product-${p.id}.html" data-id="${p.id}">
    <span class="photo">${shot(p)}<span class="round">${icon('arrow')}</span></span>
    <span class="item-name">${pair(p.name)}</span>
    <span class="unit">${pair(p.unit)}</span>
  </a>`;
}
const grid = ids => `<div class="shelf">${ids.map(id=>card(chosen[id])).join('\n')}</div>`;
const guideArt = g => `<span class="cover art-${g.photo}" aria-hidden="true"></span>`;
function stories(entries,summary=false) {
  return `<div class="stories">${entries.map(g=>`<a href="${g.slug}.html" class="story">
    ${guideArt(g)}
    <div><h2 >${pair(g.title)}</h2>${summary?label(g.intro,'excerpt'):''}</div>
  </a>`).join('')}</div>`;
}
function kitLinks() {
  return `<div class="kit-links">${kits.map(k=>`<a href="clinic-lists.html#${k.slug}">
    <div class="samples">${k.ids.slice(0,3).map(id=>shot(chosen[id])).join('')}</div>
    <h3 >${pair(k.title)}</h3>
    ${label(k.intro,'excerpt')}</a>`).join('')}</div>`;
}
const featured=['mirror','camera','gloves','resin','bowl','turbine','brushes','bibs'];
const disclaimer=['Illustrative products. Confirm specifications and availability before ordering.', 'المنتجات المعروضة نماذج توضيحية. تأكّد من المواصفات والتوافر قبل الطلب.'];
const home = read('hero')
  +area(['Featured products','منتجات مختارة'],label(disclaimer)+grid(featured)+cta('catalog.html',['All products','كل المنتجات']))
  +area(['Clinic lists','قوائم العيادة'],label(['Start with a suggested list, then choose the items and quantities you need.', 'ابدأ بقائمة مقترحة وعدّل الأصناف والكميات لتناسب احتياجاتك.'])+kitLinks())
  +area(['Buying guides','أدلّة الشراء'],stories(guides)+cta('guides.html',['Explore guides','تصفّح الأدلّة']))
  +read('profile').replace('</section>',cta('about.html',['More about us','المزيد عن الفيصل'])+'</section>')
  +read('faq').replace('</section>',cta('faq.html',['All questions','كل الأسئلة'])+'</section>');
make('index',pages.index,['Explore instruments, equipment and lab supplies from Al-Faisal in Homs, Syria.', 'تصفّح أدوات وأجهزة ومواد المخبر لدى الفيصل لتجهيزات طب الأسنان في حمص، سوريا.'],home);
make('catalog',pages.catalog,['Search our bilingual dental supply catalog by product, size or category.', 'ابحث عن المنتجات حسب الاسم أو المقاس أو الفئة.'],
  read('catalog').replace('{{cards}}',products.map(card).join('\n')));

const guideByCategory = {equipment:1,materials:2,consumables:0,lab:3,instruments:1};
for (const p of products) {
  const group = kits.find(k=>k.ids.includes(p.id));
  const suggested = [...new Set([...(group?.ids || []),...products.filter(x=>x.category===p.category).map(x=>x.id)])].filter(id=>id!==p.id).slice(0,4);
  const guide=guides.find(g=>g.ids.includes(p.id)) || guides[guideByCategory[p.category]];
  const question=prompts[p.id];
  if(!question) throw Error('Add an inquiry question for '+p.id);
  const body=`<div class="wrap product-page">
    <div class="trail"><a href="catalog.html">${pair(pages.catalog)}</a>${icon('arrow')}<a href="catalog.html?group=${p.category}">${pair(categories[p.category])}</a></div>
    <section id="detail">${orderForm(p)}</section>
    ${label(disclaimer,'disclaimer')}
  </div>`+
    area(['What to ask','عند الاستفسار'],label(question,'lead')+`<button class="button outline cta" id="add-question">${icon('add')}${pair(['Add to notes','أضف إلى الملاحظات'])}</button><p class="status" role="status" id="question-status"></p>`)
    +area(['Related products','منتجات ذات صلة'],grid(suggested))
    +area(['Buying guide','دليل الشراء'],stories([guide],true));
  make('product-'+p.id,p.name,p.description,body,'catalog');
}

function kitForm(k){
  return `<form id="${k.slug}" class="kit">
    ${heading(k.title)}${label(k.intro)}
    ${k.ids.map(id=>{
      const p=chosen[id];
      return `<div class="supply" data-code="${id}">
        <label class="toggle"><input type="checkbox" checked aria-label="${p.name[1]}" data-en-aria-label="${p.name[0]}"></label>
        <a href="product-${id}.html">${shot(p)}<div><strong >${pair(p.name)}</strong>${label(p.unit,'unit')}</div></a>
        <select aria-label="خيارات ${p.name[1]}" data-en-aria-label="${p.name[0]} options">
          ${p.variants.map(([en,ar],i)=>`<option value="${i}" data-en="${escapeAttr(en)}">${ar}</option>`).join('')}
        </select>
        <input type="number" aria-label="كمية ${p.name[1]}" data-en-aria-label="${p.name[0]} quantity" min="1" max="999" required value="1" inputmode="numeric">
      </div>`;
    }).join('')}
    <p class="warning" role="alert"></p>
    <button class="button cta" type="submit">${icon('add')}${pair(['Add selected','أضف المحدّد'])}</button>
  </form>`;
}
const kitsIntro=['Choose a list and uncheck anything you already have. Set the option and pack count for each remaining item, then add your selection to one inquiry.', 'اختر قائمة وألغِ تحديد الأصناف المتوفّرة لديك. حدّد المواصفات وعدد العبوات لكل صنف ثم أضف ما اخترته إلى قائمة الاستفسار.'];
make('clinic-lists',pages['clinic-lists'],kitsIntro,area(pages['clinic-lists'], label(kitsIntro)
  +`<div class="jump">${kits.map(k=>`<a href="#${k.slug}">${pair(k.title)}</a>`).join('')}</div>`
  +kits.map(kitForm).join('')+label(disclaimer,'disclaimer'),'h1'));

function calculator(){
  const input=(key,n,text,min=0)=>`<label class="number-row">${pair(text)}<input id="${key}" type="number" value="${n}" min="${min}" max="1000000" required inputmode="numeric"></label>`;
  return area(['Pack calculator','حاسبة العبوات'],`<div class="calculator">
    ${input('target',350,['Target stock','الكمية المطلوبة'])}
    ${input('on-hand',85,['Pieces on hand','القطع المتوفّرة'])}
    ${input('pack-size',100,['Pieces per pack','القطع في العبوة'],1)}
    <output id="result"  for="target on-hand pack-size" aria-live="polite"></output>
    <button class="button outline cta" type="button" id="reset-calc">${pair(['Reset example','استعادة المثال'])}</button>
  </div>`).replace('<section ' , '<section id="calculator" ');
}
const guidesIntro=['Short guides to writing a clear inquiry for your clinic or lab, with examples you can adapt to your own stock list.', 'أدلّة موجزة لإعداد طلب واضح لعيادتك أو مخبرك، مع أمثلة يمكنك تعديلها حسب احتياجاتك.'];
make('guides',pages.guides,guidesIntro,area(['Buying guides','أدلّة الشراء'],label(guidesIntro)+stories(guides,true),'h1')+area(['Clinic lists','قوائم العيادة'],kitLinks()));
for (const g of guides) {
  const full=`<article class="wrap article">
    <a class="back" href="guides.html">${icon('arrow')}${pair(pages.guides)}</a>
    ${heading(g.title,'h1')}${label(g.intro,'lead')}
    ${g.slug==='restocking'?cta('#calculator',['Pack calculator','حاسبة العبوات']):''}
    <div class="read">
      ${guideArt(g)}
      <div>${g.sections.map(([t,b])=>`<section><h2 >${pair(t)}</h2>${label(b,'text')}</section>`).join('')}</div>
    </div>
  </article>`;
  make(g.slug,g.title,g.intro,full+(g.slug==='restocking'?calculator():'')+
    area(['In the catalog','في الدليل'],grid(g.ids)+cta('catalog.html',['All products','كل المنتجات'])),'guides');
}

const about=['Dental supplies for clinics and laboratories in Homs, Syria.', 'تجهيزات لعيادات الأسنان ومخابرها في حمص، سوريا.'];
const background = [
  [['For the clinic','للعيادة'],['Compare versions of an instrument by its tip, handle or connection. For regular supplies, the catalog lists what each pack contains so you can count boxes and individual pieces separately.', 'قارن الأدوات بحسب شكل الرأس أو المقبض أو نوع الوصلة. وللأصناف التي تطلبها باستمرار يبيّن الدليل محتويات كل عبوة لتتمكّن من حساب العلب والقطع على حدة.']],
  [['For the laboratory','للمخبر'],['Browse mixing tools, wax, study models and articulators. When two products share a name, record the dimensions and manufacturer reference in the same list as the quantity.', 'تصفّح أدوات الخلط والشمع والأمثلة الدراسية والمُطبِقات. إذا تشابه اسما منتجين، أضف الأبعاد ورمز الشركة المصنّعة إلى القائمة مع الكمية المطلوبة.']],
  [['An inquiry in your language','استفسار باللغة التي تختارها'],['Choose Arabic or English at the top of any page. Your selections stay in the list when you switch, and the copy you save or print uses the current language. Notes you type stay as written.', 'اختر العربية أو الإنجليزية من أعلى أي صفحة. تبقى الأصناف التي اخترتها في قائمتك عند تبديل اللغة، وتظهر في النسخة المحفوظة أو المطبوعة باللغة التي اخترتها. تبقى ملاحظاتك كما كتبتها.']]
];
make('about',pages.about,about,read('profile').replace('<h2','<h1').replace('</h2>','</h1>')+
  area(['What we supply','ما نوفّره'],`<div class="about-copy">${background.map(([t,b])=>`<div><h3 >${pair(t)}</h3>${label(b,'text')}</div>`).join('')}</div>`+
    cta('catalog.html',['Browse catalog','تصفّح المنتجات']))+area(['Clinic lists','قوائم العيادة'],kitLinks()));
make('faq',pages.faq,['Find answers about samples, pack sizes, product inquiries and saving your list.', 'إجابات عن نماذج المنتجات وحجم العبوات وإعداد قائمة الاستفسار وحفظها.'],
  read('faq').replace('<h2','<h1').replace('</h2>','</h1>').replace('</section>',questions.map(faqEntry).join('')+
  cta('restocking.html#calculator',['Pack calculator','حاسبة العبوات'])+'</section>'));
console.log('Built',files.length,'pages including', products.length, 'product pages.');
