// Case 81: The Outrun. Drafted by Claude; edit freely.

export default {
  id: "outrun",
  title: "The Outrun",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Champion Jumper Killed in Fall on Big Hill",
    dateline: "TIMBER RIDGE, Jan. 12, 1947",
    body:
      "Torvald Hjelm, 34, the Norwegian-born jumper who has won the Timber Ridge Cup eight times, was killed this " +
      "morning in a fall from the big hill during practice for this afternoon’s tournament.\n" +
      "Hjelm left the takeoff long and high, as he always does, and the crowd along the outrun cheered. In the air " +
      "his left ski came away from his boot. He struck the landing hill head first and slid to the outrun, where the " +
      "club doctor pronounced him dead.\n" +
      "The winner today was to take the last place on the Olympic team that sails for St. Moritz next winter. The " +
      "tournament is called off, and the sheriff has locked the ski room.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "kvamme",
      name: "Sigrid Kvamme",
      role: "The fiancée",
      description: "Runs the lodge kitchen. Hjelm broke off their engagement at Christmas for a girl in Oslo, and she kept the ring.",
      statement: {
        text: "I was in the lodge kitchen from five, making the jumpers’ porridge. Torvald ate his and never looked at me.",
        isLie: false,
      },
    },
    {
      id: "isaksen",
      name: "Halvor Isaksen",
      role: "The rival jumper",
      description: "Second to Hjelm at every meet for three winters. With Hjelm gone, the Olympic place is his for the taking. Keeps his skis in the ski room.",
      statement: {
        text: "I climbed the tower right behind Torvald and watched him go from the start. I never touched his skis.",
        isLie: false,
      },
    },
    {
      id: "ilonen",
      name: "Arvo Ilonen",
      role: "The young jumper",
      description: "Seventeen, and the best young jumper in the country. Jumped at Lake Placid last winter as a hotel’s guest and says it cost him nothing. Hjelm sits on the club’s amateur committee.",
      statement: {
        text: "I locked my skis in at ten, next to Torvald’s, and went straight to the bunkhouse. I was asleep before eleven.",
        isLie: false,
      },
    },
    {
      id: "kjelland",
      name: "Rune Kjelland",
      role: "The ski-room keeper",
      description: "Hjelm’s coach for ten years, until Hjelm let him go in December. Waxes the club’s skis and keeps the ski-room keys on his belt.",
      statement: {
        text: "I sat up in the wax hut all night, warming the irons for the morning. My keys never left my belt.",
        isLie: true,
        truthOptions: [
          "He was drinking in the village tavern until three",
          "He was in the ski room with Mr. Hjelm’s skis",
          "He was in the lodge kitchen with Miss Kvamme",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "kittle",
      name: "Duncan Kittle",
      role: "The club treasurer",
      description: "Counts the gate. At the annual meeting Hjelm asked where last winter’s gate money went, and the club wants the books by February.",
      statement: {
        text: "I was at the gate from seven, selling tickets with my own hands. I heard the crowd go quiet from there.",
        isLie: false,
      },
    },
    {
      id: "hapgood",
      name: "Eugenia Hapgood",
      role: "The lodge owner",
      description: "Owns the lodge at the foot of the hill. Hjelm holds her mortgage and meant to call it in this spring to build his own jumping school.",
      statement: {
        text: "I was pouring coffee for the judges in their tower from eight. I saw it all, and I wish I hadn’t.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "engagement", text: "Revenge for a broken engagement" },
    { id: "olympics", text: "A place on the Olympic team" },
    { id: "amateur", text: "To keep his amateur standing" },
    { id: "dismissal", text: "Revenge for being let go" },
    { id: "gate", text: "To hide his embezzlement" },
    { id: "mortgage", text: "To keep her lodge" },
  ],

  weapons: [
    { id: "cable", name: "A filed binding cable", detail: "Hjelm’s skis" },
    { id: "water", name: "A bucket of water", detail: "Takeoff table" },
    { id: "flask", name: "A doctored brandy flask", detail: "Judges’ tower" },
    { id: "pole", name: "A ski pole", detail: "Ski-room rack" },
    { id: "iron", name: "A waxing iron", detail: "Wax hut" },
    { id: "spade", name: "A packing spade", detail: "Landing-hill crew" },
  ],

  clues: [
    "The club doctor: a broken neck from the fall. Nothing in his blood, and no mark of any blow before he struck the hill.",
    "His left binding cable parted in the air. The break is bright and square, filed most of the way through. The takeoff was raked dry at dawn.",
    "His skis stood in the locked ski room from ten at night until practice. The only keys are the jumpers’ own and the keeper’s ring.",
    "Under a loose board in the ski-room floor: a three-cornered file, wrapped in a Lake Placid Club handkerchief.",
  ],

  photo: { caption: "The big hill at Timber Ridge", scene: "lodge" },

  // Hjelm penciled his code on the start list. The tavern tab catches the keeper's lie.
  evidence: [
    { id: "start-list", kind: "card", label: "Timber Ridge Cup · Start List", note: "1. T. Hjelm  2. H. Isaksen  3. A. Ilonen. Practice 9 a.m. Tournament 2 p.m." },
    { id: "tavern-tab", kind: "slip", label: "Nordlys Tavern · Timber Ridge Village", note: "R. Kjelland. 5 aquavit, 2 beer. Opened 10:30 p.m., settled 3 a.m." },
    { id: "gate-ledger", kind: "ledger", label: "Timber Ridge Ski Club · Gate, 1946", note: "Taken at the gate, $4,100. Banked, $2,600. Treasurer, D. Kittle." },
  ],

  cipher: {
    hiddenOn: "evidence:start-list",
    plaintext: "A HOTEL PAID ONE OF OUR JUMPERS LAST WINTER. I TELL THE COMMITTEE AFTER THE MEET.",
    shift: 8,
    keepWords: ["COMMITTEE"],
    doodle: "snowflake",
  },

  solution: { suspectId: "ilonen", motiveId: "amateur", weaponId: "cable" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Torvald Hjelm knew that a Lake Placid hotel had paid Arvo Ilonen to jump there last winter, and he meant to " +
        "tell the amateur committee after the meet. That would have ended the boy’s Olympic hopes for good. In the " +
        "small hours Ilonen let himself into the ski room with his own locker key, filed Hjelm’s left cable nearly " +
        "through, and hid the file under the floor. In the morning Hjelm jumped long and high, as he always did.",
      saved:
        "Rune Kjelland spent the night in the Nordlys Tavern, not the wax hut, and lied to keep what was left of his " +
        "job. The cup is jumped next Sunday in Hjelm’s name.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Arvo Ilonen, the seventeen-year-old jumper, keeping his amateur papers clean. He let himself into the ski room " +
        "in the night and filed Hjelm’s binding cable nearly through.",
      cost:
        "The sheriff called it a worn cable. Ilonen won the cup the next Sunday and sailed for St. Moritz with the " +
        "Olympic team.",
    },
  },

  shareLine: "Everyone watched him fly.",
};
