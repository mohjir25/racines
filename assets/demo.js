// Démonstration interactive de Racines (étude de concept).
// Tout est simulé dans la page : aucune donnée réelle, aucun appel réseau.
// Les textes saisis par le visiteur sont toujours insérés en texte brut (textContent).
(() => {
  const racine = document.querySelector('[data-demo]');
  if (!racine) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Gabarit statique → élément (jamais de donnée saisie par le visiteur dans ces gabarits)
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const icone = (d, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const heure = () => new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }).replace(':', ' h ');
  const surVisibilite = (el, entre, sort) => new IntersectionObserver(([e]) => (e.isIntersecting ? entre() : sort()), { threshold: 0.2 }).observe(el);

  if (racine.dataset.demo === 'racines') racines(racine);

  // ================================================================== RACINES
  function racines(box) {
    const plante = (x) => `<g transform="translate(${x} 0)">
      <path d="M0 140 V86" stroke="#7ed36a" stroke-width="4"/>
      <path d="M0 104 C -26 92, -34 100, -40 108 C -24 114, -10 110, 0 104" fill="#7ed36a"/>
      <path d="M0 94 C 24 80, 34 88, 40 96 C 24 102, 10 98, 0 94" fill="#9ccc65"/>
      <path d="M0 140 C -4 170, -20 190, -26 230 M0 140 C 2 180, 6 200, 2 248 M0 150 C 10 176, 24 196, 30 226" stroke="#e8d9bf" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    </g>`;
    box.append(h(`<div class="dr">
      <div class="dr-scene">
        <svg viewBox="0 0 560 330" role="img" aria-label="Coupe du sol d'une serre : trois plants, leurs racines, une sonde à 15 cm et un goutte-à-goutte">
          <rect width="560" height="140" fill="#14261d"/>
          <path d="M0 140 Q 280 -40 560 140" fill="none" stroke="#2c4a3a" stroke-width="3"/>
          <rect y="128" width="560" height="14" fill="#5a4530"/>
          <rect y="142" width="560" height="190" fill="#6b5236"/>
          <rect class="dr-eau" y="142" width="560" height="190" fill="#2a1a0d"/>
          <g class="dr-tuyau"><path d="M40 70 H520" stroke="#8fa3b5" stroke-width="5" stroke-linecap="round"/>${[90, 210, 330].map((x) => `<path d="M${x + 14} 70 v10" stroke="#8fa3b5" stroke-width="4"/>`).join('')}</g>
          <g class="dr-gouttes">${[90, 210, 330].map((x) => [0, 1, 2].map((k) => `<path class="dr-goutte" style="--d:${k * 0.33}s" d="M${x + 14} 84 c-3 5 -4 7 -4 9 a4 4 0 0 0 8 0 c0-2 -1-4 -4-9z" fill="#6aa6ff"/>`).join('')).join('')}</g>
          ${[90, 210, 330].map(plante).join('')}
          <g transform="translate(470 0)">
            <path d="M0 96 V236" stroke="#c3d0dc" stroke-width="5" stroke-linecap="round"/>
            <rect x="-14" y="80" width="28" height="20" rx="5" fill="#26323f" stroke="#c3d0dc" stroke-width="2"/>
            <circle class="dr-led" cx="0" cy="90" r="4"/>
            <g class="dr-ondes" fill="none" stroke="#7ed36a" stroke-width="2.5" stroke-linecap="round"><path d="M10 70 a14 14 0 0 1 0 -20"/><path d="M16 76 a24 24 0 0 1 0 -32"/></g>
            <path d="M-110 236 H 30" stroke="#f0b23a" stroke-width="1.5" stroke-dasharray="4 4"/>
            <text x="-18" y="230" fill="#f0b23a" font-size="12" text-anchor="end">sonde à 15 cm</text>
          </g>
        </svg>
        <p class="dr-horloge">Jour 1 · 00 h 00</p>
      </div>
      <div class="dr-panneau">
        <div class="dr-mesure"><strong class="dr-valeur">48 %</strong><span>d'humidité au niveau des racines</span></div>
        <div class="dr-jauge" aria-hidden="true"><i class="dr-niveau"></i><b class="dr-seuil"></b></div>
        <p class="dr-statut"></p>
        <svg class="dr-courbe" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><line class="dr-ligne-seuil" x1="0" x2="300"/><polyline class="dr-trace" fill="none"/></svg>
        <small class="dr-legende">Les dernières 24 heures</small>
        <label class="dr-reglage">Arroser sous <b class="dr-seuil-txt">30 %</b><input type="range" min="20" max="50" step="1" value="30"></label>
        <div class="dr-pied">
          <button class="demo-btn" type="button" data-pause aria-pressed="false">${icone('<path d="M9 5v14M15 5v14"/>')}<span>Pause</span></button>
          <span>${icone('<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M5 10h6v4H5z"/>')}Pile <b class="dr-pile">100 %</b></span>
          <span>${icone('<circle cx="12" cy="12" r="2"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8"/>')}<b class="dr-messages">0</b> messages radio</span>
        </div>
      </div>
    </div>`));

    const $ = (s) => box.querySelector(s);
    const dr = $('.dr');
    const eau = $('.dr-eau'), ondes = $('.dr-ondes'), horloge = $('.dr-horloge');
    const valeur = $('.dr-valeur'), niveauEl = $('.dr-niveau'), seuilEl = $('.dr-seuil'), statut = $('.dr-statut');
    const trace = $('.dr-trace'), ligneSeuil = $('.dr-ligne-seuil'), seuilTxt = $('.dr-seuil-txt'), curseur = $('.dr-reglage input');
    const pileEl = $('.dr-pile'), messagesEl = $('.dr-messages'), pause = $('[data-pause]');

    let m = 48, seuil = 30, arrose = false, minutes = 0, jour = 1, messages = 0, pile = 100;
    const histo = [];
    function pas() {
      minutes += 30;
      if (minutes >= 1440) { minutes -= 1440; jour++; }
      const chaud = minutes >= 600 && minutes <= 1080;
      if (arrose) { m = Math.min(95, m + 4); if (m >= seuil + 26) arrose = false; }
      else { m = Math.max(5, m - (chaud ? 2.4 : 0.8) - Math.random() * 0.6); if (m < seuil) arrose = true; }
      messages++;
      pile = Math.max(0, pile - 0.002);
      histo.push(m);
      if (histo.length > 48) histo.shift();
    }
    for (let k = 0; k < 48; k++) pas();

    function dessiner() {
      const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
      const mm = String(minutes % 60).padStart(2, '0');
      horloge.textContent = `Jour ${jour} · ${hh} h ${mm}`;
      valeur.textContent = `${Math.round(m)} %`;
      niveauEl.style.width = `${m}%`;
      seuilEl.style.left = `${seuil}%`;
      eau.style.opacity = Math.min(0.85, (m / 100) * 1.4);
      dr.classList.toggle('arrose', arrose);
      statut.className = `dr-statut ${arrose ? 'bleu' : m < seuil + 8 ? 'ambre' : 'vert'}`;
      statut.textContent = arrose ? 'Arrosage en cours, goutte à goutte' : m < seuil + 8 ? 'Le sol sèche : arrosage bientôt' : "Les racines ont ce qu'il leur faut";
      trace.setAttribute('points', histo.map((v, k) => `${(k / 47) * 300},${80 - (v / 100) * 76}`).join(' '));
      const ys = 80 - (seuil / 100) * 76;
      ligneSeuil.setAttribute('y1', ys);
      ligneSeuil.setAttribute('y2', ys);
      seuilTxt.textContent = `${seuil} %`;
      pileEl.textContent = `${pile.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
      messagesEl.textContent = messages.toLocaleString('fr-FR');
      if (!calme) { ondes.classList.remove('emet'); void ondes.getBBox(); ondes.classList.add('emet'); }
    }

    let minuteur = null, enPause = false, visible = false;
    const lancer = () => { if (!minuteur && visible && !enPause) minuteur = setInterval(() => { pas(); dessiner(); }, 550); };
    const arreter = () => { clearInterval(minuteur); minuteur = null; };
    surVisibilite(dr, () => { visible = true; lancer(); }, () => { visible = false; arreter(); });
    pause.addEventListener('click', () => {
      enPause = !enPause;
      pause.setAttribute('aria-pressed', String(enPause));
      pause.querySelector('span').textContent = enPause ? 'Reprendre' : 'Pause';
      enPause ? arreter() : lancer();
    });
    curseur.addEventListener('input', () => { seuil = Number(curseur.value); dessiner(); });
    dessiner();
  }

})();
