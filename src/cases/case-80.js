// Case 80: The Lector’s Chair. Drafted by Claude; edit freely.

export default {
  id: "lectors-chair",
  title: "The Lector’s Chair",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Cigar Factory Reader Stabbed Below His Chair",
    dateline: "RIVERSIDE, Jan. 11, 1949",
    body:
      "Aurelio Ibarra, 58, lector at La Perla Cigar Company on Fourth Street, was found stabbed to death at the foot " +
      "of his reading platform at one o’clock this afternoon, when two hundred cigar rollers came back from lunch.\n" +
      "The rollers pay the lector out of their own wages to read to them while they work: the morning papers until " +
      "noon, a novel after lunch. Ibarra read from a chair on a platform six feet above the floor, and in twenty years " +
      "the rollers say he never missed a day.\n" +
      "Police found the morning papers on the platform and the novel unopened. La Perla is shut until Thursday.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "jurado",
      name: "Feliciano Jurado",
      role: "The union delegate",
      description: "Rolls at the first bench under the platform. Ibarra was to stand against him for delegate on Friday, and the floor favored Ibarra.",
      statement: {
        text: "At noon I crossed the street to the Centro Obrero and chaired the union meeting until the whistle.",
        isLie: false,
      },
    },
    {
      id: "haro",
      name: "Consuelo Haro",
      role: "The roller",
      description: "The fastest hands on the floor, born three streets away. In December Ibarra read her husband’s name from the police column, taken in a bolita raid, and the whole floor heard it.",
      statement: {
        text: "I ate my lunch on the back step with my sister. I came in at the whistle and saw him lying there.",
        isLie: false,
      },
    },
    {
      id: "kindelan",
      name: "Ramón Kindelán",
      role: "The quiet roller",
      description: "Came up from Key West in 1932 and never speaks of it. Keeps to his bench, even at lunch.",
      statement: {
        text: "I ate at my bench, as I always do, and went out to the alley for a smoke. The lector was marking his book when I went out.",
        isLie: false,
      },
    },
    {
      id: "kusnetz",
      name: "Mendel Kusnetz",
      role: "The owner",
      description: "Owns La Perla. Wants the lector gone and a radio in his place; the rollers swore to walk out if he tried it.",
      statement: {
        text: "I lunched at the Columbia with my banker. I came back at a quarter past one to find police in my factory.",
        isLie: false,
      },
    },
    {
      id: "iglesias",
      name: "Pilar Iglesias",
      role: "The coffee woman",
      description: "Brings the café con leche twice a day and sells bolita numbers with it. Ibarra preached against bolita from the platform, and her trade fell by half.",
      statement: {
        text: "I brought the lector his coffee at noon and left it on the platform step. He thanked me, and that was all.",
        isLie: false,
      },
    },
    {
      id: "huerta",
      name: "Benito Huerta",
      role: "The foreman",
      description: "Has not touched a chaveta since he left the bench for the foreman’s desk. At Christmas Ibarra told him he knew where the missing wrapper leaf went.",
      statement: {
        text: "I went home to Seventh Avenue for my lunch, the same as every day.",
        isLie: true,
        truthOptions: [
          "He was at the back dock, selling the company’s leaf",
          "He was at the union meeting across the street",
          "He was in the office with Mr. Kusnetz",
        ],
        truthIndex: 0,
      },
    },
  ],

  motives: [
    { id: "vote", text: "To win the union vote" },
    { id: "shame", text: "Revenge for her husband’s shame" },
    { id: "past", text: "To bury his past" },
    { id: "radio", text: "To be rid of the lector" },
    { id: "bolita", text: "To save her bolita trade" },
    { id: "leaf", text: "To hide his thefts" },
  ],

  weapons: [
    { id: "chaveta", name: "A chaveta", detail: "Rolling bench" },
    { id: "hammer", name: "A cigar-box hammer", detail: "Packing room" },
    { id: "coffee", name: "Poisoned café con leche", detail: "The coffee can" },
    { id: "press-bar", name: "A press bar", detail: "Pressing room" },
    { id: "cord", name: "A hank of baling cord", detail: "Shipping dock" },
    { id: "revolver", name: "A .32 revolver", detail: "Owner’s desk" },
  ],

  clues: [
    "The coroner: one stab under the left shoulder blade, from a short, curved blade. No poison in him and no other mark. He died about ten past twelve.",
    "A roller’s chaveta, wiped clean, at the bottom of the water barrel beside the platform. Of the six, only the three still at the benches own one.",
    "Thirty members of the Centro Obrero watched their delegate chair the meeting across the street from noon until the whistle.",
    "One column is cut from the morning paper on the platform. The Courier’s copy has it: a Key West story about a striker shot dead in 1931 by a hired strikebreaker who was never found.",
  ],

  photo: { caption: "The rolling floor at La Perla, the lector’s chair above it", scene: "office" },

  // Ibarra's code is on his reading list. The leaf broker's receipt catches the foreman's lie.
  evidence: [
    { id: "reading-list", kind: "card", label: "The lector’s reading list", note: "Mornings: the Courier, La Gaceta, the wire. Afternoons: The Count of Monte Cristo, ch. 41." },
    { id: "leaf-receipt", kind: "receipt", label: "Gulf Leaf Brokers · Cash Purchase", note: "3 bales wrapper leaf, taken at La Perla back dock, 12:05 p.m. $210 paid to B. Huerta." },
    { id: "radio-letter", kind: "letter", label: "M. Kusnetz to Bayshore Radio Co.", note: "Put the loudspeakers in on the 20th. The lector’s chair comes down the same day." },
  ],

  cipher: {
    hiddenOn: "evidence:reading-list",
    plaintext: "I KNOW THE FACE FROM KEY WEST. AFTER LUNCH I READ THE WHOLE STORY ALOUD.",
    shift: 6,
    keepWords: ["STORY"],
    doodle: "pen",
  },

  solution: { suspectId: "kindelan", motiveId: "past", weaponId: "chaveta" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "In the Key West cigar strike of 1931, Ramón Kindelán hired out as a strikebreaker and shot a striker on the " +
        "picket line. Eighteen years later the wire carried the widow’s story, and Aurelio Ibarra knew the quiet " +
        "roller’s face. He cut the column out to read after lunch. Kindelán stayed at his bench while the floor " +
        "emptied, climbed the platform at ten past twelve, and used his chaveta. He dropped it in the water barrel and " +
        "went out to the alley for a smoke.",
      saved:
        "Benito Huerta lied about his lunch to hide three bales of the company’s leaf, not a murder. The widow in Key " +
        "West has a name at last, and the rollers voted to keep the lector’s chair.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Ramón Kindelán, the quiet roller from Key West, burying a killing from the 1931 strike. He waited out " +
        "the lunch hour at his bench, climbed the platform, and used his chaveta before the lector could read the story.",
      cost:
        "Police took the foreman once his leaf thefts came out. Mr. Kusnetz put in his radio, and Kindelán rolled " +
        "cigars under it.",
    },
  },

  shareLine: "Some stories should be read aloud.",
};
