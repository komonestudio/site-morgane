/* Images : pas de clic droit ni de glisser. */
for (const t of ['contextmenu', 'dragstart']) document.addEventListener(t, e => { if (e.target.closest && e.target.closest('img')) e.preventDefault(); });
/* Visites : des totaux par jour, sans cookie et sans identifiant. */
(() => {
  const C = {"projet":"thalie-d4fbf","cle":"AIzaSyBjNw56JQOK-Bj3jRG6VYfVi_NSJ--bgTc","url":"https://firestore.googleapis.com"}, n = navigator, me = document.currentScript, d = document;
  /* « #moi » : lien ouvert depuis Thalie, ce navigateur n'est plus compté. */
  let moi = false;
  try { if (location.hash === '#moi') { localStorage.setItem('ne-pas-compter', '1'); history.replaceState(null, '', location.pathname); } moi = localStorage.getItem('ne-pas-compter') === '1'; } catch (e) { /* stockage bloqué */ }
  if (!C || moi || n.webdriver || n.doNotTrack === '1' || n.globalPrivacyControl || !/^https:$/.test(location.protocol) && !C.test) return;
  const jour = Math.floor((Date.now() + 36e5) / 864e5), base = 'projects/' + C.projet + '/databases/(default)/documents/';
  const plus = (doc, champs) => ({ transform: { document: base + doc, fieldTransforms: champs.map(f => ({ fieldPath: f, increment: { integerValue: '1' } })) } });
  const envoyer = w => { fetch(C.url + '/v1/' + base.slice(0, -1) + ':commit?key=' + C.cle, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ writes: w }) }).catch(() => {}); };
  let hote = '';
  try { hote = d.referrer ? new URL(d.referrer).hostname : ''; } catch (e) { /* adresse illisible */ }
  const champs = ['p'];
  if (hote !== location.hostname) {
    champs.push('v', /(^|\.)instagram\.com$/.test(hote) ? 'instagram' : /(^|\.)google\.[a-z.]+$/.test(hote) ? 'google' : hote ? 'autre' : 'direct',
      /iPad|Tablet/i.test(n.userAgent) || (/Macintosh/.test(n.userAgent) && n.maxTouchPoints > 1) ? 'tablette' : /Mobi|Android/i.test(n.userAgent) ? 'telephone' : 'ordinateur');
  }
  const w = [plus('site_visites/' + jour, champs)];
  if (me && me.dataset.o) w.push(plus('site_oeuvres/' + jour + '_' + me.dataset.o, ['n']));
  envoyer(w);
  d.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-mail]')) envoyer([plus('site_visites/' + jour, ['mail'])]); });
})();

/* Accueil « Grande toile » : les œuvres se remplacent toutes les 4 secondes.
   Le visiteur peut arrêter, et rien ne bouge si son appareil demande moins d'animations. */
function diaporama(z) {
  const F = [...z.querySelectorAll('figure')], d = z.ownerDocument, w = d.defaultView, bar = z.querySelector('.dc');
  if (F.length < 2 || !bar) return;
  let i = 0, arret = w.matchMedia('(prefers-reduced-motion: reduce)').matches, h = 0;
  const pause = d.createElement('button'); pause.type = 'button'; pause.className = 'dp';
  const P = F.map((f, n) => { const b = d.createElement('button'); b.type = 'button'; b.className = 'dn'; b.setAttribute('aria-label', f.dataset.t); b.addEventListener('click', () => { arret = true; aller(n); }); return b; });
  bar.append(pause, ...P);
  const etat = () => { pause.classList.toggle('lire', arret); pause.setAttribute('aria-label', arret ? z.dataset.lire : z.dataset.pause); P.forEach((b, n) => b.setAttribute('aria-current', n === i ? 'true' : 'false')); };
  function aller(n) { i = n; F.forEach((f, k) => f.classList.toggle('on', k === n)); etat(); relancer(); }
  function relancer() { clearInterval(h); if (!arret) h = setInterval(() => { if (!z.isConnected) return clearInterval(h); if (!d.hidden && !z.querySelector('a:focus-visible')) aller((i + 1) % F.length); }, 4000); }
  pause.addEventListener('click', () => { arret = !arret; etat(); relancer(); });
  bar.hidden = false; etat(); relancer();
}
document.querySelectorAll('[data-dia]').forEach(diaporama);
