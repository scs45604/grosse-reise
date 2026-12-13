/* ==========================================================================
   KARTEN
   --------------------------------------------------------------------------
   Jede Zeile ist eine Reihe Kacheln (1 Zeichen = 16x16 Pixel).

   Begehbar:  .  Schnee      ,  Schnee mit Zweigen    "  gefrorenes Gras
              =  Trampelpfad p  Pflaster   B  Brücke  C  Höhlenboden
              m  Sumpfboden  y  Schilf     P  Turmboden  d  Durchgang
   Blockiert: T  Tanne       b  Busch (mit Schwert schneidbar)
              R  Fels        F  Zaun       ~  Wasser    I  Eis
              r  Dach        q  Dachkante  H  Hauswand  W  Fenster  D  Tür
              k  Marktstand  l  Laterne    j  Bank      u  Brunnen  n  Schneemann
              a  Fass        i  Kiste      h  Holzstapel  z  Schneewehe  E  Amboss
              x  Geschenke   1-6  Weihnachtsbaum (2 breit, 3 hoch)
              X  Höhlenwand  t  Fackel     c  Eiskristall  o  Felsbrocken
              M  Sumpfwasser Y  toter Baum Q  Turmmauer
   Spezial:   K  Steinblock (braucht kleinen Schlüssel)
              G  Gitter (öffnet sich per Hebel)
              w  morsche Bretter (verbrennen mit Feuerball)
              f  Nebel (verschwindet mit Lichtzauber),  g = Nebel über Brücke

   Koordinaten bei Figuren, Truhen usw. sind Kachel-Koordinaten [Spalte, Zeile],
   gezählt ab 0 oben links.
   ========================================================================== */

const MAPS = {
  // ------------------------------------------------------------------ DORF
  dorf: {
    name: 'Eichenfurt',
    music: 'dorf', floor: '.', dusk: 0.36,
    start: [17, 14, 'up'],
    tiles: [
      'TTTTTTTTTTTTTTTTT==TTTTTTTTTTTTTTTTT',
      'TT.z.."Tz.."T.TT,==.TrrrrrrrTTT".TTT',
      'T.rrrrr..rrrrrT..==..rrrrrrr..,..bTT',
      'T.qqqqq..qqqqq..l==l.qqqqqqq..z.""TT',
      'T.HWDWH..HWDWH...==..HWWDWWH.......T',
      'T...=...,..=.....==.a...=..ia"....TT',
      'T...==============================,T',
      'TTbFFFbh...".....==".........rrrrr.T',
      'T.......,z..lppppppppppl.....qqqqqTT',
      'T.rrrrr"....ppjpp12ppjpp...."HWDHH"T',
      'T.qqqqq..",.ppppp34pppppia..,h.=.E.T',
      'T.HWDWH....ipappp56ppppp.kkk.."=...T',
      'T..,=...kkk.ppppppxppppp============',
      'T,..========pppppppppppp============',
      'T......l....ppuppppppnpp...l.....l.T',
      'TT,,.......zpppppppppppp...aa......T',
      'TT..."......lppppppppppl....irrrrrTT',
      'T...IIIII.b......==......,...qqqqqTT',
      'T..IIIIIII.......==.......z..HWDWH.T',
      'T...IIIII,..b,...==............=...T',
      'T.R..............===============...T',
      'T."."...h..R.T..l==l..............,T',
      'TT..,z..."....b.,==....z.T.b...R..TT',
      'TTT"".."..."."...==.z.......R"...TTT',
      'TTTT.....TT,.TT,.==...TT...T...TTTTT',
      'TTTTTTTTTTTTTTTTT==TTTTTTTTTTTTTTTTT',
    ],
    signs: [
      { x: 16, y: 1, t: 'nord' }, { x: 34, y: 11, t: 'ost' }, { x: 19, y: 24, t: 'sued' },
      { x: 5, y: 5, t: 'haus' }, { x: 25, y: 5, t: 'taverne' },
    ],
    npcs: [
      { id: 'mentor', look: 'mentor', x: 19, y: 12, dir: 'down' },
      { id: 'haendler', look: 'haendler', x: 26, y: 10, dir: 'down' },
      { id: 'baeckerin', look: 'baeckerin', x: 9, y: 11, dir: 'down', talk: 'dorf_baeckerin', heal: true },
      { id: 'schmied', look: 'schmied', x: 32, y: 10, dir: 'down', talk: 'dorf_schmied' },
      { id: 'frau', look: 'frau', x: 8, y: 9, dir: 'down', wander: true, talk: 'dorf_frau' },
      { id: 'kind', look: 'kind', x: 11, y: 18, dir: 'down', wander: true, talk: 'dorf_kind' },
      { id: 'mia', look: 'mia', x: 22, y: 14, dir: 'left', talk: 'dorf_mia' },
      { id: 'wache', look: 'wache', x: 16, y: 23, dir: 'right', talk: 'dorf_wache' },
    ],
    bigchest: { x: 17, y: 12 },
    warps: [
      { x: 17, y: 0, w: 2, h: 1, to: 'wald', tx: 15, ty: 24, dir: 'up' },
      { x: 35, y: 12, w: 1, h: 2, to: 'mine', tx: 1, ty: 11, dir: 'right', req: 'ch2', key: 'k1', sperre: 'gesperrt_mine' },
      { x: 17, y: 25, w: 2, h: 1, to: 'sumpf', tx: 15, ty: 1, dir: 'down', req: 'ch3', key: 'k2', sperre: 'gesperrt_sumpf' },
    ],
  },

  // ------------------------------------------------------- KAPITEL 1: WALD
  wald: {
    name: 'Kapitel 1 - Der Flüsterwald',
    music: 'wald', floor: '.', firstVisit: 'wald_start', tint: 'rgba(60,90,160,0.08)',
    start: [15, 24, 'up'],
    tiles: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'TTTTTTTTT..............TTTTTTTTT',
      'TTTTTTTT................TTTTTTTT',
      'TTTTTTT..,.............,.TTTTTTT',
      'TTTTTTT..................TTTTTTT',
      'TTTTTTTT....,...........TTTTTTTT',
      'TTTTTTTTTT............TTTTTTTTTT',
      'TTTTTTTTTTTTTTT=TTTTTTTTTTTTTTTT',
      'TTTTTTTTTTTTTTTKTTTTTTTTTTTTTTTT',
      'TT........TTTT.=.TTTT.....".bTTT',
      'TT.............=..........,..TTT',
      'TT..,........,.=.............TTT',
      'TTI~~~~~~~~~~~~BB~~~~~~~~~~~~ITT',
      'TTII~~~~~~~~~~~BB~~~~~~~~~~~IITT',
      'TT.............==............TTT',
      'TTTTTTTT.......==......TTTTTTTTT',
      'TT...,..T"....T==..b..T..,...TTT',
      'TT......T..R...==.....b......TTT',
      'TT.............==.....b.T....TTT',
      'TT......T."..".=="....T......TTT',
      'TTTTTTTTT.R."".==."".TTTTTTTTTTT',
      'TTTTTTTTT....T.=="....TTTTTTTTTT',
      'TTTTTTTTT"."...==.b...TTTTTTTTTT',
      'TTTTTTTTTT.....==....TTTTTTTTTTT',
      'TTTTTTTTTTTT...==.".TTTTTTTTTTTT',
      'TTTTTTTTTTTTTTT==TTTTTTTTTTTTTTT',
    ],
    signs: [{ x: 14, y: 23, t: 'wald' }, { x: 14, y: 9, t: 'wald_tor' }],
    chests: [
      { id: 'w_key', x: 3, y: 17, give: { kleinerSchluessel: 1 } },
      { id: 'w_gold', x: 27, y: 17, give: { gold: 30 } },
      { id: 'w_trank', x: 3, y: 9, give: { item: 'heiltrank' } },
    ],
    enemies: [
      ['schneewolf', 12, 17], ['schneewolf', 19, 18], ['schneewolf', 11, 22], ['schneewolf', 6, 10],
      ['schneewolf', 24, 11], ['schneewolf', 21, 15], ['ork', 4, 18], ['ork', 26, 18],
      ['ork', 20, 10], ['ork', 8, 11],
    ],
    boss: {
      type: 'frostwolf', x: 15, y: 3, trigger: { x: 7, y: 1, w: 18, h: 6 }, gates: [[15, 7]],
      flag: 'boss1', key: 'k1', intro: 'wald_boss', after: 'wald_schluessel',
    },
    warps: [{ x: 15, y: 25, w: 2, h: 1, to: 'dorf', tx: 17, ty: 1, dir: 'down' }],
  },

  // ------------------------------------------------------ KAPITEL 2: MINE
  mine: {
    name: 'Kapitel 2 - Die Alte Mine',
    music: 'mine', floor: 'C', dark: 0.94, firstVisit: 'mine_start',
    start: [1, 11, 'right'],
    tiles: [
      'XXXXXtXXXXXXXXXXXXXXXtXXXXXtXXXX',
      'XCCCCCCCCCXXXXXXXXXCCCCCCCCCCCXX',
      'XCCCCCCCCCXXXXXXXXXCCCCCCCCCCCXX',
      'XCCcCCCCCCXXXXXXXXXCCCCCCCCCCCXX',
      'XCCCCCCCCCXXXXXXXXXCCCCCCCCCCCXX',
      'XCaCCCCCCCXXXXXXXXXCcCCCCCCCcCXX',
      'XCCCCCCCCCXXXXXXXXXCCCCCCCCCCCXX',
      'XXXXCCXXXXXXXXXXXXXCCCCCCCCCCCXX',
      'XCCCCCCCCCXXtXXXXtXXXXXXXGGXXXXX',
      'XCCCCoCCCCXCCCCCCCCCXXXXXCCXtXXX',
      'XCCCCCCCCCXCCCCCCCCCXCCCCCCCCCXX',
      'CCCCaCCCCCwCCCCCCCaCXCCCCCCCCCXX',
      'CCCCCCCCCCwCCCCCCCCCGCCCCCCCCCXX',
      'XCCCiCCCCCXCCaCCCCCCGCcCCCCCCCXX',
      'XCcCCCCcCCXCCCCCCCCCXCCCCCCCCCXX',
      'XCCCCCCCCCXCCCoCCCCCXCCCCoCCCCXX',
      'XXXXXtXXXXXCCCCCCCCCXCCCCCCCCCXX',
      'XXXXXXXXXXXXXXXCCXXXXCCCCiCCCCXX',
      'XXXXXXXXXXXCCCCCCCCCXCCCCCCCCCXX',
      'XXXXXXXXXXXCcCCCCCCCXCCCCCCCiCXX',
      'XXXXXXXXXXXCCCCCCCCCtCCCCCCCCCXX',
      'XXXXXXXXXXXCCCCCCCCCXCCCCCCCCCXX',
      'XXXXXXXXXXXCCCCCCCCCXCCCCCCCcCXX',
      'XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
    ],
    signs: [{ x: 8, y: 10, t: 'mine' }],
    levers: [
      { id: 'hebel1', x: 8, y: 2, opens: [[20, 12], [20, 13]] },
      { id: 'hebel2', x: 18, y: 21, opens: [[25, 8], [26, 8]] },
    ],
    chests: [
      { id: 'm_gold', x: 2, y: 2, give: { gold: 25 } },
      { id: 'm_mana', x: 12, y: 21, give: { item: 'manatrank' } },
      { id: 'm_trank', x: 28, y: 21, give: { item: 'heiltrank' } },
      { id: 'm_gold2', x: 22, y: 15, give: { gold: 35 } },
    ],
    enemies: [
      ['frostfledermaus', 5, 3], ['frostfledermaus', 6, 12], ['frostfledermaus', 15, 12], ['frostfledermaus', 25, 12],
      ['frostfledermaus', 24, 19], ['skelett', 16, 14], ['skelett', 14, 20], ['orkkrieger', 17, 19],
      ['orkkrieger', 27, 16],
    ],
    boss: {
      type: 'eistroll', x: 23, y: 3, trigger: { x: 19, y: 1, w: 11, h: 7 }, gates: [[25, 8], [26, 8]],
      flag: 'boss2', key: 'k2', intro: 'mine_boss', after: 'mine_schluessel',
    },
    warps: [{ x: 0, y: 11, w: 1, h: 2, to: 'dorf', tx: 34, ty: 12, dir: 'left' }],
  },

  // ----------------------------------------------------- KAPITEL 3: SUMPF
  sumpf: {
    name: 'Kapitel 3 - Der Nebelsumpf',
    music: 'sumpf', floor: 'm', fog: true, firstVisit: 'sumpf_start', tint: 'rgba(30,30,70,0.16)',
    start: [15, 1, 'down'],
    tiles: [
      'YYYYYYYYYYYYYYYmmYYYYYYYYYYYYYYY',
      'YYmmmmyymmmmmmmmmmmmmmyymmmmmmYY',
      'YYmmMMymmmmmmmmmmmymmmymmmMMmmYY',
      'YYmMMMmmmYmmmmmmmRmmmmYmmmMMMmYY',
      'YYmmMymmmmmmmmmRmmmmmmmmmmmMmmYY',
      'YYmmymmmmmmmmmmmmmmmmmYmmmmmmmYY',
      'YYYYffYYYYmmmmmymmmymmmmmmmmYmYY',
      'YYmmmmmmYYMMMMMBBMMMMMYmmmmmmmYY',
      'YYmmmymmYYMMMMMBBMMMMMYmmYmmmmYY',
      'YYymmmmmYYMMMMMggMMMMMYmmmmmmmYY',
      'YYmmmmmmYYMMMMMBBMMMMMYmmmmmymYY',
      'YYmmyMmmYYMMMMMBBMMMMMYmymmmmmYY',
      'YYmmmmmmYYmmmmmmmmmmmmYYYYYYYYYY',
      'YYmmmmmmYYmmmymmmmmymmYYYYYYYYYY',
      'YYmmmmmmYYmmmmmmmmmmmmYYYYYYYYYY',
      'YYYYYYYYYYQQQQQKQQQQQQYYYYYYYYYY',
      'YYYYYYYYYYQQQQQdQQQQQQYYYYYYYYYY',
      'YYYYYYYYYYQQQQQQQQQQQQYYYYYYYYYY',
      'YYYYYYYYYYQQQQQQQQQQQQYYYYYYYYYY',
      'YYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYY',
    ],
    signs: [{ x: 13, y: 5, t: 'sumpf' }],
    chests: [
      { id: 's_key', x: 3, y: 13, give: { kleinerSchluessel: 1 } },
      { id: 's_gold', x: 28, y: 8, give: { gold: 40 } },
      { id: 's_trank', x: 6, y: 8, give: { item: 'heiltrank' } },
    ],
    enemies: [
      ['schattengeist', 5, 10], ['schattengeist', 26, 9], ['schattengeist', 12, 3], ['schattengeist', 20, 4],
      ['moorghul', 8, 2], ['moorghul', 24, 5], ['moorghul', 12, 13], ['moorghul', 19, 12],
      ['skelett', 17, 13],
    ],
    warps: [
      { x: 15, y: 0, w: 2, h: 1, to: 'dorf', tx: 17, ty: 24, dir: 'up' },
      { x: 15, y: 16, w: 1, h: 1, to: 'turm', tx: 11, ty: 10, dir: 'up' },
    ],
  },

  // ------------------------------------------------- TURM DES NEBELMAGIERS
  turm: {
    name: 'Turm des Nebelmagiers',
    music: 'sumpf', floor: 'P', tint: 'rgba(60,20,90,0.22)',
    start: [11, 10, 'up'],
    tiles: [
      'QQQQQQQQQQQQQQQQQQQQQQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPQPPPPPPPPPPPPQPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPQPPPPPPPPPPPPQPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QPPPPPPPPPPPPPPPPPPPPQ',
      'QQQQQQQQQQQdQQQQQQQQQQ',
    ],
    boss: {
      type: 'nebelmagier', x: 11, y: 3, trigger: { x: 1, y: 1, w: 20, h: 10 }, gates: [[11, 11]],
      flag: 'boss3', key: 'k3', intro: 'turm_boss', introKurz: 'turm_boss_kurz', after: 'turm_schluessel',
      points: [[3, 5], [18, 5], [11, 2], [11, 6], [6, 8], [15, 2], [15, 8], [7, 2]],
    },
    warps: [{ x: 11, y: 11, w: 1, h: 1, to: 'sumpf', tx: 15, ty: 14, dir: 'down' }],
  },
};
