/* Mesure d'audience (Umami, sans cookies) : nomme chaque clic sortant pour savoir d'où partent les visiteurs. */
(function () {
  function cible(href) {
    if (/skool\.com\/encontrole/.test(href)) return 'Cercle';
    if (/buy\.stripe\.com/.test(href)) return 'Paiement';
    if (/calendly\.com\/theomoreau\/seance-conjointe/.test(href)) return 'Séance conjointe';
    if (/calendly\.com/.test(href) || /\/appel\/?$/.test(href)) return 'Appel';
    if (/ig\.me|instagram\.com/.test(href)) return 'Instagram';
    if (/youtube\.com|youtu\.be/.test(href)) return 'YouTube';
    if (/facebook\.com/.test(href)) return 'Facebook';
    if (/trustpilot\.com/.test(href)) return 'Trustpilot';
    if (/\/(test-addiction-porno|matrice-porno)\/?$/.test(href)) return 'Test suis-je accro';
    if (/\/qui-choisit\/?$/.test(href)) return 'Test qui choisit';
    var g = href.match(/\/(arreter-le-porno|addiction-sexuelle|porno-et-erection|psy-sexologue-ou-coach|elle-a-decouvert|mon-conjoint-regarde-du-porno|addiction-onlyfans|croyant-et-porno)\/?$/);
    if (g) return 'Page : ' + g[1];
    if (/\/mon-histoire\/?(#.*)?$/.test(href)) return 'Mon histoire';
    return null;
  }
  function endroit(a) {
    if (a.closest('#collant')) return 'Bouton collant (téléphone)';
    if (a.closest('header')) return 'En-tête';
    if (a.closest('footer')) return 'Pied de page';
    if (a.closest('.lire-aussi')) return 'À lire aussi';
    var bloc = a.closest('section, main, article') || document.body;
    var t = bloc.querySelector('h1, h2, .titre');
    return t ? t.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) : 'Page';
  }
  function marquer() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var nom = a.classList.contains('vu-sur-lien') ? 'Interview France TV' : cible(a.href);
      if (!nom || a.hasAttribute('data-umami-event')) return;
      a.setAttribute('data-umami-event', nom);
      a.setAttribute('data-umami-event-endroit', endroit(a));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', marquer);
  else marquer();
})();
