export type Champion = {
  id: string;
  name: string;
  cost: 1 | 2 | 3 | 4 | 5; // Kept for type safety, though unused in UI
  traits: string[];
};

export type CompChampion = {
  id: string;
  value: number;
};

export type Comp = {
  id: string;
  name: string;
  tier: 'S' | 'A' | 'B';
  champions: CompChampion[];
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
};

export const TRAITS = [
  "Academy", "Chemtech", "Conqueror", "Enforcer", "Family", "Junker", "Rebel", "Sniper", 
  "Sorcerer", "Watcher", "Automata", "Black Rose", "Dominator", "Form Swapper", "Pit Fighter", 
  "Scrap", "Visionary", "Emissary", "Experiment", "High Roller", "Void", "Piltover", "Yordle", 
  "Demacia", "Noxus", "Ionia", "Freljord", "Shadow Isles", "Shurima", "Targon", "Zaun", "Bilgewater", "Ixtal"
];

// STRICTLY filtered list based on the user's provided comps - NO EXTRAS
export const CHAMPIONS: Champion[] = [
  { id: 'ahri', name: 'Ahri', cost: 5, traits: ['Ionia', 'Sorcerer'] },
  { id: 'anivia', name: 'Anivia', cost: 5, traits: ['Freljord', 'Invoker'] },
  { id: 'aphelios', name: 'Aphelios', cost: 4, traits: ['Targon', 'Deadeye'] },
  { id: 'ashe', name: 'Ashe', cost: 2, traits: ['Freljord', 'Deadeye'] },
  { id: 'blitzcrank', name: 'Blitzcrank', cost: 2, traits: ['Piltover', 'Bastion'] },
  { id: 'briar', name: 'Briar', cost: 4, traits: ['Noxus', 'Bruiser'] },
  { id: 'caitlyn', name: 'Caitlyn', cost: 4, traits: ['Piltover', 'Sniper'] },
  { id: 'chogath', name: 'Chogath', cost: 1, traits: ['Void', 'Bruiser'] },
  { id: 'draven', name: 'Draven', cost: 4, traits: ['Noxus', 'Challenger'] },
  { id: 'ekko', name: 'Ekko', cost: 3, traits: ['Piltover', 'Zaun', 'Rogue'] },
  { id: 'gangplank', name: 'Gangplank', cost: 3, traits: ['Bilgewater', 'Gunner'] },
  { id: 'illaoi', name: 'Illaoi', cost: 1, traits: ['Bilgewater', 'Bastion'] },
  { id: 'jarvan', name: 'Jarvan', cost: 4, traits: ['Demacia', 'Strategist'] },
  { id: 'jhin', name: 'Jhin', cost: 1, traits: ['Ionia', 'Vanquisher'] },
  { id: 'jinx', name: 'Jinx', cost: 2, traits: ['Zaun', 'Gunner'] },
  { id: 'leona', name: 'Leona', cost: 4, traits: ['Targon', 'Bastion'] },
  { id: 'loris', name: 'Loris', cost: 4, traits: ['Shurima', 'Strategist'] },
  { id: 'lulu', name: 'Lulu', cost: 5, traits: ['Yordle', 'Enchanter'] },
  { id: 'malzahar', name: 'Malzahar', cost: 1, traits: ['Void', 'Sorcerer'] },
  { id: 'milio', name: 'Milio', cost: 4, traits: ['Ixtal', 'Invoker'] },
  { id: 'mundo', name: 'Mundo', cost: 4, traits: ['Zaun', 'Bruiser'] },
  { id: 'nautilus', name: 'Nautilus', cost: 3, traits: ['Bilgewater', 'Juggernaut'] },
  { id: 'neeko', name: 'Neeko', cost: 3, traits: ['Ixtal', 'Bastion'] },
  { id: 'orianna', name: 'Orianna', cost: 1, traits: ['Piltover', 'Sorcerer'] },
  { id: 'poppy', name: 'Poppy', cost: 1, traits: ['Demacia', 'Bastion'] },
  { id: 'qiyana', name: 'Qiyana', cost: 2, traits: ['Ixtal', 'Rogue', 'Slayer'] },
  { id: 'reksai', name: 'Reksai', cost: 1, traits: ['Void', 'Bruiser'] },
  { id: 'rumble', name: 'Rumble', cost: 3, traits: ['Yordle', 'Gunner'] },
  { id: 'sejuani', name: 'Sejuani', cost: 4, traits: ['Freljord', 'Bruiser'] },
  { id: 'shen', name: 'Shen', cost: 4, traits: ['Ionia', 'Bastion', 'Invoker'] },
  { id: 'sion', name: 'Sion', cost: 5, traits: ['Noxus', 'Bruiser'] },
  { id: 'sona', name: 'Sona', cost: 3, traits: ['Demacia', 'Multicaster'] },
  { id: 'teemo', name: 'Teemo', cost: 2, traits: ['Yordle', 'Strategist'] },
  { id: 'tristana', name: 'Tristana', cost: 1, traits: ['Yordle', 'Gunner'] },
  { id: 'twistedfate', name: 'Twisted Fate', cost: 3, traits: ['Bilgewater', 'Multicaster'] },
  { id: 'vayne', name: 'Vayne', cost: 3, traits: ['Demacia', 'Duelist'] },
  { id: 'viego', name: 'Viego', cost: 1, traits: ['Shadow Isles', 'Rogue'] },
  { id: 'vi', name: 'Vi', cost: 2, traits: ['Piltover', 'Bruiser'] },
  { id: 'xin', name: 'Xin', cost: 5, traits: ['Demacia', 'Duelist'] },
  { id: 'yasuo', name: 'Yasuo', cost: 4, traits: ['Ionia', 'Challenger'] },
  { id: 'zoe', name: 'Zoe', cost: 4, traits: ['Piltover', 'Sorcerer'] },
];

export const COMPS: Comp[] = [
  {
    id: 'bloody-barrels',
    name: 'Bloody Barrels',
    tier: 'S',
    champions: [
      { id: 'twistedfate', value: 2 },
      { id: 'shen', value: 1.25 },
      { id: 'illaoi', value: 1.5 },
      { id: 'draven', value: 2 },
      { id: 'gangplank', value: 2 },
      { id: 'nautilus', value: 2 },
      { id: 'briar', value: 0.5 }
    ],
    description: 'S Tier: Twisted Fate(2), Shen(1.25) Illaoi(1.5), Draven(2), Gangplank(2), Nautilus(2), Briar(.5)',
    difficulty: 'Medium'
  },
  {
    id: 'shurimoon',
    name: 'ShuriMoon',
    tier: 'S',
    champions: [
      { id: 'twistedfate', value: 2 },
      { id: 'illaoi', value: 1.5 },
      { id: 'sion', value: 1.25 },
      { id: 'leona', value: 1.5 },
      { id: 'vi', value: 1.75 },
      { id: 'neeko', value: 1.75 }
    ],
    description: 'S Tier: Twisted Fate(2), Illaoi(1.5), Sion(1.25), Leona(1.5), Vi(1.75), Neeko(1.75)',
    difficulty: 'Medium'
  },
  {
    id: 'unleash-the-void',
    name: 'Unleash the Void',
    tier: 'A',
    champions: [
      { id: 'blitzcrank', value: 1.25 },
      { id: 'chogath', value: 1.75 },
      { id: 'caitlyn', value: 1.25 },
      { id: 'vayne', value: 1.5 },
      { id: 'malzahar', value: 2 },
      { id: 'nautilus', value: 1.5 },
      { id: 'reksai', value: 1.75 }
    ],
    description: 'A Tier: Blitzcrank(1.25), Chogath(1.75), Caitlyn(1.25), Vayne(1.5), Malzahar(2), Nautilus(1.5), Reksai(1.75)',
    difficulty: 'Easy'
  },
  {
    id: 'shadow-spears',
    name: 'Shadow Spears',
    tier: 'A',
    champions: [
      { id: 'xin', value: 1.25 },
      { id: 'ashe', value: 1.25 },
      { id: 'viego', value: 2 },
      { id: 'loris', value: 2 },
      { id: 'vi', value: 0.5 },
      { id: 'draven', value: 1.25 }
    ],
    description: 'A Tier: Xin(1.25), Ashe(1.25), Viego(2), Loris(2), Vi(.5), Draven(1.25)',
    difficulty: 'Hard'
  },
  {
    id: 'sunshard-bard',
    name: 'Sunshard Bard',
    tier: 'A',
    champions: [
      { id: 'milio', value: 2.25 },
      { id: 'qiyana', value: 1.5 },
      { id: 'neeko', value: 1.75 },
      { id: 'vi', value: 1.75 },
      { id: 'orianna', value: 1.75 }
    ],
    description: 'MilIo(2.25), Qiyana(1.5), Neeko(1.75), Vi(1.75), Orianna(1.75)',
    difficulty: 'Medium'
  },
  {
    id: 'unbench-the-kench',
    name: 'Unbench the Kench',
    tier: 'A',
    champions: [
      { id: 'illaoi', value: 1.75 },
      { id: 'sion', value: 1.5 },
      { id: 'twistedfate', value: 2 },
      { id: 'gangplank', value: 2 },
      { id: 'nautilus', value: 2 }
    ],
    description: 'A Tier: Illaoi(1.75) Sion(1.5), Twisted Fate(2), Gangplank(2), Nautilus(2)',
    difficulty: 'Medium'
  },
  {
    id: 'demacia',
    name: 'Demacia',
    tier: 'A',
    champions: [
      { id: 'jarvan', value: 1.75 },
      { id: 'xin', value: 1.5 },
      { id: 'poppy', value: 1.75 },
      { id: 'sona', value: 1.75 },
      { id: 'zoe', value: 1.5 },
      { id: 'vayne', value: 2 },
      { id: 'anivia', value: 1.25 }
    ],
    description: 'A Tier: Jarvan(1.75), Xin(1.5), Poppy(1.75), Sona(1.75), Zoe(1.5), Vayne(2), Anivia(1.25)',
    difficulty: 'Easy'
  },
  {
    id: 'path-of-ionia',
    name: 'Path of Ionia',
    tier: 'A',
    champions: [
      { id: 'shen', value: 1.75 },
      { id: 'xin', value: 1.75 },
      { id: 'jhin', value: 1.75 },
      { id: 'tristana', value: 1.5 },
      { id: 'ahri', value: 2 },
      { id: 'yasuo', value: 1 }
    ],
    description: 'A Tier: Shen(1.75), Xin(1.75), Jhin(1.75), Tristana(1.5), Ahri(2), Yasuo(1)',
    difficulty: 'Hard'
  },
  {
    id: 'tiny-terror',
    name: 'Tiny Terror',
    tier: 'A',
    champions: [
      { id: 'rumble', value: 1.75 },
      { id: 'teemo', value: 1.75 },
      { id: 'poppy', value: 1.75 },
      { id: 'lulu', value: 1.75 },
      { id: 'tristana', value: 1.25 }
    ],
    description: 'A Tier: Rumble(1.75), Teemo(1.75), Poppy(1.75), Lulu(1.75), Tristana(1.25)',
    difficulty: 'Easy'
  },
  {
    id: 'freeze-time',
    name: 'Freeze Time',
    tier: 'A',
    champions: [
      { id: 'jarvan', value: 1.5 },
      { id: 'sejuani', value: 2.25 },
      { id: 'anivia', value: 1.75 },
      { id: 'ashe', value: 1.5 },
      { id: 'sona', value: 0.5 },
      { id: 'xin', value: 0.5 }
    ],
    description: 'A Tier: Jarvan(1.5), Sejuani(2.25), Anivia(1.75), Ashe(1.5), Sona(.5), Xin(.5)',
    difficulty: 'Medium'
  },
  {
    id: 'total-targon',
    name: 'Total Targon',
    tier: 'B',
    champions: [
      { id: 'ashe', value: 1.5 },
      { id: 'zoe', value: 2 },
      { id: 'leona', value: 2 },
      { id: 'sejuani', value: 1.75 },
      { id: 'neeko', value: 1.5 },
      { id: 'anivia', value: 1.5 }
    ],
    description: 'B Tier: Ashe(1.5), Zoe(2), Leona(2), Sejuani(1.75), Neeko(1.5), Anivia(1.5)',
    difficulty: 'Easy'
  },
  {
    id: 'bardphelios',
    name: 'Bardphelios',
    tier: 'B',
    champions: [
      { id: 'aphelios', value: 1.75 },
      { id: 'shen', value: 1.75 },
      { id: 'sion', value: 1.75 },
      { id: 'mundo', value: 1.5 },
      { id: 'illaoi', value: 1.75 }
    ],
    description: 'B Tier: Aphelios(1.75), Shen(1.75), Sion(1.75), Mundo(1.5), Illaoi(1.75)',
    difficulty: 'Medium'
  },
  {
    id: 'noxus-trio',
    name: 'Noxus Trio',
    tier: 'B',
    champions: [
      { id: 'draven', value: 2.25 },
      { id: 'viego', value: 1.25 },
      { id: 'briar', value: 1.75 },
      { id: 'sion', value: 1.75 },
      { id: 'sejuani', value: 1.75 }
    ],
    description: 'B Tier: Draven(2.25), Viego(1.25), Briar(1.75), Sion(1.75), Sejuani(1.75)',
    difficulty: 'Medium'
  },
  {
    id: 'frost-wolf',
    name: 'Frost Wolf',
    tier: 'B',
    champions: [
      { id: 'qiyana', value: 1.25 },
      { id: 'sion', value: 1.25 },
      { id: 'briar', value: 1.25 },
      { id: 'draven', value: 1.25 },
      { id: 'jinx', value: 1.75 },
      { id: 'neeko', value: 0.5 },
      { id: 'ekko', value: 0.5 },
      { id: 'loris', value: 1.75 },
      { id: 'nautilus', value: 1.5 },
      { id: 'vi', value: 1.75 }
    ],
    description: 'B Tier: Qiyana(1.25), Sion(1.25), Briar(1.25), Draven(1.25), Jinx(1.75), Neeko(.5), Ekko(.5), Loris(1.75), Nautilus(1.5), Vi(1.75)',
    difficulty: 'Hard'
  },
  {
    id: 'blood-brothers',
    name: 'Blood Brothers',
    tier: 'B',
    champions: [
      { id: 'yasuo', value: 1.75 },
      { id: 'shen', value: 1.75 },
      { id: 'qiyana', value: 1.5 },
      { id: 'xin', value: 0.5 },
      { id: 'jhin', value: 1.5 }
    ],
    description: 'B Tier: Yasuo(1.75), Shen(1.75), Qiyana(1.5), Xin(.5), Jhin(1.5)',
    difficulty: 'Hard'
  },
  {
    id: 'atakhans-army',
    name: 'Atakhan\'s Army',
    tier: 'B',
    champions: [
      { id: 'sion', value: 1.75 },
      { id: 'briar', value: 1.75 },
      { id: 'qiyana', value: 1.5 },
      { id: 'draven', value: 2.25 }
    ],
    description: 'B Tier: Sion(1.75), Briar(1.75) Qiyana(1.5), Draven(2.25)',
    difficulty: 'Easy'
  },
  {
    id: 'yolo-yordles',
    name: 'Yolo Yordles',
    tier: 'B',
    champions: [
      { id: 'rumble', value: 1.75 },
      { id: 'tristana', value: 1.75 },
      { id: 'teemo', value: 1.75 },
      { id: 'lulu', value: 1.75 },
      { id: 'poppy', value: 1.5 }
    ],
    description: 'B Tier: Rumble(1.75), Tristana(1.75), Teemo(1.75), Lulu(1.75), Poppy(1.5)',
    difficulty: 'Easy'
  },
  {
    id: 'piltover-progress',
    name: 'Piltover Progress',
    tier: 'B',
    champions: [
      { id: 'ekko', value: 1.5 },
      { id: 'vi', value: 1.75 },
      { id: 'blitzcrank', value: 1.25 },
      { id: 'caitlyn', value: 1.75 },
      { id: 'orianna', value: 1.5 },
      { id: 'jinx', value: 1.5 },
      { id: 'loris', value: 1.75 }
    ],
    description: 'B Tier: Ekko(1.5), Vi(1.75), Blitzcrank(1.25), Caitlyn(1.75), Orianna(1.5), Jinx(1.5), Loris(1.75)',
    difficulty: 'Hard'
  },
  {
    id: 'shadow-scissors',
    name: 'Shadow Scissors',
    tier: 'B',
    champions: [
      { id: 'xin', value: 1.25 },
      { id: 'viego', value: 2 },
      { id: 'loris', value: 2 },
      { id: 'ashe', value: 1.25 },
      { id: 'malzahar', value: 1.5 }
    ],
    description: 'B Tier: Xin(1.25), Viego(2), Loris(2), Ashe(1.25), Malzahar(1.5)',
    difficulty: 'Medium'
  }
];

export const TIER_COLORS = {
  S: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  A: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
  B: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
};
