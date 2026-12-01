// Case 79: The Last Inscription. Drafted by Claude; edit freely.

export default {
  id: "last-inscription",
  title: "The Last Inscription",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Stone Carver Found Crushed in His Monument Shed",
    dateline: "RIVERSIDE, Jan. 10, 1948",
    body:
      "Fabian Delisle, 63, who carved most of the angels in Greenlawn Cemetery, was found dead in his carving shed " +
      "at the cemetery gate Friday evening, pinned beneath a granite headstone that had slipped from his chain hoist.\n" +
      "Every winter, when the ground freezes too hard for digging, Greenlawn keeps its dead in the receiving vault " +
      "until the thaw, and Delisle & Dunmore cut their stones. This winter forty-two are waiting.\n" +
      "Police first called it an accident with the hoist. By nightfall they had chalked the shed floor and sent for " +
      "the coroner a second time.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "greaves",
      name: "Lysander Greaves",
      role: "The cemetery superintendent",
      description: "Sells Greenlawn’s lots and signs every burial permit in a left-handed scrawl. His office stands fifty yards from the carving shed.",
      statement: {
        text: "I was in the cemetery office from four o’clock, writing up the week’s burial permits. Nobody came in all afternoon.",
        isLie: false,
      },
    },
    {
      id: "dunmore",
      name: "Bastian Dunmore",
      role: "The partner",
      description: "Owns half of Delisle & Dunmore and keeps its books. Under their agreement, the whole works goes to whichever partner outlives the other.",
      statement: {
        text: "I was up at the Barre quarries all week choosing granite, and came home on the night train. I heard the news at the station.",
        isLie: true,
        truthOptions: [
          "He was at the Riverside Savings Bank, borrowing against the works",
          "He was in the carving shed with his partner",
          "He was in the cemetery office with the superintendent",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "aurelie",
      name: "Aurelie Delisle",
      role: "The daughter",
      description: "Cuts the lettering on her father’s stones, left-handed and better than he ever did. He forbade her to marry the apprentice.",
      statement: {
        text: "I was in the cemetery chapel with the minister from four, setting the brass letters on the war memorial tablet.",
        isLie: false,
      },
    },
    {
      id: "fiorini",
      name: "Amadeo Fiorini",
      role: "The apprentice",
      description: "Carved the weeping angel in the Ellwood plot that the newspapers praised. Delisle let them print his own name under it.",
      statement: {
        text: "At half past three I took the truck to the receiving vault with a stone, and I didn’t get back till after five.",
        isLie: false,
      },
    },
    {
      id: "ellwood",
      name: "Mrs. Leopoldine Ellwood",
      role: "The widow",
      description: "Ordered the weeping angel for her husband’s grave and never paid for it. Delisle was suing her for six hundred dollars.",
      statement: {
        text: "I came by at four to ask him once more about the bill. The shed door was shut and I heard his chisel going, so I went home.",
        isLie: false,
      },
    },
    {
      id: "eberly",
      name: "Ulysses Eberly",
      role: "The rival carver",
      description: "Runs the monument yard on Orchard Street and has wanted the Greenlawn contract for twenty years. Delisle kept it with a handshake.",
      statement: {
        text: "I spent the afternoon in my own yard on Orchard Street, polishing a stone. My two men were with me.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "graves", text: "To hide the double-sold graves" },
    { id: "works", text: "To own the whole works" },
    { id: "marry", text: "To marry the apprentice" },
    { id: "credit", text: "Credit for his carving" },
    { id: "lawsuit", text: "To be rid of a lawsuit" },
    { id: "contract", text: "To win the cemetery contract" },
  ],

  weapons: [
    { id: "mallet", name: "A carver’s mallet", detail: "Carving bench" },
    { id: "hoist", name: "The chain hoist", detail: "Shed rafters" },
    { id: "chisel", name: "A point chisel", detail: "Tool rack" },
    { id: "pinch-bar", name: "A pinch bar", detail: "Stone yard" },
    { id: "acid", name: "Muriatic acid", detail: "Cleaning bucket" },
    { id: "plumb-bob", name: "A brass plumb bob", detail: "Setting kit" },
  ],

  clues: [
    "The coroner: the headstone came down on him after he was dead. He was killed first, by one blow to the temple, around half past four.",
    "The blow was broad and round, not an edge or a point, with granite dust ground into it: the face of a wooden mallet. The bench mallet turned up in the rain barrel, washed clean.",
    "The blow was swung left-handed. Of everyone about the works and the cemetery, only the superintendent and the daughter work left-handed.",
    "The minister: the daughter was with him in the chapel from four until after five, setting the brass letters on the war memorial, and never left his sight.",
  ],

  photo: { caption: "The Delisle & Dunmore carving shed at the Greenlawn gate", scene: "office" },

  // Delisle penciled his code in the order book. The bank slip catches the liar.
  evidence: [
    { id: "bank", kind: "slip", label: "Riverside Savings Bank · Loan Application", note: "Delisle & Dunmore Monument Works, $4,000 against the yard. Applicant B. Dunmore, in person. Fri., Jan. 9, 4:10 p.m." },
    { id: "order-book", kind: "ledger", label: "Delisle & Dunmore · Order Book", note: "Jan. 5: upright, Barre gray, Section C, Lot 40. Jan. 8: flat marker, Section C, Lot 40. Same lot? Ask the office." },
    { id: "permit", kind: "card", label: "Greenlawn Cemetery · Burial Permit", note: "Section C, Lot 40. Interment on the thaw. Lot sold Dec. 1947. Signed L. Greaves, Supt." },
  ],

  cipher: {
    hiddenOn: "evidence:order-book",
    plaintext: "TWO STONES FOR ONE GRAVE. SOMEBODY IS SELLING THE SAME GROUND TWICE.",
    shift: 2,
    keepWords: ["GRAVE"],
    doodle: "bell",
  },

  solution: { suspectId: "greaves", motiveId: "graves", weaponId: "mallet" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Lysander Greaves had been selling Greenlawn’s winter graves twice, counting on the dead to wait in the " +
        "receiving vault until spring. Fabian Delisle noticed two stones ordered for one lot and said he would ask the " +
        "office. At half past four Greaves walked the fifty yards to the shed, struck the old carver down left-handed " +
        "with his own mallet, and let the headstone down off the hoist on top of him. Then he washed the mallet in the " +
        "rain barrel and went back to his permits.",
      saved:
        "Bastian Dunmore admits he was at the bank borrowing against the works, not at the quarries. Forty-two " +
        "families get their own ground in the spring, and Aurelie Delisle cuts the letters on her father’s stone.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the superintendent, Lysander Greaves, hiding the graves he had sold twice. He struck the carver down " +
        "with the bench mallet and dropped the headstone on him to make it an accident.",
      cost:
        "The coroner let the accident stand. In April two families met at the same open grave, and Greaves had " +
        "already left town.",
    },
  },

  shareLine: "Some ground gets sold more than once.",
};
