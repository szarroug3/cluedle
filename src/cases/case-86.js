// Case 86: The Second Sitting. Drafted by Claude; edit freely.

export default {
  id: "second-sitting",
  title: "The Second Sitting",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Railroad Official Dies at Dining Car Table",
    dateline: "CLEVELAND, Jan. 17, 1948",
    body:
      "Osric Marchbanks, 61, superintendent of dining-car service for the Great Lakes & Western, collapsed at his " +
      "table aboard the westbound Arrow shortly after nine Friday evening, between Erie and Ashtabula, and was dead " +
      "before the train reached Cleveland.\n" +
      "Marchbanks had ridden the Arrow’s diner all week without announcing himself, eating every meal and writing " +
      "in a small black notebook. The car seats forty-four at eleven tables, and he took the same one at the second " +
      "sitting every night.\n" +
      "Railroad police held the dining crew aboard at Cleveland. The notebook has not been found.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "lutz",
      name: "Ozias Lutz",
      role: "The steward",
      description: "Runs the car, seats the passengers and keeps the key to the liquor locker. Marchbanks had been counting the rye bottles all week.",
      statement: {
        text: "I seated the second sitting at a quarter past eight and stood at the pantry end all through it. I watched Moss carry the sherbet from the window straight to table 4.",
        isLie: false,
      },
    },
    {
      id: "navarro",
      name: "Ramiro Navarro",
      role: "The chef",
      description: "Twenty years at the Arrow’s range. Marchbanks meant to put frozen steam-table dinners on the line by spring and pension him off.",
      statement: {
        text: "I never left my range all evening. Mr. Marchbanks sent his compliments on the whitefish, which he never did before.",
        isLie: false,
      },
    },
    {
      id: "nevins",
      name: "Elzie Nevins",
      role: "The pantryman",
      description: "Makes the salads, the coffee and the desserts in the pantry. In 1925 a Pullman district boss named Marchbanks fired his father for carrying a union card.",
      statement: {
        text: "I dished forty sherbets that sitting, same as every night. I couldn’t tell you which glass went where.",
        isLie: false,
      },
    },
    {
      id: "moss",
      name: "Jarvis Moss",
      role: "The waiter",
      description: "Serves tables one through six and runs a quiet book on the horses for the crew. Marchbanks wrote him up for it at Buffalo.",
      statement: {
        text: "I never set foot off the car from Buffalo to Cleveland. I was on the floor every minute of that sitting.",
        isLie: true,
        truthOptions: [
          "He stepped off at Erie to wire a bet to Florida",
          "He was in the pantry with the sherbet",
          "He was in the passenger’s roomette",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "lanier",
      name: "Odette Lanier",
      role: "The secretary",
      description: "Took Marchbanks’s letters for nine years and expected to marry him. He is engaged to a widow in Chicago, and Miss Lanier read it in the papers.",
      statement: {
        text: "I took dinner on a tray in my roomette. I’d had my fill of watching him eat.",
        isLie: false,
      },
    },
    {
      id: "olcott",
      name: "Garrison Olcott",
      role: "The lunch-counter king",
      description: "Owns forty lunch counters and wants the railroad’s dining contract. Marchbanks turned him down flat in December.",
      statement: {
        text: "I dined at table 6 and sent a cigar over to his table with my card. He sent the cigar back.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "liquor", text: "To hide his liquor accounts" },
    { id: "kitchen", text: "To save his kitchen" },
    { id: "father", text: "Revenge for his father" },
    { id: "book", text: "To stay on the line" },
    { id: "jilted", text: "Jilted after nine years" },
    { id: "contract", text: "To win the dining contract" },
  ],

  weapons: [
    { id: "brass-salts", name: "Brass-cleaning salts", detail: "Pantry locker" },
    { id: "lye", name: "Lye flakes", detail: "Kitchen sink" },
    { id: "powders", name: "Sleeping powders", detail: "Roomette 6" },
    { id: "carving-knife", name: "A carving knife", detail: "Chef’s board" },
    { id: "coupling-pin", name: "A coupling pin", detail: "Rear vestibule" },
    { id: "derringer", name: "A pocket derringer", detail: "Passenger’s vest" },
  ],

  clues: [
    "The coroner: something he swallowed at dinner burned his mouth and throat, and killed him within the hour.",
    "The chemist: oxalic acid, the salts the crew dissolve to shine the car’s brass. The tin in the pantry locker is half empty.",
    "Marchbanks wrote his own meal check: consommé, whitefish, lemon sherbet. The acid was only in the sherbet glass, where the lemon hid its sour taste.",
    "The crystals were stirred in under the paper doily and the wafer, and those go on in the pantry before a glass leaves the window.",
  ],

  photo: { caption: "The Arrow’s dining car, set for the second sitting", scene: "train" },

  // Marchbanks penciled his code on the back of the night's menu. The Erie telegram catches the liar.
  evidence: [
    { id: "wire", kind: "telegram", label: "Western Union · Erie, Pa., 8:41 p.m.", note: "TO SAM HIALEAH BOOK STOP TWENTY ON BLUE PENNANT FOURTH RACE SATURDAY STOP J M" },
    { id: "liquor-stock", kind: "ledger", label: "Diner 4417 · Liquor stock", note: "Rye, 12 bottles sent, 6 sold, none on hand. In pencil: “Ask the steward.”" },
    { id: "menu", kind: "card", label: "Great Lakes & Western · Dinner", note: "Consommé, broiled whitefish, lemon sherbet, coffee. $1.85." },
  ],

  cipher: {
    hiddenOn: "evidence:menu",
    plaintext: "SOMEBODY ON THIS CAR HAS A NAME I KNOW. PULL THE OLD 1925 FILES IN CHICAGO.",
    shift: 11,
    keepWords: ["FILES"],
    doodle: "train",
  },

  solution: { suspectId: "nevins", motiveId: "father", weaponId: "brass-salts" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "In 1925 Osric Marchbanks fired Elzie Nevins’s father for carrying a union card, and the old man never worked " +
        "on the railroad again. All week the son watched Marchbanks eat. Friday, when Moss called table 4’s sherbet, " +
        "Nevins stirred a spoonful of the brass salts from his own locker into the glass, set the doily and the wafer " +
        "on top, and slid it through the window.",
      saved:
        "Jarvis Moss’s lie hid nothing worse than a twenty-dollar bet wired from Erie. Blue Pennant ran fourth, and Moss " +
        "kept his job.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Elzie Nevins, the pantryman, settling an old score for his father. He stirred the crew’s brass salts " +
        "into the lemon sherbet and dressed the glass himself.",
      cost:
        "The railroad police took the waiter who lied about Erie. Nevins dished sherbet on the Arrow the next night, and " +
        "the notebook went into the lake at Sandusky.",
    },
  },

  shareLine: "Mind what comes through the window.",
};
