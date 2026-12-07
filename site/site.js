const byId = id => document.getElementById(id);
const photo = (study, small = false) => 'assets/fotos/' + study.arquivo + (small ? '-mini' : '') + '.webp';
const counter = index => String(index + 1).padStart(2, '0') + ' / ' + acervo.length;
const wrapIndex = (index, length) => (index + length) % length;
const viewer = byId('viewer');
const brief = byId('brief');
let heroIndex = 0;
let visibleStudies = acervo;
let viewerStudies = acervo;
let viewerIndex = 0;

function updateHero(step) {
  heroIndex = wrapIndex(heroIndex + step, acervo.length);
  const study = acervo[heroIndex];
  const img = byId('hero-img');
  img.src = photo(study);
  img.alt = study.alt;
  byId('hero-count').textContent = counter(heroIndex);
  byId('hero-caption').textContent = study.titulo;
  byId('hero-live').textContent = counter(heroIndex) + ', ' + study.titulo;
}

function updateViewer() {
  const study = viewerStudies[viewerIndex];
  byId('view-img').src = photo(study);
  byId('view-img').alt = study.alt;
  byId('view-title').textContent = study.titulo;
  byId('view-meta').textContent = counter(acervo.indexOf(study)) + ' · ' + study.grupo;
  byId('view-desc').textContent = study.descricao;
}

function openStudy(study, collection) {
  viewerStudies = collection;
  viewerIndex = collection.indexOf(study);
  updateViewer();
  viewer.showModal();
}

function stepViewer(step) {
  viewerIndex = wrapIndex(viewerIndex + step, viewerStudies.length);
  updateViewer();
}

function createTile(study) {
  const tile = document.createElement('button');
  tile.className = 'tile';
  tile.type = 'button';
  tile.setAttribute('aria-label', 'Ampliar ' + study.titulo);
  tile.innerHTML = '<span class="tile-image"><img loading="lazy" width="700" height="467" alt=""></span><span class="tile-info"><span><span class="tile-title"></span><span class="tile-cat"></span></span><span aria-hidden="true" class="enlarge">+</span></span>';
  const img = tile.querySelector('img');
  img.src = photo(study, true);
  img.alt = study.alt;
  tile.querySelector('.tile-title').textContent = study.titulo;
  tile.querySelector('.tile-cat').textContent = study.grupo;
  tile.addEventListener('click', () => openStudy(study, visibleStudies));
  return tile;
}

function filterGallery(filter) {
  visibleStudies = filter === 'Todos' ? acervo : acervo.filter(study => study.grupo === filter);
  byId('gallery').replaceChildren(...visibleStudies.map(createTile));
  byId('result-count').textContent = visibleStudies.length + ' estudos visíveis.';
  for (const button of document.querySelectorAll('[data-filter]')) {
    const selected = button.dataset.filter === filter;
    button.setAttribute('aria-pressed', String(selected));
    button.classList.toggle('selected', selected);
  }
}

byId('hero-prev').addEventListener('click', () => updateHero(-1));
byId('hero-next').addEventListener('click', () => updateHero(1));
byId('view-prev').addEventListener('click', () => stepViewer(-1));
byId('view-next').addEventListener('click', () => stepViewer(1));
byId('print-open').addEventListener('click', () => openStudy(acervo.find(study => study.arquivo === '05-altar-geometrico'), acervo));
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    stepViewer(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
for (const dialog of [viewer, brief]) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}
for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => filterGallery(button.dataset.filter));
}
filterGallery('Todos');

const briefForm = byId('brief-form');
const referenceGrid = byId('reference-grid');
for (const study of acervo) {
  const card = document.createElement('label');
  card.className = 'reference-card';
  const check = document.createElement('input');
  check.type = 'checkbox';
  check.id = 'ref-' + study.arquivo;
  check.value = study.titulo;
  const img = document.createElement('img');
  img.loading = 'lazy';
  img.src = photo(study, true);
  img.alt = '';
  const caption = document.createElement('span');
  caption.textContent = study.titulo;
  card.append(check, img, caption);
  referenceGrid.append(card);
}
function selectedReferences() {
  return Array.from(referenceGrid.querySelectorAll('input:checked'), input => input.value);
}
function updateCount() {
  const count = selectedReferences().length;
  byId('selection-count').textContent = count === 1 ? '1 referência selecionada' : count + ' referências selecionadas';
}
referenceGrid.addEventListener('change', updateCount);
if (contatos.whatsapp) briefForm.action = contatos.whatsapp;
else byId('brief-whatsapp').hidden = true;
function openBrief() {
  updateCount();
  byId('saved').textContent = '';
  brief.showModal();
}
byId('brief-open').addEventListener('click', openBrief);
byId('use-study').addEventListener('click', () => {
  byId('ref-' + viewerStudies[viewerIndex].arquivo).checked = true;
  viewer.close();
  openBrief();
});
briefForm.addEventListener('submit', event => {
  const title = byId('event').value.trim();
  if (!title) {
    event.preventDefault();
    byId('event').setCustomValidity('Escreva o tipo de evento.');
    byId('event').reportValidity();
    return;
  }
  const references = selectedReferences();
  const lines = [
    '*Briefing de cenografia*', '', '*Evento*', title,
    '', '*Referências do acervo*',
    ...(references.length ? references.map(name => '• ' + name) : ['Ainda em aberto'])
  ];
  const details = byId('details').value.trim();
  if (details) lines.push('', '*Ideias para o evento*', details);
  if (contatos.whatsapp && event.submitter !== byId('brief-download')) {
    byId('whatsapp-message').value = lines.join('\n');
    return;
  }
  event.preventDefault();
  const summary = lines.map(line => line.replace(/^\*(.+)\*$/, '$1')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', summary], {type:'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'briefing-vao.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
  byId('saved').textContent = 'Briefing preparado para download.';
});
byId('event').addEventListener('input', () => byId('event').setCustomValidity(''));

for (const [key, label] of Object.entries({whatsapp:'WhatsApp', instagram:'Instagram', linktree:'Linktree'})) {
  const value = contatos[key]?.trim();
  if (!value || !URL.canParse(value) || new URL(value).protocol !== 'https:') continue;
  const link = document.createElement('a');
  link.href = value;
  link.textContent = label;
  byId('socials').append(link);
}

