// Case 96: Open Wide. Drafted by Claude; edit freely.

export default {
  id: "open-wide",
  title: "Open Wide",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Dentist Found Dead in His Own Chair",
    dateline: "RIVERSIDE, Jan. 27, 1948",
    body:
      "Dr. Anson Underwood, 61, who has filled the teeth of half of downtown Riverside from Suite 21 of the Medical " +
      "Arts Building since before the first war, was found dead this morning in his own dental chair, the rubber " +
      "mask of his gas machine over his face.\n" +
      "The night janitor found him at eight. The doctor had stayed late on Monday to go over his books, as he did " +
      "at the end of every month, and his nurse locked the outer door behind her at six.\n" +
      "Dr. Underwood gave gas to thousands of patients without losing one. Police do not believe he gave it to himself.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "yarnell",
      name: "Dr. Sheldon Yarnell",
      role: "The junior partner",
      description: "Shares the suite and the waiting room. Underwood refused to let him out of the partnership or take his patients with him.",
      statement: {
        text: "I left the building at half past five and never came back. I was home with my wife by six.",
        isLie: true,
        truthOptions: [
          "He came back at twenty-five to seven to carry his patient files out",
          "He sat in the waiting room until the nurse left",
          "He drove the nurse home and waited in the car",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "tovey",
      name: "Adeline Tovey",
      role: "The dental nurse",
      description: "Gives the gas, keeps the books and weighs out the gold for fillings. Dresses better than a nurse’s pay.",
      statement: {
        text: "I locked the outer door at six, as I always do. Dr. Underwood was at his desk with the ledger, alive and grumbling.",
        isLie: false,
      },
    },
    {
      id: "wakeley",
      name: "Undine Wakeley",
      role: "The patient",
      description: "Lost a front tooth to Underwood’s forceps in November. Her lawyer has written him twice.",
      statement: {
        text: "I had the last appointment, at five, for my new bridge. I paid at the desk and left at half past.",
        isLie: false,
      },
    },
    {
      id: "vesey",
      name: "Myron Vesey",
      role: "The dental supply man",
      description: "Sells the suite its gold, its gas and its plaster. Underwood owed him four months and talked of a cheaper firm.",
      statement: {
        text: "I delivered his gold and two cylinders of gas at four. I was on the six o’clock train to Hartford.",
        isLie: false,
      },
    },
    {
      id: "leona",
      name: "Leona Underwood",
      role: "The doctor’s wife",
      description: "Twenty years younger than her husband. The young partner sends her flowers on her birthday.",
      statement: {
        text: "My sister and I were at the Orpheum from six until nine. Anson often worked late at the end of the month.",
        isLie: false,
      },
    },
    {
      id: "zabriskie",
      name: "Pius Zabriskie",
      role: "The night janitor",
      description: "Did four years in Joliet under another name. Underwood recognized him in the elevator at Christmas.",
      statement: {
        text: "I found him at eight this morning, the mask on his face and the gas machine shut off. I never went into that suite at night.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "partnership", text: "To get out of the partnership" },
    { id: "gold", text: "To hide the stolen gold" },
    { id: "tooth", text: "Revenge for a ruined smile" },
    { id: "debt", text: "To collect an unpaid bill" },
    { id: "marry", text: "To marry the partner" },
    { id: "past", text: "To keep his past buried" },
  ],

  weapons: [
    { id: "gas", name: "The gas machine", detail: "The surgery" },
    { id: "ether", name: "An ether cone", detail: "The instrument cabinet" },
    { id: "novocain", name: "A Novocain syringe", detail: "The instrument tray" },
    { id: "mallet", name: "A gold-foil mallet", detail: "The workbench" },
    { id: "torch", name: "A casting torch", detail: "The laboratory" },
    { id: "forceps", name: "Extraction forceps", detail: "The sterilizer" },
  ],

  clues: [
    "The coroner: no wound and no mark. He went to sleep in the chair and stopped breathing, sometime between six and seven.",
    "No smell of ether, no needle mark. The gas machine’s oxygen valve was shut and its laughing-gas cylinder run dry.",
    "On the rim of the rubber mask, wiped but not well enough, a smear of coral lipstick.",
    "Underwood’s desk diary, in his own hand: “6:30. A.T. The gold. Police in the morning.”",
  ],

  photo: { caption: "The Medical Arts Building, Garnet Street", scene: "office" },

  // Underwood's code is on the back of the gold ledger card. The garage stub catches the partner's lie.
  evidence: [
    { id: "gold-card", kind: "card", label: "Suite 21 · Gold Received and Used", note: "Received, 10 dwt. Used in fillings, 4 dwt. On hand at count: 2 dwt. Weighed twice. A.U." },
    { id: "garage", kind: "stub", label: "Medical Arts Garage", note: "In 6:35 p.m. Out 6:50 p.m. Dr. S. Yarnell’s Chrysler." },
    { id: "lawyer", kind: "letter", label: "Wardell & Thorpe, Attorneys", note: "Our client Mrs. Wakeley will accept $500 for the loss of her tooth, or see you in court." },
  ],

  cipher: {
    hiddenOn: "evidence:gold-card",
    plaintext: "SOMEONE IN THIS SUITE IS SELLING MY GOLD. TONIGHT I ASK THEM TO EXPLAIN.",
    shift: 21,
    keepWords: ["GOLD"],
    doodle: "mask",
  },

  solution: { suspectId: "tovey", motiveId: "gold", weaponId: "gas" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Adeline Tovey had been selling the suite’s gold to a scrap dealer since summer, and Anson Underwood weighed " +
        "it twice. He told her to come back at half past six and explain before he called the police. She came back " +
        "with a sore tooth for him to see to, sat him in his own chair, and gave him the gas with no air behind it, " +
        "the way she had given it to his patients a thousand times the right way.",
      saved:
        "Dr. Yarnell admits he came back for his patient files and saw only a closed door. He keeps the suite, and the " +
        "scrap dealer hands over the gold.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Adeline Tovey, the nurse, hiding the gold she had stolen. She came back at half past six as he asked, " +
        "settled him in the chair and gave him the gas with the oxygen shut off.",
      cost:
        "The garage stub put the young partner in the dock, and his lie did the rest. Miss Tovey gave evidence against " +
        "him in a new fur coat.",
    },
  },

  shareLine: "This won’t hurt a bit.",
};
