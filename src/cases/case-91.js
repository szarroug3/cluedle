// Case 91: Nuit Blanche. Drafted by Claude; edit freely.

export default {
  id: "nuit-blanche",
  title: "Nuit Blanche",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Perfumer Dies at His Organ on Eve of New Scent",
    dateline: "RIVERSIDE, Jan. 22, 1948",
    body:
      "Thibault Rivaud, 54, chief perfumer of Parfums Étoile, collapsed and died at his perfume organ on Lafayette " +
      "Street this afternoon, a week before his new scent, Nuit Blanche, was to be shown to the trade.\n" +
      "Rivaud, called the finest nose in America, came from Grasse fourteen years ago. He worked at a tiered organ " +
      "of eight hundred bottles, smelled each one from a paper strip, and let nobody else set a bottle on it.\n" +
      "His apprentice found him on the floor at half past four, a paper strip still in his hand. Police have closed " +
      "the laboratory and carried away a number of bottles.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "sauvage",
      name: "Mireille Sauvage",
      role: "The apprentice",
      description: "Six years at Rivaud’s elbow, at the bench beside his. Her hands smell of tuberose all winter; Nuit Blanche is built on it.",
      statement: {
        text: "At three he sent me out of the organ room, as he always does for a last trial. I was at my bench next door when I heard him fall.",
        isLie: false,
      },
    },
    {
      id: "pellerin",
      name: "Gaspard Pellerin",
      role: "The owner",
      description: "Owns Parfums Étoile and all its debts. Rivaud had an offer from a Paris house and meant to take his formulas with him.",
      statement: {
        text: "I was at the bank with the auditors from two until five. I came back to police on the stairs.",
        isLie: false,
      },
    },
    {
      id: "pfender",
      name: "Dr. Kurt Pfender",
      role: "The chemist",
      description: "Runs the analysis room and keeps its poison cabinet. Came over in 1946; Rivaud called him “the Captain” and asked where he spent the war.",
      statement: {
        text: "The poison cabinet was locked all day. I ate a sandwich at my bench and never left the laboratory.",
        isLie: true,
        truthOptions: [
          "He lunched at the Blue Plate from one till two and left the cabinet open",
          "He spent the afternoon at the bank with Mr. Pellerin",
          "He was in the organ room with Mr. Rivaud at three",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "quinault",
      name: "Babette Quinault",
      role: "The Étoile girl",
      description: "Her face has sold Étoile scents in every magazine since 1945. Rivaud wanted a younger face for Nuit Blanche.",
      statement: {
        text: "I came at four for the photographs. Thibault wouldn’t see me, so I sat in the showroom with the photographer until the screaming started.",
        isLie: false,
      },
    },
    {
      id: "roche",
      name: "Jules Roche",
      role: "The bottler",
      description: "Runs the bottling line and the stockroom. Jasmine absolute, at two hundred dollars a pound, has been leaving the stockroom by the ounce.",
      statement: {
        text: "I ran the line all afternoon, lavender water, four hundred dozen. The girls on the line never lost sight of me.",
        isLie: false,
      },
    },
    {
      id: "solange",
      name: "Solange Rivaud",
      role: "The wife",
      description: "Married to Rivaud twenty years and living apart from him for three. He kept her on a small allowance and a large insurance policy.",
      statement: {
        text: "Thibault and I lunched at the Hotel Lafayette from one till two. He was in high spirits and paid. I spent the afternoon in the shops on Main Street.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "credit", text: "Credit for her scent" },
    { id: "formulas", text: "To keep the formulas in the house" },
    { id: "war", text: "To bury his war record" },
    { id: "ads", text: "To keep her face in the ads" },
    { id: "jasmine", text: "To hide the stolen jasmine" },
    { id: "insurance", text: "To collect the insurance" },
  ],

  weapons: [
    { id: "almond", name: "A doctored almond bottle", detail: "The perfume organ" },
    { id: "atomizer", name: "A poisoned atomizer", detail: "Showroom" },
    { id: "flacon", name: "A crystal flacon", detail: "Display case" },
    { id: "scarf", name: "A silk scarf", detail: "Coat rack" },
    { id: "nitric", name: "A beaker of nitric acid", detail: "Chemist’s bench" },
    { id: "chloroform", name: "A chloroform pad", detail: "Stillroom" },
  ],

  clues: [
    "The coroner: prussic acid, breathed in, not swallowed. His stomach is clean, and it killed him inside a minute.",
    "On the organ, the bottle labeled Bitter Almond holds prussic acid, which smells the same. He sniffed it from a paper strip and fell. The real bottle is gone.",
    "The real bitter almond turned up in the sample room’s waste bin. Only three people carry a sample-room key: the apprentice, the chemist and the bottler.",
    "The poison bottle’s neck smells faintly of tuberose. Only one bench in the house worked tuberose today.",
  ],

  photo: { caption: "Parfums Étoile, Lafayette Street", scene: "office" },

  // Rivaud's code is on the advertising proof. The lunch check catches the liar; the bench sheet backs the last clue.
  evidence: [
    { id: "lunch", kind: "receipt", label: "The Blue Plate Lunch Room", note: "Jan. 22, 1:10 p.m. Chicken à la king, coffee, pie. 85¢. Found in Dr. Pfender’s overcoat." },
    { id: "bench-sheet", kind: "slip", label: "Parfums Étoile · Bench Sheet · Thurs. Jan. 22", note: "Bench 1, T. Rivaud: Nuit Blanche, last trial. Bench 2, M. Sauvage: tuberose absolute. Bench 3, K. Pfender: assays. Line, J. Roche: lavender water." },
    { id: "proof", kind: "card", label: "Advertising proof · March", note: "NUIT BLANCHE. A new night, by Thibault Rivaud of Parfums Étoile." },
  ],

  cipher: {
    hiddenOn: "evidence:proof",
    plaintext: "THE HEART OF NUIT BLANCHE IS NOT MINE, BUT PARIS NEED NEVER KNOW.",
    shift: 14,
    keepWords: ["BLANCHE"],
    doodle: "star",
  },

  solution: { suspectId: "sauvage", motiveId: "credit", weaponId: "almond" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Mireille Sauvage built the tuberose heart of Nuit Blanche, and the proofs for March said “by Thibault " +
        "Rivaud.” He meant to carry it to Paris as his own. While Dr. Pfender lunched at the Blue Plate with his " +
        "cabinet open, she drew off his prussic acid, filled a Bitter Almond bottle with it, set it in its place on " +
        "the organ, and dropped the real one in the sample-room bin. At half past four Rivaud sniffed his last strip. Her " +
        "tuberose fingers were on the bottle’s neck.",
      saved:
        "Dr. Pfender keeps his post and learns to lock his cabinet. Parfums Étoile shows Nuit Blanche in the spring, " +
        "and the new proofs carry no perfumer’s name at all.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the apprentice, Mireille Sauvage, for the scent he called his own. She swapped the bitter almond on " +
        "his organ for prussic acid, which smells the same, and let his famous nose do the rest.",
      cost:
        "The police took the chemist for his open cabinet. Mireille Sauvage left for Paris in March with the formula " +
        "for Nuit Blanche in her head.",
    },
  },

  shareLine: "Trust your nose, but not too far.",
};
