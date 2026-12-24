// Ниво (site-wide selector) -> Секция -> Категория -> Модул
// (docs/Structure.md; source docs: `modules`, `intro`, `plan-phys`)
//
// Sections are science fields whose IDs double as URL paths
// (/mechanics/<module-id>). The level is NEVER part of the URL — it is a
// site-wide filter (LevelContext): a chapter is visible on a section page
// only when its `levels` include the active level (no `levels` = always).

export type Level = '7-8' | '9-10' | '11-12' | 'olymp';

export const LEVELS: Level[] = ['7-8', '9-10', '11-12', 'olymp'];

export const LEVEL_LABELS: { [key in Level]: string } = {
  '7-8': '7–8 клас',
  '9-10': '9–10 клас',
  '11-12': '11–12 клас',
  olymp: 'Специална тема',
};

export const DEFAULT_LEVEL: Level = '9-10';

export type SectionID =
  | 'general'
  | 'mechanics'
  | 'thermodynamics'
  | 'electromagnetism'
  | 'optics'
  | 'modern-physics'
  | 'astronomy';

export type Chapter = {
  name: string;
  items: string[];
  description?: string;
  levels?: Level[];
};

const MODULE_ORDERING: { [key in SectionID]: Chapter[] } = {
  general: [
    {
      name: 'Обща информация',
      description: 'Какво представлява този сайт и как да го използвате.',
      items: [
        'general-intro',
        'about-us',
        'using-modules',
        'olymp-prep',
        'phys-resources',
        'discussions',
      ],
    },
    {
      name: 'Допринасяне към Olympiads XYZ',
      description: 'Как вие можете да ни помогнете.',
      items: [
        'contributing',
        'become-author',
        'adding-solutions',
        'editor-work-mdx',
      ],
    },
    {
      name: 'Мащаб, отношения и мерни единици',
      levels: ['7-8'],
      items: ['methods-78-units', 'methods-78-scale'],
    },
    {
      name: 'Графики и измервания',
      levels: ['7-8'],
      items: ['methods-78-graphs', 'methods-78-measure'],
    },
    {
      name: 'Функции и физични модели',
      levels: ['9-10'],
      items: ['methods-910-lines', 'methods-910-areas', 'methods-910-choice'],
    },
    {
      name: 'Експеримент и обработка на данни',
      levels: ['9-10'],
      items: ['methods-910-lab'],
    },
    {
      name: 'Математически методи',
      levels: ['11-12'],
      items: [
        'methods-1112-extrema',
        'methods-1112-linear',
        'methods-1112-sums',
      ],
    },
    {
      name: 'Експеримент и обработка на данни',
      levels: ['11-12'],
      items: ['methods-1112-decay'],
    },
    {
      name: 'Входни задачи · Prelim',
      levels: ['olymp'],
      items: [
        'st-prelim-bodies',
        'st-prelim-rotation',
        'st-prelim-fields',
        'st-prelim-heat',
        'st-prelim-phases',
      ],
    },
    {
      name: 'Математически методи · P1',
      levels: ['olymp'],
      items: [
        'st-p1-scales',
        'st-p1-small',
        'st-p1-roots',
        'st-p1-limits',
        'st-p1-differentials',
        'st-p1-integrals',
      ],
    },
    {
      name: 'Данни и неопределеност · P2',
      levels: ['olymp'],
      items: [
        'st-p2-random',
        'st-p2-propagation',
        'st-p2-counts',
        'st-p2-fit',
        'st-p2-estimation',
      ],
    },
    {
      name: 'Експериментална подготовка · Expt',
      levels: ['olymp'],
      items: [
        'st-expt-offset',
        'st-expt-calibration',
        'st-expt-design',
        'st-expt-simulation',
      ],
    },
    {
      name: 'Пробно състезание · Вариант А · USAPhOA',
      levels: ['olymp'],
      items: ['st-test-a'],
    },
    {
      name: 'Пробно състезание · Вариант Б · USAPhOB',
      levels: ['olymp'],
      items: ['st-test-b'],
    },
    {
      name: 'Пробно състезание · Вариант В · USAPhOC',
      levels: ['olymp'],
      items: ['st-test-c'],
    },
    {
      name: 'Пробно състезание · Вариант Г · USAPhOD',
      levels: ['olymp'],
      items: ['st-test-d'],
    },
    {
      name: 'Заключителен преговор · Final',
      levels: ['olymp'],
      items: ['st-final-models', 'st-final-papers'],
    },
  ],
  mechanics: [
    {
      name: 'Път, време и скорост',
      levels: ['7-8'],
      items: [
        'mech-78-meet',
        'mech-78-current',
        'mech-78-graphs',
        'mech-78-fall',
      ],
    },
    {
      name: 'Равновесие и движение на свързани тела',
      levels: ['7-8'],
      items: ['mech-78-lever', 'mech-78-pulley', 'mech-78-force'],
    },
    {
      name: 'Работа и енергия',
      levels: ['7-8'],
      items: ['mech-78-energy', 'mech-78-power'],
    },
    {
      name: 'Плътност и състав',
      items: ['modern-78-layers', 'modern-78-counting'],
      levels: ['7-8'],
    },
    {
      name: 'Течности и налягане',
      levels: ['7-8'],
      items: ['mech-78-pressure', 'mech-78-float'],
    },
    {
      name: 'Кинематика',
      levels: ['9-10'],
      items: ['mech-910-traces', 'mech-910-projectile'],
    },
    {
      name: 'Сили и взаимодействия',
      levels: ['9-10'],
      items: ['mech-910-links', 'mech-910-contact', 'mech-910-frame'],
    },
    {
      name: 'Импулс и енергия',
      levels: ['9-10'],
      items: ['mech-910-impulse', 'mech-910-elastic'],
    },
    {
      name: 'Хидростатика и плаване',
      levels: ['9-10'],
      items: ['mech-910-pressure', 'mech-910-float'],
    },
    {
      name: 'Механични трептения',
      levels: ['9-10'],
      items: ['mech-910-spring', 'mech-910-pendulum'],
    },
    {
      name: 'Движение в равнината',
      levels: ['11-12'],
      items: ['mech-1112-range', 'mech-1112-contact'],
    },
    {
      name: 'Сили, енергия и удари',
      levels: ['11-12'],
      items: ['mech-1112-wedge', 'mech-1112-billiards', 'mech-1112-statics'],
    },
    {
      name: 'Въртене на твърдо тяло',
      levels: ['11-12'],
      items: ['mech-1112-roll', 'mech-1112-angular'],
    },
    {
      name: 'Трептения',
      levels: ['11-12'],
      items: ['mech-1112-springs', 'mech-1112-small'],
    },
    {
      name: 'Гравитация и орбити',
      levels: ['11-12'],
      items: ['mech-1112-field', 'mech-1112-orbit'],
    },
    {
      name: 'Флуиди',
      levels: ['11-12'],
      items: ['mech-1112-fluid', 'mech-1112-jet'],
    },
    {
      name: 'Кинематика · M1',
      levels: ['olymp'],
      items: ['st-kin-odes', 'st-kin-tricks', 'st-kin-2d', 'st-kin-optimal'],
    },
    {
      name: 'Статика · M2',
      levels: ['olymp'],
      items: [
        'st-m2-forces',
        'st-m2-tipping',
        'st-m2-concurrent',
        'st-m2-cables',
        'st-m2-work',
        'st-m2-surface',
      ],
    },
    {
      name: 'Динамика · M3',
      levels: ['olymp'],
      items: [
        'st-m3-constraints',
        'st-m3-impulse',
        'st-m3-work',
        'st-m3-collisions',
        'st-m3-continuum',
      ],
    },
    {
      name: 'Трептения · M4',
      levels: ['olymp'],
      items: [
        'st-m4-local',
        'st-m4-springs',
        'st-m4-resonance',
        'st-m4-modes',
        'st-m4-adiabatic',
      ],
    },
    {
      name: 'Въртене в равнината · M5',
      levels: ['olymp'],
      items: [
        'st-m5-center',
        'st-m5-inertia',
        'st-m5-roll',
        'st-m5-impact',
        'st-m5-pendulum',
      ],
    },
    {
      name: 'Гравитация · M6',
      levels: ['olymp'],
      items: [
        'st-m6-shell',
        'st-m6-effective',
        'st-m6-kepler',
        'st-m6-transfer',
        'st-m6-rotating',
        'st-m6-tides',
      ],
    },
    {
      name: 'Механика на флуидите · M7',
      levels: ['olymp'],
      items: [
        'st-m7-depth',
        'st-m7-stability',
        'st-m7-flow',
        'st-m7-jets',
        'st-m7-viscosity',
        'st-m7-capillary',
      ],
    },
    {
      name: 'Въртене в пространството · M8',
      levels: ['olymp'],
      items: [
        'st-m8-axis',
        'st-m8-pivot',
        'st-m8-friction',
        'st-m8-rope',
        'st-m8-perturb',
        'st-m8-geometry',
      ],
    },
    {
      name: 'Вълново уравнение · W1',
      levels: ['olymp'],
      items: [
        'st-w1-pulses',
        'st-w1-energy',
        'st-w1-modes',
        'st-w1-dispersion',
        'st-w1-boundary',
        'st-w1-cavity',
      ],
    },
    {
      name: 'Преговор по механика · MRev',
      levels: ['olymp'],
      items: [
        'st-mrev-scale',
        'st-mrev-stick',
        'st-mrev-corner',
        'st-mrev-gravity',
        'st-mrev-fluid',
      ],
    },
    {
      name: 'Пробно състезание · Механика · USAPhOM',
      levels: ['olymp'],
      items: ['st-test-m'],
    },
  ],
  thermodynamics: [
    {
      name: 'Температура и топлообмен',
      levels: ['7-8'],
      items: ['thermo-78-scale', 'thermo-78-mix'],
    },
    {
      name: 'Мощност и загуби',
      levels: ['7-8'],
      items: ['thermo-78-power', 'thermo-78-cooling'],
    },
    {
      name: 'Промени на агрегатното състояние',
      levels: ['7-8'],
      items: ['thermo-78-melt', 'thermo-78-level'],
    },
    {
      name: 'Топлинни измервания и фазови преходи',
      levels: ['9-10'],
      items: ['thermo-910-calorimeter', 'thermo-910-curve'],
    },
    {
      name: 'Идеален газ и механично равновесие',
      levels: ['9-10'],
      items: ['thermo-910-law', 'thermo-910-balloon'],
    },
    {
      name: 'Първи принцип и топлинни машини',
      levels: ['9-10'],
      items: ['thermo-910-process', 'thermo-910-cycle', 'thermo-910-machine'],
    },
    {
      name: 'Молекули и газови закони',
      levels: ['11-12'],
      items: ['thermo-1112-molecules', 'thermo-1112-pump'],
    },
    {
      name: 'Работа и топлинни машини',
      levels: ['11-12'],
      items: [
        'thermo-1112-adiabat',
        'thermo-1112-engine',
        'thermo-1112-fridge',
      ],
    },
    {
      name: 'Фазови преходи и пренос на енергия',
      levels: ['11-12'],
      items: ['thermo-1112-phase', 'thermo-1112-wall', 'thermo-1112-radiation'],
    },
    {
      name: 'Газове и кинетична теория · T1',
      levels: ['olymp'],
      items: [
        'st-t1-cycle',
        'st-t1-piston',
        'st-t1-atmosphere',
        'st-t1-statistics',
        'st-t1-flux',
      ],
    },
    {
      name: 'Топлина и ентропия · T2',
      levels: ['olymp'],
      items: [
        'st-t2-state',
        'st-t2-entropy',
        'st-t2-microstates',
        'st-t2-radiation',
        'st-t2-conduction',
      ],
    },
    {
      name: 'Фазови преходи · T3',
      levels: ['olymp'],
      items: [
        'st-t3-interface',
        'st-t3-coexist',
        'st-t3-critical',
        'st-t3-balance',
        'st-t3-stream',
      ],
    },
  ],
  electromagnetism: [
    {
      name: 'Ток и електрически вериги',
      levels: ['7-8'],
      items: ['em-78-meter', 'em-78-branches', 'em-78-switches'],
    },
    {
      name: 'Мощност, енергия и измервания',
      levels: ['7-8'],
      items: ['em-78-power', 'em-78-energy', 'em-78-blackbox'],
    },
    {
      name: 'Заряд и потребители',
      items: ['modern-78-charge', 'modern-78-led'],
      levels: ['7-8'],
    },
    {
      name: 'Електрични заряди и поле',
      levels: ['9-10'],
      items: ['em-910-force', 'em-910-work'],
    },
    {
      name: 'Постоянен ток и измерване',
      levels: ['9-10'],
      items: ['em-910-source', 'em-910-bridge'],
    },
    {
      name: 'Кондензатори и превключване',
      levels: ['9-10'],
      items: ['em-910-plates', 'em-910-transfer'],
    },
    {
      name: 'Магнитни сили и индукция',
      levels: ['9-10'],
      items: ['em-910-magnetic', 'em-910-induction'],
    },
    {
      name: 'Полета и енергия',
      levels: ['11-12'],
      items: ['em-1112-stability', 'em-1112-dielectric'],
    },
    {
      name: 'Сложни електрически вериги',
      levels: ['11-12'],
      items: ['em-1112-network', 'em-1112-diode', 'em-1112-transient'],
    },
    {
      name: 'Заряди и проводници в магнитно поле',
      levels: ['11-12'],
      items: ['em-1112-beam', 'em-1112-braking'],
    },
    {
      name: 'Електромагнитни трептения и променлив ток',
      levels: ['11-12'],
      items: ['em-1112-oscillations', 'em-1112-ac'],
    },
    {
      name: 'Електростатика · E1',
      levels: ['olymp'],
      items: [
        'st-e1-gauss',
        'st-e1-flux',
        'st-e1-potential',
        'st-e1-energy',
        'st-e1-shield',
      ],
    },
    {
      name: 'Постоянен ток и капацитет · E2',
      levels: ['olymp'],
      items: [
        'st-e2-images',
        'st-e2-capacitance',
        'st-e2-floating',
        'st-e2-conduction',
        'st-e2-network',
      ],
    },
    {
      name: 'Магнитно поле на постоянни токове · E3',
      levels: ['olymp'],
      items: [
        'st-e3-thevenin',
        'st-e3-spreading',
        'st-e3-relaxation',
        'st-e3-biot',
        'st-e3-ampere',
      ],
    },
    {
      name: 'Сила на Лоренц · E4',
      levels: ['olymp'],
      items: [
        'st-e4-balance',
        'st-e4-wires',
        'st-e4-moments',
        'st-e4-drift',
        'st-e4-hall',
      ],
    },
    {
      name: 'Електромагнитна индукция · E5',
      levels: ['olymp'],
      items: [
        'st-e5-motion',
        'st-e5-faraday',
        'st-e5-inductance',
        'st-e5-gyromagnetic',
        'st-e5-superconductivity',
      ],
    },
    {
      name: 'Променлив ток · E6',
      levels: ['olymp'],
      items: [
        'st-e6-release',
        'st-e6-impedance',
        'st-e6-bridge',
        'st-e6-modes',
        'st-e6-nonlinear',
      ],
    },
    {
      name: 'Електродинамика · E7',
      levels: ['olymp'],
      items: [
        'st-e7-feedback',
        'st-e7-displacement',
        'st-e7-poynting',
        'st-e7-waves',
        'st-e7-radiation',
      ],
    },
    {
      name: 'Електромагнитно поле във вещество · E8',
      levels: ['olymp'],
      items: [
        'st-e8-polar',
        'st-e8-magnetization',
        'st-e8-multipoles',
        'st-e8-interface',
        'st-e8-transducer',
      ],
    },
    {
      name: 'Преговор по електромагнетизъм · ERev',
      levels: ['olymp'],
      items: [
        'st-erev-inverse',
        'st-erev-focus',
        'st-erev-pulse',
        'st-erev-transformer',
        'st-erev-symmetry',
      ],
    },
    {
      name: 'Пробно състезание · Електромагнетизъм · USAPhOE',
      levels: ['olymp'],
      items: ['st-test-e'],
    },
  ],
  optics: [
    { name: 'Вълни и сенки', levels: ['7-8'], items: ['optics-78-signals'] },
    {
      name: 'Отражение и пречупване',
      levels: ['7-8'],
      items: ['optics-78-edges', 'optics-78-mirrors', 'optics-78-water'],
    },
    {
      name: 'Лещи и образи',
      levels: ['7-8'],
      items: ['optics-78-construction', 'optics-78-scale', 'optics-78-chain'],
    },
    {
      name: 'Разпространение на сигнали',
      items: ['modern-78-echo', 'modern-78-clock'],
      levels: ['7-8'],
    },
    {
      name: 'Механични вълни',
      levels: ['9-10'],
      items: ['optics-910-wave', 'optics-910-echo'],
    },
    {
      name: 'Геометрична оптика',
      levels: ['9-10'],
      items: [
        'optics-910-plate',
        'optics-910-guide',
        'optics-910-prism',
        'optics-910-camera',
      ],
    },
    { name: 'Вълнова оптика', levels: ['9-10'], items: ['optics-910-young'] },
    {
      name: 'Механични вълни',
      levels: ['11-12'],
      items: ['optics-1112-modes'],
    },
    {
      name: 'Геометрична оптика',
      levels: ['11-12'],
      items: ['optics-1112-bench', 'optics-1112-telescope', 'optics-1112-path'],
    },
    {
      name: 'Вълнова оптика',
      levels: ['11-12'],
      items: [
        'optics-1112-virtual',
        'optics-1112-coating',
        'optics-1112-spectrum',
        'optics-1112-polarizers',
      ],
    },
    {
      name: 'Геометрична оптика',
      levels: ['olymp'],
      items: [
        'optics-st-transfer',
        'optics-st-thick',
        'optics-st-tilt',
        'optics-st-pupil',
        'optics-st-gradient',
        'optics-st-caustic',
      ],
    },
    {
      name: 'Интерференция и дифракция · W2',
      levels: ['olymp'],
      items: [
        'st-w2-phase',
        'st-w2-film',
        'st-w2-array',
        'st-w2-lattice',
        'st-w2-resolution',
        'st-w2-patterns',
      ],
    },
    {
      name: 'Звук, водни вълни и светлина · W3',
      levels: ['olymp'],
      items: [
        'st-w3-sound',
        'st-w3-polarization',
        'st-w3-water',
        'st-w3-rays',
        'st-w3-images',
        'st-w3-fermat',
      ],
    },
  ],
  'modern-physics': [
    {
      name: 'Заредени частици',
      levels: ['9-10'],
      items: ['modern-910-drop', 'modern-910-ionization', 'modern-910-mass'],
    },
    {
      name: 'Фотони и топлинно излъчване',
      levels: ['9-10'],
      items: [
        'modern-910-photons',
        'modern-910-photoelectric',
        'modern-910-radiation',
      ],
    },
    {
      name: 'От фотоклетката до атомния спектър',
      levels: ['11-12'],
      items: [
        'modern-1112-photocell',
        'modern-1112-spectrum',
        'modern-1112-matter',
      ],
    },
    {
      name: 'Ядра, звезди и излъчване',
      levels: ['11-12'],
      items: ['modern-1112-decay', 'modern-1112-binding', 'modern-1112-star'],
    },
    {
      name: 'При скорости, близки до светлинната',
      levels: ['11-12'],
      items: ['modern-1112-time', 'modern-1112-invariant'],
    },
    {
      name: 'Релативистична кинематика · R1',
      levels: ['olymp'],
      items: [
        'st-r1-events',
        'st-r1-velocity',
        'st-r1-paradoxes',
        'st-r1-invariant',
        'st-r1-rapidity',
      ],
    },
    {
      name: 'Релативистична динамика · R2',
      levels: ['olymp'],
      items: [
        'st-r2-decay',
        'st-r2-scattering',
        'st-r2-threshold',
        'st-r2-systems',
        'st-r2-force',
      ],
    },
    {
      name: 'Релативистични полета · R3',
      levels: ['olymp'],
      items: [
        'st-r3-field',
        'st-r3-current',
        'st-r3-wave',
        'st-r3-canonical',
        'st-r3-gravity',
      ],
    },
    {
      name: 'Полукласическа механика · X1',
      levels: ['olymp'],
      items: [
        'st-x1-wkb',
        'st-x1-bohr',
        'st-x1-states',
        'st-x1-uncertainty',
        'st-x1-statistics',
      ],
    },
    {
      name: 'Атоми, частици и ядра · X2',
      levels: ['olymp'],
      items: [
        'st-x2-recoil',
        'st-x2-decay',
        'st-x2-binding',
        'st-x2-particles',
        'st-x2-laser',
      ],
    },
    {
      name: 'Вещество, звезди и космология · X3',
      levels: ['olymp'],
      items: [
        'st-x3-matter',
        'st-x3-stars',
        'st-x3-degenerate',
        'st-x3-compact',
        'st-x3-cosmos',
      ],
    },
    {
      name: 'Преговор по специални теми · XRev',
      levels: ['olymp'],
      items: [
        'st-xrev-equilibrium',
        'st-xrev-photons',
        'st-xrev-apparent',
        'st-xrev-sound',
        'st-xrev-quantum',
      ],
    },
    {
      name: 'Пробно състезание · Специални теми · USAPhOX',
      levels: ['olymp'],
      items: ['st-test-x'],
    },
  ],
  astronomy: [
    {
      name: 'Небе и време',
      levels: ['7-8'],
      items: ['astro-78-sky', 'astro-78-clocks'],
    },
    {
      name: 'Луната и планетите',
      levels: ['7-8'],
      items: ['astro-78-phases', 'astro-78-orbits'],
    },
    {
      name: 'Телескопи и звездна светлина',
      levels: ['7-8'],
      items: ['astro-78-images', 'astro-78-stars', 'astro-78-light'],
    },
    {
      name: 'Млечният път и други галактики',
      levels: ['7-8'],
      items: ['astro-78-milky-way', 'astro-78-galaxies'],
    },
    {
      name: 'Небесна сфера и орбити',
      levels: ['9-10'],
      items: [
        'astro-910-meridian',
        'astro-910-gravity',
        'astro-910-elongation',
      ],
    },
    {
      name: 'Наблюдения на планети и звезди',
      levels: ['9-10'],
      items: [
        'astro-910-telescope',
        'astro-910-climate',
        'astro-910-transit',
        'astro-910-magnitudes',
      ],
    },
    {
      name: 'Звездни движения и разстояния',
      levels: ['9-10'],
      items: ['astro-910-motion', 'astro-910-distance'],
    },
    {
      name: 'Координатни системи и време',
      levels: ['11-12'],
      items: ['astro-1112-horizon'],
    },
    {
      name: 'Небесна механика',
      levels: ['11-12'],
      items: ['astro-1112-ellipse', 'astro-1112-transfer'],
    },
    { name: 'Телескопи', levels: ['11-12'], items: ['astro-1112-camera'] },
    {
      name: 'Физика на планети и звезди',
      levels: ['11-12'],
      items: [
        'astro-1112-binary',
        'astro-1112-accretion',
        'astro-1112-evolution',
      ],
    },
    {
      name: 'Звездни наблюдения',
      levels: ['11-12'],
      items: ['astro-1112-colour'],
    },
    {
      name: 'Галактическа астрономия',
      levels: ['11-12'],
      items: ['astro-1112-rotation'],
    },
    {
      name: 'Извънгалактическа астрономия',
      levels: ['11-12'],
      items: ['astro-1112-expansion'],
    },
    {
      name: 'Координатни системи и време',
      levels: ['olymp'],
      items: ['astro-st-sphere', 'astro-st-astrometry'],
    },
    { name: 'Небесна механика', levels: ['olymp'], items: ['astro-st-kepler'] },
    { name: 'Телескопи', levels: ['olymp'], items: ['astro-st-ccd'] },
    {
      name: 'Физика на планети и звезди',
      levels: ['olymp'],
      items: ['astro-st-structure', 'astro-st-binaries'],
    },
    {
      name: 'Звездни наблюдения',
      levels: ['olymp'],
      items: ['astro-st-photometry'],
    },
    {
      name: 'Галактическа астрономия',
      levels: ['olymp'],
      items: ['astro-st-oort'],
    },
    {
      name: 'Извънгалактическа астрономия',
      levels: ['olymp'],
      items: ['astro-st-lensing', 'astro-st-cosmology'],
    },
  ],
};

export default MODULE_ORDERING;
export const SECTIONS: SectionID[] = Object.keys(
  MODULE_ORDERING
) as SectionID[];
export const SECTION_LABELS: { [key in SectionID]: string } = {
  general: 'Предговор',
  mechanics: 'Механика',
  thermodynamics: 'Термодинамика',
  electromagnetism: 'Електромагнетизъм',
  optics: 'Оптика',
  'modern-physics': 'Модерна физика',
  astronomy: 'Астрономия',
} as const;

// One stable section URL can have a more specific name in the introductory curriculum.
const gradeNames: Partial<Record<Level, Partial<Record<SectionID, string>>>> = {
  '7-8': {
    thermodynamics: 'Топлинни явления',
    electromagnetism: 'Електрически вериги',
    optics: 'Светлина и звук',
  },
  '9-10': {
    optics: 'Вълни и оптика',
    'modern-physics': 'Атомна физика и излъчване',
  },
};

export function sectionLabel(section: SectionID, level?: Level): string {
  return (level && gradeNames[level]?.[section]) || SECTION_LABELS[section];
}

export const SECTION_SEO_DESCRIPTION: { [key in SectionID]: string } = {
  general:
    'Обща информация за какво представлява този сайт, как да го ползвате и какво са олимпиадите и състезанията по природни науки.',
  mechanics:
    'Механика за олимпиади по физика — кинематика, динамика, енергия, гравитация, трептения и твърдо тяло, от първите стъпки до нивото на IPhO.',
  thermodynamics:
    'Термодинамика за олимпиади по физика — топлинни явления, идеален газ, статистическа физика, от училищното ниво до IPhO.',
  electromagnetism:
    'Електромагнетизъм за олимпиади по физика — електростатика, вериги, магнетизъм и индукция, от училищното ниво до IPhO.',
  optics:
    'Оптика за олимпиади по физика — геометрична и вълнова оптика, лещи, огледала и оптични уреди.',
  'modern-physics':
    'Модерна физика за олимпиади — специална теория на относителността, квантова и атомна физика.',
  astronomy:
    'Модули по астрономия — координатни системи, небесна механика, телескопи, звезди и космология — за националната олимпиада по астрономия, IAO и IOAA.',
};
export const SECTION_SEO_TITLES: { [key in SectionID]: string } = {
  general: 'Предговор',
  mechanics: 'Механика',
  thermodynamics: 'Термодинамика',
  electromagnetism: 'Електромагнетизъм',
  optics: 'Оптика',
  'modern-physics': 'Модерна физика',
  astronomy: 'Астрономия',
};

// Chapters visible at a given level (no `levels` on a chapter = visible at all)
export const chaptersForLevel = (section: SectionID, level: Level): Chapter[] =>
  MODULE_ORDERING[section].filter(
    chapter => !chapter.levels || chapter.levels.includes(level)
  );

// Sections that have any content at a given level (drives nav visibility)
export const sectionsForLevel = (level: Level): SectionID[] =>
  SECTIONS.filter(section =>
    chaptersForLevel(section, level).some(ch => ch.items.length > 0)
  );

const moduleIDToSectionMap: { [key: string]: SectionID } = {};

SECTIONS.forEach(section => {
  MODULE_ORDERING[section].forEach(category => {
    category.items.forEach(moduleID => {
      moduleIDToSectionMap[moduleID] = section;
    });
  });
});

const moduleIDToURLMap: { [key: string]: string } = {};

SECTIONS.forEach(section => {
  MODULE_ORDERING[section].forEach(category => {
    category.items.forEach(moduleID => {
      moduleIDToURLMap[moduleID] = `/${section}/${moduleID}`;
    });
  });
});

export { moduleIDToSectionMap, moduleIDToURLMap };

// A bookmarked module keeps its own neighbours, even if the visitor's
// saved level differs. Shared introductory pages use the saved preference.
export function moduleLevel(id: string): Level | undefined {
  const section = moduleIDToSectionMap[id];
  const levels = MODULE_ORDERING[section]?.find(ch =>
    ch.items.includes(id)
  )?.levels;
  return levels?.length === 1 ? levels[0] : undefined;
}
