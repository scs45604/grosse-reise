/* ==========================================================================
   STORY, TEXTE & EINSTELLUNGEN
   --------------------------------------------------------------------------
   Hier kannst du alles anpassen, ohne die Spiel-Logik anzufassen.

   Platzhalter in Texten:  {heldin}  {mentor}  {haendler}  {n}
   Sprecher in Dialogen:   'heldin', 'mentor', 'haendler',
                           ''  (= Erzähler, ohne Namen)
                           oder ein Name aus SPRECHER (unten), z. B. 'Alte Greta'
   Lange Texte werden automatisch auf mehrere Seiten verteilt.
   ========================================================================== */

const CONFIG = {
  titel: 'Freundin auf großer Reise',
  untertitel: 'Eine Weihnachtsgeschichte',

  heldin:   { name: 'Freundin' },
  mentor:   { name: 'Steff' },
  haendler: { name: 'Sophy' },

  startGold: 30,

  // ---- Die Belohnung in der Truhe (= dein Weihnachtsgeschenk) ----
  belohnung: {
    titel: 'Frohe Weihnachten!',
    zeilen: [
      'In der Truhe liegt ...',
      '',
      '~ HIER DEIN GESCHENK EINTRAGEN ~',
      '',
      'Ich hab dich lieb!',
    ],
    bild: '',             // optional: Bild-Datei, z. B. 'geschenk.jpg' (neben index.html legen)
    gruss: '- dein Stefan',
  },
};

// Aussehen der Figuren (Farben als Hex-Code).
// hairStyle: 'long' | 'short' | 'bald' | 'hood' | 'helm'
const LOOKS = {
  heldin:     { skin: '#f3c9a0', hair: '#6b3a1c', hairStyle: 'long',  top: '#3c9a3c', pants: '#6e4626', shoes: '#3a2414' },
  mentor:     { skin: '#eec29a', hair: '#5a3216', hairStyle: 'short', top: '#2b2b33', pants: '#1f2f5e', shoes: '#151515' },
  haendler:   { skin: '#e8b88a', hair: '#8a8a8a', hairStyle: 'short', top: '#b0662a', pants: '#4a3a2a', shoes: '#2a1a10', beard: '#a0a0a0' },
  baeckerin:  { skin: '#f0c8a0', hair: '#c8743a', hairStyle: 'long',  top: '#c84a4a', pants: '#c84a4a', shoes: '#3a1a1a', robe: true },
  schmied:    { skin: '#d8a070', hair: '#262626', hairStyle: 'short', top: '#5a4632', pants: '#2a2a30', shoes: '#151515', beard: '#262626' },
  wache:      { skin: '#eac09a', hair: '#8a8a94', hairStyle: 'helm',  top: '#34467a', pants: '#3a3a44', shoes: '#1a1a1a' },
  frau:       { skin: '#f0c8a0', hair: '#cfcfcf', hairStyle: 'long',  top: '#7a3a6a', pants: '#5a3a5a', shoes: '#2a1a1a', robe: true },
  kind:       { skin: '#f3c9a0', hair: '#d8a040', hairStyle: 'short', top: '#3a6ac8', pants: '#5a4a2a', shoes: '#2a1a10' },
  mia:        { skin: '#f3c9a0', hair: '#e8d070', hairStyle: 'long',  top: '#d04a6a', pants: '#4a3a5a', shoes: '#2a1a10' },
  // Gegner
  ork:        { skin: '#5e6e34', hair: '#4e4e56', hairStyle: 'helm',  top: '#4a3020', pants: '#2c2016', shoes: '#140e08', tusks: true, eyeCol: '#ff4a20', axe: true },
  orkkrieger: { skin: '#4e5a2c', hair: '#34343c', hairStyle: 'helm',  top: '#5a1e1e', pants: '#2a1e16', shoes: '#140e08', tusks: true, eyeCol: '#ff3010', axe: true },
  skelett:    { skin: '#d4ccb8', hair: '#d4ccb8', hairStyle: 'bald',  top: '#bcb49c', pants: '#a49c84', shoes: '#7a7462', skel: true, eyeCol: '#ff3030' },
  ghul:       { skin: '#7e8c72', hair: '#2a2a20', hairStyle: 'long',  top: '#38322e', pants: '#2a2420', shoes: '#1a1410', robe: true, eyeCol: '#d8ff50' },
  magier:     { skin: '#c8c0d0', hair: '#16101e', hairStyle: 'hood',  top: '#1e1428', pants: '#1e1428', shoes: '#0a0610', robe: true, staff: true, eyeCol: '#c060ff' },
};

// Welche Figur wird im Dialog-Porträt gezeigt, wenn ein Name als Sprecher steht?
const SPRECHER = {
  'Alte Greta': 'frau',
  'Kleiner Tim': 'kind',
  'Mia': 'mia',
  'Bäckerin Hanna': 'baeckerin',
  'Schmied Gorm': 'schmied',
  'Wache': 'wache',
  'Nebelmagier': 'magier',
};

// ---- Ausrüstung, Zauber & Tränke ----
// heilt = Lebenspunkte: 4 = ein Herz (1 = Viertelherz). schutz wird vom Schaden der Gegner abgezogen.
const ITEMS = {
  holzschwert:  { typ: 'waffe',    name: 'Holzschwert',  schaden: 1, preis: 0,   text: 'Ein einfaches Übungsschwert.' },
  eisenschwert: { typ: 'waffe',    name: 'Eisenschwert', schaden: 2, preis: 60,  text: 'Solide Schmiedearbeit. Doppelter Schaden.' },
  runenklinge:  { typ: 'waffe',    name: 'Runenklinge',  schaden: 3, preis: 140, text: 'Eine uralte Klinge voller leuchtender Runen.' },
  lederwams:    { typ: 'ruestung', name: 'Pelzmantel',   schutz: 1,  preis: 40,  text: 'Warm und zäh. Gegner treffen weniger hart.' },
  kettenhemd:   { typ: 'ruestung', name: 'Kettenhemd',   schutz: 2,  preis: 110, text: 'Schwere Rüstung. Deutlich weniger Schaden.' },
  mondamulett:  { typ: 'schmuck',  name: 'Mondamulett',  mana: 4,    preis: 70,  text: 'Erhöht dein maximales Mana um 4.' },
  feuerball:    { typ: 'zauber',   name: 'Feuerball',    kosten: 1,  preis: 0,   text: 'Schleudert eine Flamme. Verbrennt Holz.' },
  licht:        { typ: 'zauber',   name: 'Lichtzauber',  kosten: 2,  preis: 0,   text: 'Vertreibt Nebel, Geister und dunkle Schilde.' },
  heilung:      { typ: 'zauber',   name: 'Heilzauber',   kosten: 3,  heilt: 8,  preis: 60,  text: 'Heilt zwei Herzen.' },
  heiltrank:    { typ: 'trank',    name: 'Heiltrank',    heilt: 12,  preis: 12,  text: 'Füllt drei Herzen auf.' },
  manatrank:    { typ: 'trank',    name: 'Manatrank',    mana: 6,    preis: 12,  text: 'Füllt dein Mana wieder auf.' },
};

// Was der Händler im Dorf verkauft (Reihenfolge = Reihenfolge im Laden)
const LADEN = ['heiltrank', 'manatrank', 'eisenschwert', 'lederwams', 'heilung', 'mondamulett', 'kettenhemd', 'runenklinge'];

// ---- Dialoge ----
const DIALOGE = {
  intro: [
    ['', 'Eichenfurt, ein kleines Dorf am Rande der Wildnis. Dicker Schnee liegt auf den Dächern, und überall brennen schon die Weihnachtslichter ...'],
    ['mentor', 'Da bist du ja, {heldin}! Ich habe schon auf dich gewartet.'],
    ['heldin', 'Was gibt es denn so Dringendes, {mentor}?'],
    ['mentor', 'Siehst du diese alte Truhe unter dem Weihnachtsbaum? Sie ist mit drei magischen Schlössern versiegelt.'],
    ['mentor', 'Die Schlüssel liegen gut versteckt: im Flüsterwald, in der Alten Mine und im Nebelsumpf.'],
    ['heldin', 'Und was ist in der Truhe?'],
    ['mentor', 'Das verrate ich nicht. Aber glaub mir: Es lohnt sich.'],
    ['mentor', 'Hier, nimm das. Jede Heldin braucht ein Schwert.'],
  ],
  intro_ende: [
    ['mentor', 'Und ein paar Goldmünzen. Beim Händler {haendler} am Marktplatz kannst du dich ausrüsten.'],
    ['mentor', 'Mit A greifst du an und sprichst mit Leuten. Über MENÜ wechselst du Ausrüstung und trinkst Tränke.'],
    ['mentor', 'Der Flüsterwald liegt im Norden. Pass auf dich auf, {heldin} - dort jagen Schneewölfe. Ich warte hier auf dich.'],
  ],

  mentor_tipp1: [['mentor', 'Der Flüsterwald liegt im Norden. Schlag ruhig Büsche mit dem Schwert - manchmal steckt Gold darin.']],
  mentor_k1: [
    ['mentor', 'Der Waldschlüssel! Ich wusste, dass du das schaffst.'],
    ['heldin', 'Dieser Frostwolf war riesig. Und er hat gar nicht nett geguckt.'],
    ['mentor', 'In der Alten Mine im Osten haben sich Orks eingenistet. Dafür brauchst du mehr als ein Schwert. Ich bringe dir einen Zauber bei.'],
  ],
  mentor_k1_danach: [
    ['mentor', 'Mit B wirkst du den Feuerball. Er kostet Mana, das sich langsam von selbst auffüllt.'],
    ['mentor', 'In der Mine versperren morsche Bretter den Weg. Feuer sollte helfen. Und nimm dich vor dem Eistroll in Acht!'],
  ],
  mentor_tipp2: [['mentor', 'Die Mine liegt im Osten. Die Haut eines Eistrolls ist hart wie Gletschereis. Lass ihn gegen eine Wand rennen - dann ist er verwundbar.']],
  mentor_k2: [
    ['mentor', 'Der Minenschlüssel! Du wirst ja eine richtige Legende.'],
    ['heldin', 'Der Troll hatte einen ziemlich harten Schädel.'],
    ['mentor', 'Der letzte Schlüssel liegt im Turm des Nebelmagiers, mitten im Sumpf. Dort spuken Schattengeister. Dafür brauchst du Licht.'],
  ],
  mentor_k2_danach: [
    ['mentor', 'Der Lichtzauber vertreibt Nebel und verbrennt Geister. Im Menü kannst du auswählen, welcher Zauber auf B liegt.'],
    ['mentor', 'Der Magier versteckt sich hinter einem Nebelschild. Licht bricht ihn - dann schlag zu!'],
  ],
  mentor_tipp3: [['mentor', 'Der Nebelsumpf liegt im Süden. Nebel weicht nur dem Licht - und das gilt auch für den Schild des Magiers.']],
  mentor_alle: [['mentor', 'Du hast alle drei Schlüssel! Na los, öffne die Truhe!']],

  truhe_fehlt: [['', 'Die Truhe ist mit drei Schlössern versiegelt. Es fehlen noch {n} Schlüssel.']],
  truhe_vorher: [
    ['heldin', 'Drei Schlüssel für drei Schlösser ...'],
    ['mentor', 'Worauf wartest du? Mach sie auf!'],
  ],
  finale: [
    ['mentor', '{heldin}, du hast den Wald, die Mine und den Sumpf bezwungen.'],
    ['mentor', 'Aber das schönste Abenteuer bist du für mich.'],
    ['mentor', 'Frohe Weihnachten!'],
  ],

  haendler_gruss: [['haendler', 'Willkommen! Waffen, Rüstungen, Zauber und Tränke - alles, was das Abenteurerherz begehrt.']],
  haendler_tschuess: [['haendler', 'Komm bald wieder - und bleib warm!']],
  laden_arm: 'Dafür reicht dein Gold leider nicht.',
  laden_hast: 'Das hast du schon.',
  laden_voll: 'Mehr kannst du nicht tragen.',
  laden_gekauft: 'Gekauft: {n}!',

  dorf_frau: [['Alte Greta', 'Ach, Kindchen. Im Sumpf soll ein Magier hausen, der den Nebel beherrscht. Pass bloß auf dich auf.']],
  dorf_kind: [['Kleiner Tim', 'Das Eis auf dem Teich ist noch zu dünn, sagt Mama. Dabei will ich so gerne Schlittschuh laufen!']],
  dorf_mia: [['Mia', 'Den Schneemann hab ich ganz allein gebaut! Er heißt Herr Möhre.']],
  dorf_baeckerin: [['Bäckerin Hanna', 'Du siehst durchgefroren aus! Hier, ein warmer Lebkuchen. Der hilft gegen alles.']],
  dorf_baeckerin_heil: 'Deine Herzen und dein Mana sind wieder voll!',
  dorf_schmied: [['Schmied Gorm', 'Bruno verkauft eine Runenklinge. Teuer, aber jeder Ork rennt davon, wenn er sie sieht.']],
  dorf_wache: [['Wache', 'Im Süden liegt der Nebelsumpf. Seit der Magier dort ist, kommt keiner mehr zurück, der ohne Licht hineingeht.']],

  wald_start: [['heldin', 'Der Flüsterwald ... Irgendwo hier muss der erste Schlüssel sein. Hoffentlich schlafen die Wölfe.']],
  wald_boss: [
    ['', 'Ein Heulen zerreißt die Stille. Der Frostwolf-Alpha springt aus dem Schnee!'],
    ['heldin', 'Braver Hund ... ganz brav ...'],
  ],
  wald_schluessel: [['heldin', 'Der Waldschlüssel! Zeit, zu {mentor} zurückzukehren.']],

  mine_start: [['heldin', 'Ganz schön dunkel hier drin ... Ich höre Orks grunzen. Und da vorne sind morsche Bretter im Weg.']],
  mine_boss: [
    ['', 'Das Eis an der Wand bricht. Ein Eistroll erwacht!'],
    ['heldin', 'Hart wie Gletschereis, hat {mentor} gesagt. Ich muss ihn gegen die Wand rennen lassen!'],
  ],
  mine_schluessel: [['heldin', 'Der Minenschlüssel! Ab zurück ins Dorf.']],

  sumpf_start: [['heldin', 'Brr, was für ein Nebel. Und irgendetwas flüstert zwischen den toten Bäumen ...']],
  turm_boss: [
    ['Nebelmagier', 'Wer wagt es, meinen Turm zu betreten?'],
    ['heldin', 'Ich will nur den Schlüssel. Gib ihn her, dann gehe ich wieder.'],
    ['Nebelmagier', 'Haha! Niemand durchdringt meinen Nebelschild!'],
  ],
  turm_boss_kurz: [['Nebelmagier', 'Du schon wieder?']],
  turm_schluessel: [['heldin', 'Der Nebelschlüssel! Das war der letzte. Schnell zurück zu {mentor}!']],

  gesperrt_mine: [['heldin', 'Den Weg zur Mine nehme ich später. Zuerst der Flüsterwald im Norden.']],
  gesperrt_sumpf: [['heldin', 'Der Sumpf ist mir noch zu unheimlich. Eins nach dem anderen.']],
  erst_mentor: [['heldin', 'Ich sollte zuerst {mentor} den Schlüssel zeigen.']],

  verschlossen: [['', 'Ein verschlossener Steinblock. Dafür brauchst du einen kleinen Schlüssel.']],
  hebel: [['', 'Klack! Irgendwo hat sich ein schweres Gitter geöffnet.']],
  hebel_schon: [['', 'Der Hebel ist schon umgelegt.']],
  leer: [['', 'Die Truhe ist leer.']],
  ohnmacht: [['mentor', '(Kopf hoch, {heldin}! Ruh dich kurz aus und versuch es noch einmal.)']],

  kein_mana: 'Nicht genug Mana!',
  kein_zauber: 'Du kennst noch keinen Zauber.',
  hint_holz: 'Das Holz würde gut brennen ...',
  hint_hart: 'Zu hart!',
  hint_schild: 'Nebelschild!',

  schilder: {
    nord: 'Norden: Flüsterwald',
    ost: 'Osten: Alte Mine. Betreten auf eigene Gefahr - Orks!',
    sued: 'Süden: Nebelsumpf',
    haus: 'Haus von {mentor}. Bitte nicht stören - außer mit Plätzchen.',
    taverne: 'Gasthaus "Zum frostigen Krug" - heute Glühwein!',
    wald: 'Flüsterwald. Achtung, Schneewölfe!',
    wald_tor: 'Hinter dem Steinblock liegt das Revier des Frostwolfs.',
    mine: 'Achtung, Einsturzgefahr! Morsche Bretter versperren die Stollen.',
    sumpf: 'Wer den Nebel lichten will, braucht Licht.',
  },

  item: {
    gold: 'Du hast {n} Goldmünzen gefunden!',
    kleiner_schluessel: 'Du hast einen kleinen Schlüssel gefunden! Er öffnet einen verschlossenen Steinblock.',
    heiltrank: 'Du hast einen Heiltrank gefunden!',
    manatrank: 'Du hast einen Manatrank gefunden!',
    holzschwert: 'Du hast das HOLZSCHWERT erhalten! Drücke A, um zuzuschlagen.',
    zauber: 'Du hast den Zauber {n} gelernt! Drücke B, um ihn zu wirken.',
    k1: 'Du hast den WALDSCHLÜSSEL erhalten! Außerdem wächst dein Herz um ein Herz.',
    k2: 'Du hast den MINENSCHLÜSSEL erhalten! Außerdem wächst dein Herz um ein Herz.',
    k3: 'Du hast den NEBELSCHLÜSSEL erhalten! Außerdem wächst dein Herz um ein Herz.',
  },
};
