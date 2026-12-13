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
// Die Kleidung der Heldin (Mantel, Tuch, Mütze) kommt aus ITEMS und wird darübergezeichnet.
const LOOKS = {
  heldin:     { skin: '#f3c9a0', hair: '#6b3a1c', hairStyle: 'long',  top: '#3c9a3c', pants: '#6e4626', shoes: '#3a2414' },
  mentor:     { skin: '#eec29a', hair: '#5a3216', hairStyle: 'short', top: '#2b2b33', pants: '#1f2f5e', shoes: '#151515' },
  haendler:   { skin: '#f0c8a0', hair: '#b0582a', hairStyle: 'long',  top: '#7a4aa0', pants: '#4a3a5a', shoes: '#2a1a10' },
  baeckerin:  { skin: '#f0c8a0', hair: '#c8743a', hairStyle: 'long',  top: '#c84a4a', pants: '#c84a4a', shoes: '#3a1a1a', robe: true },
  schmied:    { skin: '#d8a070', hair: '#262626', hairStyle: 'short', top: '#5a4632', pants: '#2a2a30', shoes: '#151515', beard: '#262626' },
  alchimist:  { skin: '#e8c4a0', hair: '#d8d8e0', hairStyle: 'short', top: '#2a6a5a', pants: '#2a6a5a', shoes: '#1a1a1a', robe: true, beard: '#d8d8e0' },
  schneiderin:{ skin: '#f3c9a0', hair: '#2a1a14', hairStyle: 'long',  top: '#c83a6a', pants: '#3a2a4a', shoes: '#2a1a10' },
  wirt:       { skin: '#e8b88a', hair: '#8a5a2a', hairStyle: 'bald',  top: '#e8e0d0', pants: '#5a3a20', shoes: '#2a1a10', beard: '#8a5a2a' },
  gast:       { skin: '#eac09a', hair: '#4a4a4a', hairStyle: 'short', top: '#4a6a3a', pants: '#3a3a44', shoes: '#1a1a1a' },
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
  'Alchimist Kaspar': 'alchimist',
  'Schneiderin Lotte': 'schneiderin',
  'Wirt Bruno': 'wirt',
  'Holzfäller Jens': 'gast',
  'Wache': 'wache',
  'Nebelmagier': 'magier',
};

// ---- Ausrüstung, Kleidung, Zauber & Tränke ----
// heilt = Lebenspunkte: 4 = ein Herz (1 = Viertelherz).
// schutz wird vom Schaden der Gegner abgezogen (Körper + Kopf werden zusammengezählt).
// Kleidung ohne schutz ist rein optisch. farbe/saum/farbe2 = Farben an der Figur.
const ITEMS = {
  // Waffen (verkauft der Schmied)
  holzschwert:  { typ: 'waffe', name: 'Holzschwert',  schaden: 1, preis: 0,   farbe: '#c49264', text: 'Ein einfaches Übungsschwert.' },
  eisenschwert: { typ: 'waffe', name: 'Eisenschwert', schaden: 2, preis: 60,  farbe: '#e0e8f0', text: 'Solide Schmiedearbeit. Doppelter Schaden.' },
  runenklinge:  { typ: 'waffe', name: 'Runenklinge',  schaden: 3, preis: 140, farbe: '#7af0ff', text: 'Eine uralte Klinge voller leuchtender Runen.' },
  frostbrecher: { typ: 'waffe', name: 'Frostbrecher', schaden: 4, preis: 240, farbe: '#ff9a4a', text: 'Glühender Zwergenstahl. Vierfacher Schaden.' },

  // Körper (Schneiderin)
  pelzmantel:    { typ: 'koerper', name: 'Pelzmantel',     schutz: 1, preis: 40,  farbe: '#8a5a32', saum: '#f4f0e6', text: 'Warm und zäh. Gegner treffen weniger hart.' },
  lederharnisch: { typ: 'koerper', name: 'Lederharnisch',  schutz: 2, preis: 110, farbe: '#6a4424', saum: '#c8a060', stil: 'harnisch', text: 'Gehärtetes Leder. Deutlich weniger Schaden.' },
  festmantel:    { typ: 'koerper', name: 'Festtagsmantel', preis: 30, farbe: '#c0283a', saum: '#ffffff', text: 'Rot mit weißem Pelzbesatz. Nur für die Optik.' },
  winterumhang:  { typ: 'koerper', name: 'Winterumhang',   preis: 25, farbe: '#2a3a7a', stil: 'umhang', text: 'Ein dunkelblauer Umhang. Nur für die Optik.' },

  // Gesicht (Schneiderin) – nur Optik
  tuch_rot:     { typ: 'gesicht', name: 'Schlauchtuch rot',     preis: 8, farbe: '#d03a3a', text: 'Hält Hals und Kinn warm. Nur für die Optik.' },
  tuch_blau:    { typ: 'gesicht', name: 'Schlauchtuch blau',    preis: 8, farbe: '#3a6ad0', text: 'Hält Hals und Kinn warm. Nur für die Optik.' },
  tuch_gruen:   { typ: 'gesicht', name: 'Schlauchtuch grün',    preis: 8, farbe: '#3a9a4a', text: 'Hält Hals und Kinn warm. Nur für die Optik.' },
  tuch_schwarz: { typ: 'gesicht', name: 'Schlauchtuch schwarz', preis: 8, farbe: '#2a2a34', text: 'Hält Hals und Kinn warm. Nur für die Optik.' },
  tuch_weiss:   { typ: 'gesicht', name: 'Schlauchtuch weiß',    preis: 8, farbe: '#eeeeee', text: 'Hält Hals und Kinn warm. Nur für die Optik.' },

  // Kopf (Schneiderin)
  wollmuetze:   { typ: 'kopf', name: 'Wollmütze',   preis: 10, farbe: '#3a6ac8', farbe2: '#ffffff', stil: 'muetze', text: 'Mit dickem Bommel. Nur für die Optik.' },
  zipfelmuetze: { typ: 'kopf', name: 'Zipfelmütze', preis: 15, farbe: '#c0283a', farbe2: '#ffffff', stil: 'zipfel', text: 'Sehr weihnachtlich. Nur für die Optik.' },
  fellmuetze:   { typ: 'kopf', name: 'Fellmütze',   preis: 20, farbe: '#8a6a4a', stil: 'fell', text: 'Kuschelig warm. Nur für die Optik.' },
  lederhelm:    { typ: 'kopf', name: 'Lederhelm',   schutz: 1, preis: 70, farbe: '#7a5230', stil: 'helm', text: 'Schützt den Kopf vor Ork-Äxten.' },

  // Schmuck & Zauber (Sophys Stand)
  mondamulett:  { typ: 'schmuck', name: 'Mondamulett', mana: 4, preis: 70, text: 'Erhöht dein maximales Mana um 4.' },
  heilung:      { typ: 'zauber',  name: 'Heilzauber',  kosten: 3, heilt: 8, preis: 60, text: 'Heilt zwei Herzen.' },
  feuerball:    { typ: 'zauber',  name: 'Feuerball',   kosten: 1, preis: 0, text: 'Schleudert eine Flamme. Verbrennt Holz und entzündet Feuerschalen.' },
  licht:        { typ: 'zauber',  name: 'Lichtzauber', kosten: 2, preis: 0, text: 'Vertreibt Nebel, Geister und dunkle Schilde.' },

  // Tränke (Alchimist)
  heiltrank:        { typ: 'trank', name: 'Heiltrank',        heilt: 12, preis: 12, text: 'Füllt drei Herzen auf.' },
  grosser_heiltrank:{ typ: 'trank', name: 'Großer Heiltrank', heilt: 28, preis: 30, text: 'Füllt sieben Herzen auf.' },
  manatrank:        { typ: 'trank', name: 'Manatrank',        mana: 6,   preis: 12, text: 'Füllt dein Mana wieder auf.' },
  elixier:          { typ: 'trank', name: 'Lebenselixier',    heilt: 99, mana: 99, preis: 45, text: 'Füllt Herzen und Mana komplett auf.' },
};

// ---- Läden: wer verkauft was (Reihenfolge = Reihenfolge im Laden) ----
const LAEDEN = {
  schmied:   { titel: 'Gorms Schmiede',        waren: ['eisenschwert', 'runenklinge', 'frostbrecher'] },
  alchimist: { titel: 'Kaspars Alchemie',      waren: ['heiltrank', 'grosser_heiltrank', 'manatrank', 'elixier'] },
  schneider: { titel: 'Lottes Schneiderei',    waren: ['pelzmantel', 'lederharnisch', 'festmantel', 'winterumhang',
                                                       'tuch_rot', 'tuch_blau', 'tuch_gruen', 'tuch_schwarz', 'tuch_weiss',
                                                       'wollmuetze', 'zipfelmuetze', 'fellmuetze', 'lederhelm'] },
  haendler:  { titel: '{haendler}s Marktstand', waren: ['heilung', 'mondamulett'] },
};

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
    ['mentor', 'Und ein paar Goldmünzen. Im Dorf gibt es alles, was du brauchst: Gorm schmiedet Waffen, Kaspar braut Tränke und Lotte näht warme Kleidung.'],
    ['mentor', 'Und {haendler} hat am Marktplatz einen Stand mit allerlei Magischem.'],
    ['mentor', 'Mit A greifst du an und sprichst mit Leuten. Über MENÜ wechselst du Ausrüstung und Kleidung und trinkst Tränke.'],
    ['mentor', 'Der Flüsterwald liegt im Norden. Dort gibt es knifflige Rätsel - und Schneewölfe. Ich warte hier auf dich.'],
  ],

  mentor_tipp1: [['mentor', 'Der Flüsterwald liegt im Norden. Auf Eis rutschst du, bis dich etwas aufhält - überleg dir jeden Schritt.']],
  mentor_k1: [
    ['mentor', 'Der Waldschlüssel! Ich wusste, dass du das schaffst.'],
    ['heldin', 'Dieser Frostwolf war riesig. Und er hat gar nicht nett geguckt.'],
    ['mentor', 'In der Alten Mine im Osten haben sich Orks eingenistet. Dafür brauchst du mehr als ein Schwert. Ich bringe dir einen Zauber bei.'],
  ],
  mentor_k1_danach: [
    ['mentor', 'Mit B wirkst du den Feuerball. Er kostet Mana, das sich langsam von selbst auffüllt.'],
    ['mentor', 'Feuer verbrennt morsche Bretter und entzündet alte Feuerschalen. Und nimm dich vor dem Eistroll in Acht!'],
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
  mentor_tipp3: [['mentor', 'Der Nebelsumpf liegt im Süden. Ein Schlag auf einen Kristall lässt rote und blaue Pfosten die Plätze tauschen.']],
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

  // Läden: <laden>_gruss und <laden>_tschuess
  haendler_gruss: [['haendler', 'Willkommen an meinem Stand! Zauberformeln und Schmuck - alles mit ein bisschen Magie.']],
  haendler_tschuess: [['haendler', 'Komm bald wieder - und bleib warm!']],
  schmied_gruss: [['Schmied Gorm', 'Klingen, frisch aus der Esse! Mit einem Holzschwert jagst du keinen Ork in die Flucht.']],
  schmied_tschuess: [['Schmied Gorm', 'Halt die Klinge scharf!']],
  alchimist_gruss: [['Alchimist Kaspar', 'Ah, Kundschaft! Meine Tränke blubbern schon. Der Große Heiltrank ist mein ganzer Stolz.']],
  alchimist_tschuess: [['Alchimist Kaspar', 'Nicht alles auf einmal trinken!']],
  schneider_gruss: [['Schneiderin Lotte', 'Hereinspaziert! Mäntel, Mützen und Schlauchtücher in allen Farben. Was darf es sein?']],
  schneider_tschuess: [['Schneiderin Lotte', 'Steht dir ausgezeichnet!']],
  laden_arm: 'Dafür reicht dein Gold leider nicht.',
  laden_hast: 'Das hast du schon.',
  laden_voll: 'Mehr kannst du nicht tragen.',
  laden_gekauft: 'Gekauft: {n}!',
  laden_angezogen: 'Gekauft und gleich angezogen: {n}!',

  dorf_frau: [['Alte Greta', 'Ach, Kindchen. Im Sumpf soll ein Magier hausen, der den Nebel beherrscht. Pass bloß auf dich auf.']],
  dorf_kind: [['Kleiner Tim', 'Das Eis auf dem Teich ist noch zu dünn, sagt Mama. Dabei will ich so gerne Schlittschuh laufen!']],
  dorf_mia: [['Mia', 'Den Schneemann hab ich ganz allein gebaut! Er heißt Herr Möhre.']],
  dorf_baeckerin: [['Bäckerin Hanna', 'Du siehst durchgefroren aus! Hier, ein warmer Lebkuchen. Der hilft gegen alles.']],
  dorf_baeckerin_heil: 'Deine Herzen und dein Mana sind wieder voll!',
  dorf_wache: [['Wache', 'Im Süden liegt der Nebelsumpf. Seit der Magier dort ist, kommt keiner mehr zurück, der ohne Licht hineingeht.']],
  dorf_wirt: [['Wirt Bruno', 'Willkommen im "Frostigen Krug"! Setz dich ans Feuer. Der Glühwein geht heute aufs Haus.']],
  dorf_gast: [['Holzfäller Jens', 'Im Flüsterwald gibt es einen zugefrorenen Teich. Wer darauf losrennt, rutscht bis zum nächsten Felsen.']],

  // Innenräume
  haus_stefan: [['', 'Das Haus von {mentor}. Es riecht nach Plätzchen und Tannennadeln.']],
  haus_greta: [['', 'Grummelnd schnurrt eine dicke Katze auf dem Sessel. Ansonsten ist niemand zu Hause.']],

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
  turm_start: [['heldin', 'Der Turm des Nebelmagiers. Diese leuchtenden Steine sehen aus wie ein Rätsel ...']],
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
  ohnmacht_raetsel: [['', 'Alle Schalter und Rätsel in diesem Bereich haben sich zurückgesetzt.']],

  // Rätsel
  raetsel_geloest: 'Ein Mechanismus rastet ein ...',
  reihe_falsch: [['', 'Rumms! Die Hebel springen zurück. Die Reihenfolge war wohl falsch.']],
  steine_zurueck: [['', 'Der Wächterstein summt. Alle Steinblöcke kehren an ihren Platz zurück.']],
  waechter_fertig: [['', 'Der Wächterstein schweigt. Das Rätsel ist bereits gelöst.']],
  falle: [['', 'Eine Falle! Aus der Truhe steigen Geister!']],
  block_schwer: 'Zu schwer ... von hier aus geht es nicht weiter.',

  kein_mana: 'Nicht genug Mana!',
  kein_zauber: 'Du kennst noch keinen Zauber.',
  hint_holz: 'Das Holz würde gut brennen ...',
  hint_hart: 'Zu hart!',
  hint_schild: 'Nebelschild!',
  hint_schale: 'Eine kalte Feuerschale ...',

  schilder: {
    nord: 'Norden: Flüsterwald',
    ost: 'Osten: Alte Mine. Betreten auf eigene Gefahr - Orks!',
    sued: 'Süden: Nebelsumpf',
    haus: 'Haus von {mentor}. Bitte nicht stören - außer mit Plätzchen.',
    taverne: 'Gasthaus "Zum frostigen Krug" - heute Glühwein!',
    schmiede: 'Gorms Schmiede - Waffen aller Art',
    alchemie: 'Kaspars Alchemie - Tränke und Elixiere',
    schneiderei: 'Lottes Schneiderei - Mäntel, Mützen, Tücher',
    greta: 'Hier wohnt Greta. Vorsicht, bissige Katze!',

    // Wald
    wald: 'Flüsterwald. Achtung, Schneewölfe!',
    wald_kreuzung: 'Westen: Zugefrorener Teich.   Osten: Steinkreis.   Norden: Revier des Frostwolfs.',
    wald_teich: 'Der Teich ist spiegelglatt. Wer losrutscht, hält erst am nächsten Hindernis.',
    wald_steine: 'Zwei Platten, zwei Steine. Schiebe jeden Stein auf eine Platte, dann öffnet sich das Tor. Verkeilt? Sprich mit dem Wächterstein.',
    wald_tor: 'Hinter dem Steinblock liegt das Revier des Frostwolfs.',
    wald_lager: 'Ork-Lager! Betreten verboten! (Die Rechtschreibung ist eher ... kreativ.)',

    // Mine
    mine: 'Achtung, Einsturzgefahr! Morsche Bretter versperren die Stollen.',
    mine_schalen: 'Vier Schalen, ein Feuer. Entzünde sie alle, bevor die erste erlischt.',
    mine_hebel: 'Die Bergleute merkten sich die Reihenfolge der vier Hebel so: Rot kommt direkt vor Grün. Gelb kommt irgendwann vor Blau. Weder Rot noch Blau ist der Erste. Grün ist nicht der Letzte.',
    mine_tor: 'Zwei Hebel halten das große Tor. Beide müssen umgelegt sein.',

    // Sumpf
    sumpf: 'Wer den Nebel lichten will, braucht Licht.',
    sumpf_kristall: 'Ein Schlag auf den Kristall, und Rot und Blau tauschen die Plätze.',
    sumpf_truhen: 'Nur eine der drei Truhen birgt den Schlüssel. Genau eine Inschrift sagt die Wahrheit.',
    truhe_a: 'Linke Truhe: "Der Schlüssel liegt nicht in mir."',
    truhe_b: 'Mittlere Truhe: "Der Schlüssel liegt nicht in der rechten Truhe."',
    truhe_c: 'Rechte Truhe: "Der Schlüssel liegt in mir."',
    turm_runen: 'Jeder Runenstein, den du berührst, kippt sich selbst und seine Nachbarn. Lass alle neun leuchten.',
  },

  item: {
    gold: 'Du hast {n} Goldmünzen gefunden!',
    kleiner_schluessel: 'Du hast einen kleinen Schlüssel gefunden! Er öffnet einen verschlossenen Steinblock.',
    heiltrank: 'Du hast einen Heiltrank gefunden!',
    grosser_heiltrank: 'Du hast einen Großen Heiltrank gefunden!',
    manatrank: 'Du hast einen Manatrank gefunden!',
    elixier: 'Du hast ein Lebenselixier gefunden!',
    holzschwert: 'Du hast das HOLZSCHWERT erhalten! Drücke A, um zuzuschlagen.',
    zauber: 'Du hast den Zauber {n} gelernt! Drücke B, um ihn zu wirken.',
    k1: 'Du hast den WALDSCHLÜSSEL erhalten! Außerdem wächst dein Herz um ein Herz.',
    k2: 'Du hast den MINENSCHLÜSSEL erhalten! Außerdem wächst dein Herz um ein Herz.',
    k3: 'Du hast den NEBELSCHLÜSSEL erhalten! Außerdem wächst dein Herz um ein Herz.',
  },
};
