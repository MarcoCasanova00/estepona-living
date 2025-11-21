import { PromptTemplate, ModifierCategory } from './types';

export const PROMPTS: PromptTemplate[] = [
  {
    id: 'villa_ext',
    title: 'Vista Esterna Villa',
    description: 'Villa moderna con architettura bianca, vetrate e giardino mediterraneo.',
    category: 'General',
    text: 'Vista esterna di una villa moderna con architettura bianca pulita, ampie vetrate, tetto piatto. Ampio giardino mediterraneo con ulivi, bouganvillee, palme nane, piscina a sfioro turchese con vista mare, cielo azzurro limpido. Stile minimalista, lusso discreto, luce solare diretta calda. Estepona, Costa del Sol, Spagna. --ar 16:9 --v 5.2'
  },
  {
    id: 'living_room',
    title: 'Soggiorno Costiero',
    description: 'Soggiorno luminoso in microcemento e travi in legno sbiancato.',
    category: 'General',
    text: 'Soggiorno ampio e luminoso, pavimento in microcemento beige chiaro, pareti bianche testurizzate, travi in legno sbiancato sul soffitto. Divani in lino grezzo color sabbia, cuscini in tessuti naturali (cotone, juta). Tavolino basso in legno massello chiaro, grandi finestre ad arco con vista sul Mediterraneo, tendaggi bianchi leggeri che fluttuano. Elementi decorativi in ceramica artigianale locale, piante d\'interno verdi, luce naturale diffusa. Estepona style. --ar 3:2 --v 5.2'
  },
  {
    id: 'kitchen_open',
    title: 'Cucina Open Space',
    description: 'Cucina con isola, vista mare e dettagli in legno chiaro.',
    category: 'General',
    text: 'Cucina moderna open-space, mobili su misura in legno chiaro (rovere sbiancato) e bianco opaco, isola centrale con top in quarzo bianco e sgabelli in corda intrecciata. Grandi porte scorrevoli in vetro che si aprono su una terrazza con vista mare. Piastrelle geometriche bianche e blu a pavimento in alcune zone, illuminazione a sospensione minimalista. Ciotola di frutta fresca (agrumi) sul bancone. Fotorealistico. Estepona, Spagna. --ar 4:3 --v 5.2'
  },
  {
    id: 'bedroom_master',
    title: 'Camera Padronale',
    description: 'Atmosfera serena, colori sabbia e vista panoramica.',
    category: 'General',
    text: 'Camera da letto padronale, letto king-size con testiera in lino naturale, biancheria da letto bianca e beige. Grande finestra panoramica con vista sul mare e sulle montagne di Estepona. Pareti color sabbia tenue, pavimento in legno chiaro a spina di pesce. Comodini minimalisti in legno, lampade da tavolo in ceramica grezza, vaso con rami di ulivo. Luce mattutina calda. --ar 16:9 --v 5.2'
  },
  {
    id: 'terrace_summer',
    title: 'Terrazza Panoramica',
    description: 'Pergola, tavolo in legno e vista sulla costa.',
    category: 'General',
    text: 'Terrazza esterna, pavimentazione in terracotta chiara, pergola in legno bianco con rampicanti (gelsomino). Tavolo da pranzo in legno massello con sedie in rattan. Piante mediterranee in vasi di terracotta. Vista panoramica sulla costa di Estepona e sul Mar Mediterraneo, mare cristallino, cielo azzurro. Set up per un pranzo estivo, bicchieri di vino bianco. Luce del tardo pomeriggio. --ar 16:9 --v 5.2'
  },
  {
    id: 'reading_corner',
    title: 'Angolo Lettura',
    description: 'Intimo, poltrona in corda e dettagli boho chic.',
    category: 'Detail',
    text: 'Angolo lettura intimo, poltrona a dondolo in corda intrecciata bianca o beige, morbido cuscino di lino. Finestra ad arco con vista sul giardino mediterraneo. Tavolino basso in tronco d\'albero, pila di libri, tazza di tè. Pianta alta e snella in vaso di terracotta. Luce diffusa e rilassante. Estepona style, boho chic. --ar 2:3 --v 5.2'
  },
  {
    id: 'luxury_bath',
    title: 'Bagno in Travertino',
    description: 'Pietra naturale, doccia a filo e patio interno.',
    category: 'Detail',
    text: 'Bagno spazioso e luminoso, pareti e pavimenti in travertino chiaro lucidato. Doccia a filo pavimento con grande soffione a pioggia, parete divisoria in vetro trasparente. Lavabo doppio in pietra naturale su mobile sospeso in legno scuro. Specchio retroilluminato, candele profumate, asciugamani in lino. Vista su un piccolo patio interno con vegetazione. Lusso minimalista. --ar 5:4 --v 5.2'
  },
  {
    id: 'tile_detail',
    title: 'Dettaglio Azulejos',
    description: 'Macro su intonaco, piastrelle andaluse e legno.',
    category: 'Detail',
    text: 'Dettaglio ravvicinato di un muro in intonaco bianco texturizzato, con inserti di piastrelle artigianali andaluse blu cobalto e bianco (azulejos). Un mobiletto sospeso in legno di ulivo recuperato, con un vaso di ceramica grezza e un rametto di eucalipto. Texture visibili, luce laterale che crea ombre. --ar 1:1 --v 5.2'
  },
  {
    id: 'patio_inner',
    title: 'Patio Andaluso',
    description: 'Fontana mosaico, piante grasse e ciottoli.',
    category: 'Detail',
    text: 'Patio interno tradizionale andaluso, pareti intonacate di bianco, pavimento in ciottoli. Al centro, una piccola fontana con mosaico di piastrelle colorate (blu, verde, giallo ocra). Vasi di terracotta di varie dimensioni con piante grasse e cactus. Un arancio o limone in vaso. Panchina in ferro battuto. Luce solare a chiazze. Estepona. --ar 4:5 --v 5.2'
  },
  {
    id: 'pool_relax',
    title: 'Relax Piscina',
    description: 'Letti balinesi e piscina a sfioro al tramonto.',
    category: 'Detail',
    text: 'Zona relax a bordo piscina, piscina a sfioro con acqua azzurra cristallina. Due letti balinesi moderni con tende bianche leggere, cuscini in tessuti naturali. Pavimentazione in pietra chiara. Vista sulla macchia mediterranea e sul mare. Tramonto dorato, atmosfera tranquilla e lussuosa. --ar 16:9 --v 5.2'
  }
];

export const MODIFIERS: ModifierCategory[] = [
  {
    id: 'style',
    title: 'Stile Architettonico',
    options: [
      'architettura tradizionale andalusa, tetto in tegole rosse',
      'stile contemporaneo, linee pulite, minimalista',
      'rustico chic, pareti in pietra a vista, travi in legno scuro',
      'boho-mediterraneo, elementi etnici, tessuti naturali grezzi'
    ]
  },
  {
    id: 'materials',
    title: 'Materiali e Finiture',
    options: [
      'pavimento in terracotta artigianale',
      'muro in pietra locale, intonaco bianco grezzo',
      'legno di ulivo, rovere chiaro sbiancato',
      'microcemento, dettagli in ottone invecchiato',
      'ceramiche artigianali, tessuti di lino e cotone'
    ]
  },
  {
    id: 'lighting',
    title: 'Illuminazione e Atmosfera',
    options: [
      'luce naturale brillante, mezzogiorno estivo',
      'luce calda del tramonto, ombre lunghe',
      'illuminazione notturna soffusa, lanterne e candele',
      'giorno nuvoloso, luce diffusa e calma',
      'atmosfera fresca e ariosa',
      'atmosfera accogliente e intima'
    ]
  },
  {
    id: 'view',
    title: 'Viste Specifiche',
    options: [
      'vista panoramica sul Mar Mediterraneo',
      'vista sulle montagne della Sierra Bermeja',
      'affaccio su un campo da golf',
      'vista su un tipico borgo andaluso'
    ]
  }
];