/* ==========================================================
   Custom Family Games – site script
   Contact details live in config.js (not here).
   Texts can be edited in the RO / EN dictionary below.
   ========================================================== */
var CONFIG = window.CONFIG || {};   // edit your details in config.js

var T = {
  ro: {
    nav_home: 'Acasă', nav_games: 'Jocuri', nav_about: 'Despre noi',
    title_home: 'Custom Family Games – Jocuri uriașe din lemn de închiriat',
    title_games: 'Jocuri – Custom Family Games',
    title_about: 'Despre noi – Custom Family Games',

    hero_title: 'Jocuri uriașe din lemn, pentru evenimente de neuitat',
    hero_text: 'Închiriem jocuri uriașe din lemn pentru petreceri de familie, evenimente corporate, festivaluri și team-building-uri, în Timișoara.',
    btn_games: 'Vezi jocurile', btn_quote: 'Cere o ofertă',

    ev_eyebrow: 'Pentru orice ocazie', ev_title: 'Unde se joacă la noi', ev_lead: 'Jocurile noastre se potrivesc oricărui tip de eveniment, în interior sau în aer liber.',
    ev1_t: 'Evenimente de familie', ev1_d: 'Zile de naștere, botezuri, nunți și petreceri în curte – jocuri care adună toate generațiile.',
    ev2_t: 'Corporate', ev2_d: 'Zile de companie, lansări și petreceri de echipă, cu o activitate care rupe gheața.',
    ev3_t: 'Festivaluri', ev3_d: 'Atracții în aer liber care strâng lume și țin oamenii la joacă ore în șir.',
    ev4_t: 'Team-building', ev4_d: 'Competiție prietenoasă și colaborare între colegi, într-un cadru relaxat.',

    why_eyebrow: 'De ce jocurile noastre', why_title: 'Simple, solide, spectaculoase',
    why1_t: 'Lemn adevărat', why1_d: 'Jocuri cu aspect cald și natural, care se potrivesc în orice decor.',
    why2_t: 'Pentru toate vârstele', why2_d: 'Reguli simple, ușor de înțeles încă de la prima rundă.',
    why3_t: 'Se văd de departe', why3_d: 'Dimensiunea uriașă atrage privirile și creează amintiri (și poze).',

    feat_eyebrow: 'Jocurile noastre', feat_title: 'Câteva dintre jocurile noastre', btn_all_games: 'Toate jocurile',

    cta_title: 'Plănuiești un eveniment?', cta_text: 'Spune-ne data și tipul evenimentului, iar noi te ajutăm să alegi jocurile potrivite.',

    games_head_title: 'Jocurile noastre', games_head_text: 'Toate jocurile sunt din lemn și pot fi închiriate pentru evenimentul tău.',
    photo_soon: 'Poză în curând', ask_quote: 'Cere o ofertă',
    g_cornhole_name: 'Cornhole', g_cornhole_desc: 'Varianta uriașă a clasicului joc de aruncat săculeți: două echipe, două platforme din lemn și multe încercări de a nimeri gaura. Simplu de învățat, greu de lăsat din mână.',
    g_shuffle_name: 'Shuffleboard', g_shuffle_desc: 'Jocul de împins discuri pe o pistă din lemn, la scară mare. Precizie, strategie și multe rânduri de râs între prieteni, colegi sau familie.',

    about_head_title: 'Despre noi', about_head_text: 'Oameni care cred că distracția se joacă împreună.',
    about_eyebrow: 'Cine suntem', about_title: 'Povestea noastră',
    about_p1: 'Custom Family Games a pornit din dorința de a reuni familiile și prietenii, prin timp vesel și de calitate petrecut împreună.',
    about_p2: 'Ne dorim ca jocurile create de noi să readucă veselia în familii și zâmbetele între prieteni. Așa reușim să facem, pentru copiii mici și pentru „copiii” mari, jocuri din lemn de calitate, pe care le pot juca fie în confortul locuinței, fie la un picnic sau la o ieșire pe iarba verde.',
    about_p3: 'Creăm și închiriem jocuri uriașe din lemn pentru petreceri de familie, evenimente corporate, festivaluri și team-building-uri.',
    about_photo: 'Poză cu echipa',
    val1_t: 'Meșteșug', val1_d: 'Fiecare joc este gândit și lucrat cu atenție la detalii.',
    val2_t: 'Distracție pentru toți', val2_d: 'De la copii la bunici, toată lumea poate intra în joc.',
    val3_t: 'Ușor de organizat', val3_d: 'Ne spui ce eveniment ai, iar noi te ajutăm să alegi jocurile.',

    contact_title: 'Contact', contact_text: 'Scrie-ne sau sună-ne pentru disponibilitate și ofertă.',
    c_email: 'Email', c_phone: 'Telefon', c_loc: 'Locație', c_fb: 'Facebook', c_tt: 'TikTok', c_ig: 'Instagram',
    c_none: 'Datele de contact vor fi adăugate în curând.',
    q_date: 'Data evenimentului', q_guests: 'Număr de invitați', q_guests_ph: 'ex. 50', q_date_ph: 'zz/ll/aaaa', q_bad_date: 'Scrie data evenimentului ca zz/ll/aaaa, de exemplu 15/06/2027.',
    q_source: 'De unde ai aflat de noi?', q_optional: '(opțional)', q_src_0: 'Alege…', q_src_google: 'Căutare pe Google', q_src_rec: 'Recomandare de la cineva', q_src_event: 'Am văzut jocurile la un eveniment', q_src_other: 'Altceva',
    promo_btn: 'Rezervă acum', promo_bonus_t: 'Rezervă din timp și primești un joc gratuit!', promo_bonus_d: 'Închiriezi minim 3 jocuri pentru un eveniment din mai–septembrie 2027 și îți aducem încă unul cadou. Valabil pentru rezervările făcute până pe 31 ianuarie 2027.', q_promo: 'Promoție: Rezervă din timp 2027\n',
    title_oferta: 'Cere o ofertă – Custom Family Games', q_title: 'Cere o ofertă', q_text: 'Completează formularul și îți răspundem cât mai repede cu disponibilitatea și oferta. Livrăm în Timișoara.',
    q_name: 'Nume', q_address: 'Adresa evenimentului', q_contact: 'Telefon sau email', q_details: 'Detalii',
    q_details_ph: 'Spune-ne ce jocuri te interesează și tipul evenimentului, sau cere sugestii și referințe de jocuri.',
    q_send: 'Trimite cererea', q_sending: 'Se trimite…', q_note: 'Livrare gratuită în Timișoara.',
    q_ok_t: 'Mulțumim!', q_ok_d: 'Cererea ta a fost trimisă. Te contactăm în cel mai scurt timp.',
    q_err: 'Nu am putut trimite cererea. Te rugăm să ne scrii la office@customfamilygames.ro sau să ne suni la +40 756 820 738.',
    q_req: 'Completează câmpurile marcate.', q_bad_contact: 'Scrie un număr de telefon sau o adresă de email validă.',
    q_interest: 'Mă interesează jocul: ',
    how_eyebrow: 'Cum funcționează', how_title: 'Închiriezi în 4 pași',
    how1_t: 'Ne spui despre eveniment', how1_d: 'Data, locul și tipul evenimentului, plus jocurile care te interesează.',
    how2_t: 'Confirmăm', how2_d: 'Verificăm disponibilitatea și îți trimitem oferta.',
    how3_t: 'Stabilim predarea', how3_d: 'Ne înțelegem asupra livrării sau ridicării jocurilor.',
    how4_t: 'Te distrezi', how4_d: 'Tu te bucuri de eveniment, iar noi ne ocupăm de restul.',
    del_area: 'Zonă de livrare', price_from: 'Prețuri de la',
    gal_eyebrow: 'Din evenimente', gal_title: 'Momente de la evenimentele noastre',
    spec_players: 'Jucători', spec_age: 'Vârstă', spec_size: 'Dimensiuni', spec_weight: 'Greutate', spec_setup: 'Timp de montaj',
    call_now: 'Sună acum', whatsapp: 'Scrie pe WhatsApp', btn_wa: 'Scrie-ne pe WhatsApp', wa_text: 'Bună! Aș dori o ofertă pentru jocurile din lemn.',
    nav_terms: 'Termeni și condiții', nav_privacy: 'Politica de confidențialitate', legal_updated: 'Ultima actualizare: 12 decembrie 2026', legal_updated_t: 'Ultima actualizare: 15 decembrie 2026',
    termeni_title: 'Termeni și condiții', confidentialitate_title: 'Politica de confidențialitate',
    title_termeni: 'Termeni și condiții – Custom Family Games', title_confidentialitate: 'Politica de confidențialitate – Custom Family Games',
    nav_povesti: 'Povești de la evenimente', title_povesti: 'Povești de la evenimente – Custom Family Games',
    pov_eyebrow: 'Din jurnalul nostru', pov_title: 'Povești de la evenimente', btn_all_povesti: 'Toate poveștile',
    pov_lead: 'Ce s-a jucat, cine a câștigat și ce a plăcut cel mai mult, de la evenimentele unde ajung jocurile noastre.',
    pr_eyebrow: 'Prețuri', pr_title: 'Prețuri simple, cu TVA inclus', pr1_t: '150 lei / joc / zi', pr1_d: 'Prețul de bază pentru un joc, pe zi. TVA inclus.', pr2_t: 'Pachet 3 jocuri: 450 lei', pr2_d: 'Pachetul de 3 jocuri este comanda minimă. Prețul este pe zi, TVA inclus.', pr3_t: 'Pachet 10 jocuri: 1.350 lei', pr3_d: 'Comanzi 10 jocuri și plătești 9. Prețul este pe zi, TVA inclus.', pr_note: 'La 10 jocuri plătești doar 9. Livrare gratuită în Timișoara.', rent_sub: 'Joc uriaș din lemn, de închiriat pentru evenimente în Timișoara.', btn_details: 'Detalii', faq_eyebrow: 'Întrebări frecvente', faq_title: 'Ce ne întreabă clienții', fl1: 'Jocuri pentru evenimente Timișoara', fl2: 'Jocuri team building Timișoara', fl3: 'Jocuri pentru petreceri de familie', fl4: 'Jocuri uriașe din lemn', faq1_q: 'Ce este Custom Family Games?', faq1_a: 'Închiriem jocuri uriașe din lemn pentru evenimente în Timișoara: petreceri de familie, evenimente corporate, festivaluri și team-building.', faq2_q: 'Pentru ce evenimente pot închiria jocurile?', faq2_a: 'Pentru zile de naștere, botezuri, nunți, petreceri în curte, zile de companie, festivaluri și team-building-uri, în interior sau în aer liber.', faq3_q: 'Livrați jocurile?', faq3_a: 'Da. Livrarea în Timișoara este gratuită.', faq4_q: 'Cât costă închirierea?', faq4_a: '150 lei pe joc pe zi, TVA inclus. Comanda minimă este un pachet de 3 jocuri (450 lei pe zi). Pachetul de 10 jocuri costă cât 9 (1.350 lei pe zi).', faq5_q: 'Ce dimensiuni au jocurile?', faq5_a: 'Fiecare joc are dimensiunile și greutatea trecute pe pagina Jocuri, ca să știi ce spațiu îți trebuie.', faq6_q: 'Cum rezerv un joc?', faq6_a: 'Trimite-ne cererea de ofertă cu data și locul evenimentului sau scrie-ne pe WhatsApp.',
    footer_tag: 'Jocuri uriașe din lemn de închiriat'
  },
  en: {
    nav_home: 'Home', nav_games: 'Games', nav_about: 'About us',
    title_home: 'Custom Family Games – Giant wooden games for rent',
    title_games: 'Games – Custom Family Games',
    title_about: 'About us – Custom Family Games',

    hero_title: 'Giant wooden games for unforgettable events',
    hero_text: 'Giant wooden games for rent – for family parties, corporate events, festivals and team-buildings, in Timișoara.',
    btn_games: 'See the games', btn_quote: 'Request a quote',

    ev_eyebrow: 'For every occasion', ev_title: 'Where our games shine', ev_lead: 'Our games fit any kind of event, indoors or outdoors.',
    ev1_t: 'Family events', ev1_d: 'Birthdays, christenings, weddings and backyard parties – games that bring every generation together.',
    ev2_t: 'Corporate', ev2_d: 'Company days, launches and team parties, with an activity that breaks the ice.',
    ev3_t: 'Festivals', ev3_d: 'Outdoor attractions that draw a crowd and keep people playing for hours.',
    ev4_t: 'Team-building', ev4_d: 'Friendly competition and teamwork between colleagues in a relaxed setting.',

    why_eyebrow: 'Why our games', why_title: 'Simple, sturdy, spectacular',
    why1_t: 'Real wood', why1_d: 'Games with a warm, natural look that fits any setting.',
    why2_t: 'For all ages', why2_d: 'Simple rules anyone can pick up from the first round.',
    why3_t: 'Seen from afar', why3_d: 'The giant size turns heads and makes memories (and photos).',

    feat_eyebrow: 'Our games', feat_title: 'A few of our games', btn_all_games: 'All games',

    cta_title: 'Planning an event?', cta_text: 'Tell us the date and type of event and we will help you pick the right games.',

    games_head_title: 'Our games', games_head_text: 'All our games are made of wood and available for rent for your event.',
    photo_soon: 'Photo coming soon', ask_quote: 'Request a quote',
    g_cornhole_name: 'Cornhole', g_cornhole_desc: 'The giant take on the classic bean-bag toss: two teams, two wooden boards and plenty of tries to sink the bag. Easy to learn, hard to put down.',
    g_shuffle_name: 'Shuffleboard', g_shuffle_desc: 'Sliding pucks down a wooden lane, at a giant scale. Precision, strategy and plenty of laughs between friends, colleagues or family.',

    about_head_title: 'About us', about_head_text: 'People who believe fun is best played together.',
    about_eyebrow: 'Who we are', about_title: 'Our story',
    about_p1: 'Custom Family Games started from the wish to bring families and friends together through happy, quality time spent side by side.',
    about_p2: 'We want the games we make to bring joy to families and smiles between friends. That is how we make quality wooden games for small children and for the “big kids”, games they can play at home, at a picnic or on a day out on the green grass.',
    about_p3: 'We create and rent giant wooden games for family parties, corporate events, festivals and team-buildings.',
    about_photo: 'Team photo',
    val1_t: 'Craftsmanship', val1_d: 'Every game is designed and built with attention to detail.',
    val2_t: 'Fun for everyone', val2_d: 'From kids to grandparents, everybody can join in.',
    val3_t: 'Easy to organise', val3_d: 'Tell us about your event and we will help you choose the games.',

    contact_title: 'Contact', contact_text: 'Write or call us for availability and a quote.',
    c_email: 'Email', c_phone: 'Phone', c_loc: 'Location', c_fb: 'Facebook', c_ig: 'Instagram',
    c_none: 'Contact details will be added soon.',
    q_date: 'Event date', q_guests: 'Number of guests', q_guests_ph: 'e.g. 50', q_date_ph: 'dd/mm/yyyy', q_bad_date: 'Write the event date as dd/mm/yyyy, e.g. 15/06/2027.',
    q_source: 'How did you hear about us?', q_optional: '(optional)', q_src_0: 'Choose…', q_src_google: 'Google search', q_src_rec: 'Someone recommended you', q_src_event: 'I saw the games at an event', q_src_other: 'Other',
    promo_btn: 'Book now', promo_bonus_t: 'Book early and get a free game!', promo_bonus_d: 'Rent at least 3 games for an event from May to September 2027 and we bring one more as a gift. Valid for bookings made by 31 January 2027.', q_promo: 'Offer: Book early 2027\n',
    title_oferta: 'Request a quote – Custom Family Games', q_title: 'Request a quote', q_text: 'Fill in the form and we will get back to you quickly with availability and a quote. We deliver in Timișoara.',
    q_name: 'Name', q_address: 'Event address', q_contact: 'Phone or email', q_details: 'Details',
    q_details_ph: 'Tell us which games you are interested in and the type of event, or ask for suggestions and references.',
    q_send: 'Send request', q_sending: 'Sending…', q_note: 'Free delivery in Timișoara.',
    q_ok_t: 'Thank you!', q_ok_d: 'Your request has been sent. We will contact you as soon as possible.',
    q_err: 'We could not send your request. Please write to office@customfamilygames.ro or call +40 756 820 738.',
    q_req: 'Please fill in the required fields.', q_bad_contact: 'Enter a valid phone number or email address.',
    q_interest: 'I am interested in the game: ',
    how_eyebrow: 'How it works', how_title: 'Rent in 4 steps',
    how1_t: 'Tell us about your event', how1_d: 'The date, place and type of event, plus the games you are interested in.',
    how2_t: 'We confirm', how2_d: 'We check availability and send you a quote.',
    how3_t: 'We arrange the handover', how3_d: 'We agree on delivery or pick-up of the games.',
    how4_t: 'You enjoy the event', how4_d: 'You enjoy the event and we take care of the rest.',
    del_area: 'Delivery area', price_from: 'Prices from',
    gal_eyebrow: 'From our events', gal_title: 'Moments from our events',
    spec_players: 'Players', spec_age: 'Age', spec_size: 'Size', spec_weight: 'Weight', spec_setup: 'Setup time',
    call_now: 'Call now', whatsapp: 'Message on WhatsApp', btn_wa: 'Message us on WhatsApp', wa_text: 'Hello! I would like a quote for the wooden games.',
    nav_terms: 'Terms and conditions', nav_privacy: 'Privacy policy', legal_updated: 'Last updated: 12 December 2026', legal_updated_t: 'Last updated: 15 December 2026',
    termeni_title: 'Terms and conditions', confidentialitate_title: 'Privacy policy',
    title_termeni: 'Terms and conditions – Custom Family Games', title_confidentialitate: 'Privacy policy – Custom Family Games',
    nav_povesti: 'Stories from our events', title_povesti: 'Stories from our events – Custom Family Games',
    pov_eyebrow: 'From our journal', pov_title: 'Stories from our events', btn_all_povesti: 'All stories',
    pov_lead: 'What was played, who won and what people loved most, from the events our games go to.',
    pr_eyebrow: 'Prices', pr_title: 'Simple prices, VAT included', pr1_t: '150 lei / game / day', pr1_d: 'Base price for one game, per day. VAT included.', pr2_t: '3-game pack: 450 lei', pr2_d: 'The 3-game pack is the minimum order. Price per day, VAT included.', pr3_t: '10-game pack: 1,350 lei', pr3_d: 'Order 10 games and pay for 9. Price per day, VAT included.', pr_note: 'Order 10 games and pay for only 9. Free delivery in Timișoara.', rent_sub: 'Giant wooden game for rent for events in Timișoara.', btn_details: 'Details', faq_eyebrow: 'FAQ', faq_title: 'What clients ask us', fl1: 'Event games Timișoara', fl2: 'Team building games Timișoara', fl3: 'Family party games', fl4: 'Giant wooden games', faq1_q: 'What is Custom Family Games?', faq1_a: 'We rent giant wooden games for events in Timișoara: family parties, corporate events, festivals and team-building.', faq2_q: 'What events can I rent the games for?', faq2_a: 'Birthdays, baptisms, weddings, backyard parties, company days, festivals and team-buildings, indoors or outdoors.', faq3_q: 'Do you deliver the games?', faq3_a: 'Yes. Delivery in Timișoara is free.', faq4_q: 'How much does it cost?', faq4_a: '150 lei per game per day, VAT included. The minimum order is a pack of 3 games (450 lei per day). The 10-game pack costs the same as 9 (1,350 lei per day).', faq5_q: 'How big are the games?', faq5_a: 'Each game has its dimensions and weight listed on the Games page, so you know how much space you need.', faq6_q: 'How do I book a game?', faq6_a: 'Send us a quote request with the date and place of the event, or message us on WhatsApp.',
    footer_tag: 'Giant wooden games for rent'
  }
};

/* game names + descriptions live in games-data.js */
if (window.GAMES_T) {
  ['ro', 'en'].forEach(function (l) { for (var k in GAMES_T[l]) T[l][k] = GAMES_T[l][k]; });
}

(function () {
  var page = document.body.getAttribute('data-page') || 'home';

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  function applyLang(lang) {
    var d = T[lang] || T.ro;
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (d[key] !== undefined) nodes[i].textContent = d[key];
    }
    var alts = document.querySelectorAll('[data-i18n-alt]');
    for (var j = 0; j < alts.length; j++) {
      var ak = alts[j].getAttribute('data-i18n-alt');
      if (d[ak] !== undefined) alts[j].setAttribute('alt', d[ak]);
    }
    var ar = document.querySelectorAll('[data-i18n-aria]');
    for (var k = 0; k < ar.length; k++) {
      var avk = ar[k].getAttribute('data-i18n-aria');
      if (d[avk] !== undefined) { ar[k].setAttribute('aria-label', d[avk]); ar[k].setAttribute('title', d[avk]); }
    }
    var phs = document.querySelectorAll('[data-i18n-ph]');
    for (var p = 0; p < phs.length; p++) {
      var pk = phs[p].getAttribute('data-i18n-ph');
      if (d[pk] !== undefined) phs[p].setAttribute('placeholder', d[pk]);
    }
    document.documentElement.lang = lang;
    document.title = d['title_' + page] || document.title;
    var btn = document.getElementById('langBtn');
    if (btn) btn.textContent = lang === 'ro' ? 'EN' : 'RO';
    store('cfg-lang', lang);
    currentLang = lang;
    window.cfgT = function (k) { return (T[currentLang] || T.ro)[k]; };
  }

  var currentLang = store('cfg-lang') || ((navigator.language || 'ro').toLowerCase().indexOf('ro') === 0 ? 'ro' : (store('cfg-lang') || 'ro'));
  if (currentLang !== 'ro' && currentLang !== 'en') currentLang = 'ro';

  /* active menu link */
  var links = document.querySelectorAll('nav a.link');
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute('data-page') === page) links[i].classList.add('active');
  }

  /* language button */
  var langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () { applyLang(currentLang === 'ro' ? 'en' : 'ro'); });

  /* mobile menu */
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.addEventListener('click', function (e) { if (e.target.tagName === 'A') menu.classList.remove('open'); });
  }

  /* contact details */
  var anyContact = false;
  var map = { email: ['mailto:', 'c-email'], phone: ['tel:', 'c-phone'], location: ['', 'c-loc'], facebook: ['', 'c-fb'], instagram: ['', 'c-ig'], tiktok: ['', 'c-tt'] };
  Object.keys(map).forEach(function (k) {
    var val = CONFIG[k];
    var li = document.getElementById(map[k][1]);
    if (!li || !val) return;
    var span = li.querySelector('.val');
    if (map[k][0] || /^https?:/.test(val)) {
      var a = document.createElement('a');
      a.href = map[k][0] ? map[k][0] + val.replace(/\s+/g, '') : val;
      a.textContent = val.replace(/^https?:\/\/(www\.)?/, '');
      if (!map[k][0]) { a.target = '_blank'; a.rel = 'noopener'; }
      span.appendChild(a);
    } else {
      span.textContent = val;
    }
    li.hidden = false;
    anyContact = true;
  });
  var none = document.getElementById('c-none');
  if (none) none.hidden = anyContact;

  /* quote buttons go to the quote form (oferta.html) */

  /* footer year */
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* delivery area / price info (how-it-works section) */
  var info = document.getElementById('howInfo');
  if (info) {
    var shown = false;
    [['i-area', CONFIG.deliveryArea], ['i-price', CONFIG.priceFrom]].forEach(function (p) {
      var el = document.getElementById(p[0]);
      if (!el || !p[1]) return;
      el.querySelector('.v').textContent = p[1];
      el.hidden = false; shown = true;
    });
    info.hidden = !shown;
  }

  /* game details: hide the empty ones, hide the whole list if all empty */
  var specLists = document.querySelectorAll('.specs');
  for (var s1 = 0; s1 < specLists.length; s1++) {
    var rows = specLists[s1].querySelectorAll('.sp'), any = false;
    for (var r = 0; r < rows.length; r++) {
      var has = rows[r].querySelector('dd').textContent.trim() !== '';
      rows[r].hidden = !has; if (has) any = true;
    }
    specLists[s1].hidden = !any;
  }

  /* footer contact */
  var fc = document.getElementById('f-contact');
  if (fc) {
    if (CONFIG.phone) { var fa = document.createElement('a'); fa.href = 'tel:' + CONFIG.phone.replace(/\s+/g, ''); fa.textContent = CONFIG.phone; fc.appendChild(fa); }
    if (CONFIG.email) { var fe = document.createElement('a'); fe.href = 'mailto:' + CONFIG.email; fe.textContent = CONFIG.email; if (fc.firstChild) fc.appendChild(document.createTextNode(' · ')); fc.appendChild(fe); }
    fc.hidden = !fc.firstChild;
  }

  /* WhatsApp buttons on the pages (class wa-btn): shown only when configured; message text follows the language */
  var waBase = CONFIG.whatsapp ? 'https://wa.me/' + CONFIG.whatsapp.replace(/\D+/g, '') : '';
  function waHref() { return waBase + '?text=' + encodeURIComponent((T[currentLang] || T.ro).wa_text); }
  var waList = document.querySelectorAll('.wa-btn, .f-wa');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.wa-btn, .f-wa');
    if (a && waBase) a.href = waHref();
  }, true);
  for (var wi = 0; wi < waList.length; wi++) { if (waBase) { waList[wi].href = waHref(); waList[wi].hidden = false; } }

  /* floating call / WhatsApp buttons (only when configured) */
  if (CONFIG.phone || CONFIG.whatsapp) {
    var fl = document.createElement('div'); fl.className = 'float';
    if (CONFIG.whatsapp) {
      var w = document.createElement('a'); w.className = 'f-wa'; w.target = '_blank'; w.rel = 'noopener';
      w.href = 'https://wa.me/' + CONFIG.whatsapp.replace(/\D+/g, ''); w.textContent = '\uD83D\uDCAC';
      w.setAttribute('data-i18n-aria', 'whatsapp'); fl.appendChild(w);
    }
    if (CONFIG.phone) {
      var c = document.createElement('a'); c.className = 'f-call';
      c.href = 'tel:' + CONFIG.phone.replace(/\s+/g, ''); c.textContent = '\uD83D\uDCDE';
      c.setAttribute('data-i18n-aria', 'call_now'); fl.appendChild(c);
    }
    document.body.appendChild(fl);
  }

  applyLang(currentLang);

  /* optional hero video: only on the home page, phones included (file is ~1 MB), no data-saver / reduced motion */
  (function () {
    var h = document.querySelector('.hero.grain');
    if (!h || !document.getElementById('heroVideoOk')) return;
    var c = navigator.connection || {};
    if (c.saveData || /2g/.test(c.effectiveType || '')) return;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var v = document.createElement('video');
    v.className = 'hero-video'; v.muted = true; v.loop = true; v.autoplay = true;
    v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.preload = 'auto';
    v.poster = 'video/hero-poster.jpg';
    v.oncanplay = function () { h.classList.add('has-video'); var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    v.onerror = function () { v.remove(); };
    v.src = 'video/hero.mp4';
    h.insertBefore(v, h.firstChild);
  })();

  /* hero photo: used automatically when images/hero.jpg exists */
  var hero = document.querySelector('.hero');
  if (hero) {
    var hi = new Image();
    hi.onload = function () { hero.classList.add('has-photo'); };
    hi.src = 'images/hero.jpg';
  }

  /* gallery: shows images/gallery-1.jpg ... gallery-12.jpg automatically */
  var galSec = document.getElementById('gallery'), galGrid = document.getElementById('galleryGrid');
  if (galSec && galGrid) {
    var MAXG = 12, done = 0, ok = [];
    var finish = function () {
      if (++done < MAXG) return;
      ok.sort(function (a, b) { return a - b; });
      ok.forEach(function (n) {
        var box = document.createElement('div'); box.className = 'gitem';
        var im = document.createElement('img');
        im.src = 'images/gallery-' + n + '.jpg'; im.alt = 'Custom Family Games'; im.loading = 'lazy';
        box.appendChild(im); galGrid.appendChild(box);
      });
      if (ok.length) galSec.hidden = false;
    };
    for (var g = 1; g <= MAXG; g++) (function (n) {
      var t = new Image();
      t.onload = function () { ok.push(n); finish(); };
      t.onerror = finish;
      t.src = 'images/gallery-' + n + '.jpg';
    })(g);
  }

  /* scroll reveal */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }
})();

/* Banner „Rezervă din timp 2027” (CONFIG.promo2027 = true / false) */
(function () {
  var sec = document.getElementById('promo2027');
  var C = window.CONFIG || {};
  if (!sec || !C.promo2027 || new Date() > new Date('2027-02-01T00:00:00+02:00')) return;
  var t = function (k) { return (window.cfgT && window.cfgT(k)) || ''; };
  function fill() {
    document.getElementById('promoTitle').textContent = t('promo_bonus_t');
    document.getElementById('promoText').textContent = t('promo_bonus_d');
  }
  fill(); sec.hidden = false;
  var lb = document.getElementById('langBtn'); if (lb) lb.addEventListener('click', function () { setTimeout(fill, 0); });
})();
