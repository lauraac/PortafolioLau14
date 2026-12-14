const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html','utf8');
const js = fs.readFileSync('script.js','utf8');
const prefix = js.slice(0,js.indexOf('// Contact delivery'));
const t = vm.runInNewContext(prefix + '\ntranslations');
assert.deepEqual(Object.keys(t.es).sort(),Object.keys(t.en).sort());
for(const lang of ['es','en']) {
  const block = prefix.split(`"${lang}": {`)[1].split(/\n  }/)[0];
  const keys = [...block.matchAll(/^    "([^"]+)":/gm)].map(m=>m[1]);
  assert.equal(new Set(keys).size, keys.length);
}
function element(attributes={}) {
  return {attributes, dataset:{}, textContent:'', classList:{toggle(){return true;}, remove(){}},
    setAttribute(key,value){this.attributes[key]=value; if(key==='alt')this.alt=value;},
    getAttribute(key){return this.attributes[key];},addEventListener(type,callback){this[type]=callback;},
    querySelectorAll(){return [];},querySelector(){return element();}};
}
const nodes = [...html.matchAll(/<([a-z0-9]+)\b([^>]*\bdata-i18n(?:-[a-z-]+)?="[^"]+"[^>]*)>/g)].map(m=>{
  const attrs=Object.fromEntries([...m[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
  const el=element(attrs); el.dataset.i18n=attrs['data-i18n'];
  for(const [attr,key] of Object.entries(attrs)) if(attr.startsWith('data-i18n')) for(const lang of ['es','en'])assert.ok(t[lang][key],`${lang}: ${key}`);
  return el;
});
const mapped=new Map();
const document={documentElement:{lang:'es'},querySelector(selector){if(selector.includes('data-active-certificate'))return null;if(!mapped.has(selector))mapped.set(selector,element());return mapped.get(selector);},
  querySelectorAll(selector){if(selector==='[data-i18n]')return nodes.filter(n=>n.dataset.i18n); const match=selector.match(/^\[([^\]]+)\]$/);return match?nodes.filter(n=>n.attributes[match[1]]):[];},getElementById(){return null;},addEventListener(){}};
const context={document,Date,window:{matchMedia(){return {matches:false,addEventListener(){}};}}};vm.createContext(context);vm.runInContext(js,context);
assert.equal(document.documentElement.lang,'es');
for(const node of nodes)if(node.dataset.i18n)assert.equal(node.textContent,t.es[node.dataset.i18n],`initial Spanish: ${node.dataset.i18n}`);
for(const [key,value] of Object.entries({
  pageTitle:'LAC | Senior Software Developer',
  heroTitle:'Senior Software Developer',
  specialtySoftwareTitle:'Desarrollo de software',
  specialtyTroubleTitle:'Diagnóstico y análisis de causa raíz',
  casesTitle:'Casos de desarrollo tecnológico',
  techLanguages:'Lenguajes de programación',
  techMobile:'Desarrollo móvil y multiplataforma',
  techArchitecture:'Arquitectura de software',
  techBackend:'Servicios e integraciones',
  techData:'Bases de datos y persistencia',
  techQuality:'Calidad y diagnóstico de problemas',
  techRelease:'Compilación y gestión de versiones',
  techAI:'Inteligencia artificial y automatización',
}))assert.equal(t.es[key],value,`Spanish title: ${key}`);
assert.equal(t.es.heroEyebrow,'DESARROLLO DE SOFTWARE · ARQUITECTURA · INNOVACIÓN TECNOLÓGICA');
assert.equal(t.es.heroSummary,'Desarrollo aplicaciones móviles y soluciones en producción, desde la integración de servicios hasta la publicación de versiones.');
assert.ok(t.es.aboutIdentity.includes('licenciada en Informática'));
assert.ok(t.es.aboutIdentity.includes('estudios de Maestría en Administración y Liderazgo'));
assert.ok(t.es.techWeb.includes('formación'));
for(const lang of ['es','en']) {
  const prohibited = /\b(?:ingenier[oa]|ingenier[ií]a|engineer(?:ing)?)\b/i;
  for(const [key,value] of Object.entries(t[lang]))assert.doesNotMatch(value,prohibited,`${lang}.${key}`);
  assert.equal(t[lang].pageTitle.includes('Senior Software Developer'),true);
}
for(const lang of ['es','en','es']){
  vm.runInContext(`setLanguage('${lang}')`,context);
  assert.equal(document.documentElement.lang,lang);assert.equal(document.title,t[lang].pageTitle);
  for(const node of nodes)for(const [attr,key]of Object.entries(node.attributes)){
    if(attr==='data-i18n')assert.equal(node.textContent,t[lang][key]);
    else if(attr.startsWith('data-i18n-'))assert.equal(node.attributes[attr.slice(10)],t[lang][key]);
  }
}
assert.ok(fs.existsSync('assets/images/mexico.png'));
assert.ok(html.includes('action="https://formsubmit.co/ajax/lauraac140231@gmail.com" method="POST"'));
assert.ok(!js.includes('preventDefault();\n  if (!form.reportValidity())'));
for (const href of ['mailto:lauraac140231@gmail.com','mailto:laura-a-c@hotmail.com','tel:+525534633490']) assert.ok(html.includes('href="' + href + '"'));
for (const name of ['name','email','message']) assert.ok(html.includes('name="' + name + '"'));
assert.ok(html.includes('name="_captcha" value="false"'));
assert.ok(html.includes('name="_honey"'));
assert.ok(html.includes('id="form-status"'));
assert.ok(html.includes('id="analyze-vacancy-button"'));
assert.ok(html.includes('id="general-cv-button"'));
assert.ok(html.includes('data-i18n="recruiterTitle"'));
assert.ok(html.includes('data-i18n="servifacilAreas"'));
for (const key of ['servifacilArea1','servifacilArea2','servifacilArea4','servifacilArea5','servifacilArea6']) {
  assert.ok(html.includes(`data-i18n="${key}"`), `Servifácil responsibility in HTML: ${key}`);
}
assert.equal((html.match(/data-i18n="servifacilArea\d+"/g)||[]).length,5);
assert.ok(t.es.servifacilText.includes('Android e iOS'));
assert.ok(t.es.servifacilArea2.includes('React Native'));
assert.ok(t.es.servifacilArea5.includes('Apple App Store'));
assert.ok(t.es.servifacilArea6.includes('Xcode y Android Studio'));
assert.ok(t.es.aboutApproach.includes('Google Play Store y Apple App Store'));
assert.ok(t.en.aboutApproach.includes('Google Play Store and Apple App Store'));
assert.ok(!js.includes('FORM_ENDPOINT'));
assert.equal((html.match(/class="value-card"/g)||[]).length,0);
assert.equal((html.match(/class="cert"/g)||[]).length,14);
assert.ok(html.includes('id="formacion"'));
assert.ok(html.includes('data-i18n="educationMastersTitle"'));
assert.ok(html.includes('data-i18n="educationDegreeTitle"'));
assert.equal((html.match(/\bdownload\b/g)||[]).length,0);
assert.ok(!html.includes('assets/archivos/CV_ES_Laura.pdf'));
assert.ok(!html.includes('assets/archivos/CV_EU_Laura.pdf'));
assert.ok(html.includes('DDA'));
assert.ok(html.includes('Snyk'));
assert.ok(html.includes('Google Play Store'));
assert.ok(html.includes('Apple App Store'));
assert.equal((html.match(/data-i18n="navSpecialties"/g)||[]).length,1);
assert.ok(html.includes('content="Laura Alfonso Contreras | Senior Software Developer" data-i18n-content="ogTitle"'));
console.log('PASS: Spanish initial language; bilingual headings, profile and SEO metadata; ES/EN/ES text, alt, aria-label and document title; non-engineering titles in both resumes; AJAX form, contact links, CV links, dictionary parity and no duplicates; preserved sections, certificates and cards.');
