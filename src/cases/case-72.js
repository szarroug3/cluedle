// Case 72: The Black Mink. Drafted by Claude; edit freely.

export default {
  id: "black-mink",
  title: "The Black Mink",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Fur Auctioneer Found Dead Among His Pelts",
    dateline: "RIVERSIDE, Jan. 3, 1948",
    body:
      "Septimus Ballantyne, 61, whose January fur sale on Tannery Row draws buyers from fifteen states, was found dead " +
      "at noon today in the cold room beneath his own auction floor, among forty thousand dollars’ worth of hanging " +
      "pelts.\n" +
      "Ballantyne called the morning break at eleven, as he has every sale day since the war, and went below. When " +
      "the bell rang to resume at a quarter past, his junior partner took the rostrum in his place, and the bidding " +
      "went on over his head for most of an hour.\n" +
      "The porter found him face down under the black mink. The sale is suspended and the pelts are under police seal.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "carrick",
      name: "Anders Carrick",
      role: "The grader",
      description: "The house grader. Sorts every pelt in the grading room upstairs, signs the grade cards, and clerks the sale from a desk beside the rostrum.",
      statement: {
        text: "At the break I had my coffee at the grading table, alone with the pelts. When I came down at a quarter past to clerk, the gavel was gone from the rostrum.",
        isLie: false,
      },
    },
    {
      id: "ackroyd",
      name: "Tobin Ackroyd",
      role: "The consigner",
      description: "A northern fur trader who consigned the sale’s prize lot, forty skins of black mink. Ballantyne had never sold for him before.",
      statement: {
        text: "At the break I sat in my seat and smoked. I never left the sale room.",
        isLie: true,
        truthOptions: [
          "He crossed Tannery Row to the telegraph office and wired his bank",
          "He went down to the cold room to look at his mink",
          "He went up to the grading room",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "cranmer",
      name: "Rowland Cranmer",
      role: "The junior partner",
      description: "Has waited twenty years for Ballantyne to retire. Under their agreement the firm comes to him whole if the old man dies.",
      statement: {
        text: "Through the break Miss Arkwright and I tallied the morning’s bids in the office, door open, until the bell.",
        isLie: false,
      },
    },
    {
      id: "arkwright",
      name: "Georgette Arkwright",
      role: "The bookkeeper",
      description: "Kept the books and, for six years, Ballantyne’s company. At Christmas he ended it with a fox scarf and a note.",
      statement: {
        text: "Mr. Cranmer and I were at the tally sheets the whole break. I never went below.",
        isLie: false,
      },
    },
    {
      id: "chenier",
      name: "Regina Chenier",
      role: "The New York buyer",
      description: "A Seventh Avenue furrier’s widow. Ballantyne ran up the bidding on her husband in 1938 and broke him.",
      statement: {
        text: "I stayed in my seat at the break and marked my catalogue. Mr. Ackroyd’s seat beside me was empty the whole time.",
        isLie: false,
      },
    },
    {
      id: "bricker",
      name: "Jubal Bricker",
      role: "The porter",
      description: "Hauls the bales and minds the cold room. Ballantyne knocked him down the cold-room stair in November for dropping a bundle of sable.",
      statement: {
        text: "I stood at the cold-room door all the break. Mr. Ballantyne went down my stair at five past eleven with a wet rag in his hand, and nobody went down after him.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "bribe", text: "To hide a bribe" },
    { id: "dyed", text: "To pass off dyed pelts" },
    { id: "firm", text: "To take over the firm" },
    { id: "cast-off", text: "Revenge for being cast off" },
    { id: "husband", text: "Revenge for her husband’s ruin" },
    { id: "beating", text: "Revenge for a beating" },
  ],

  weapons: [
    { id: "gavel", name: "His ebony gavel", detail: "The rostrum" },
    { id: "skinning-knife", name: "A skinning knife", detail: "Trader’s kit" },
    { id: "stole", name: "A silver fox stole", detail: "Show table" },
    { id: "hanging-bar", name: "An iron hanging bar", detail: "Cold-room rails" },
    { id: "beater", name: "A rattan fur beater", detail: "Grading table" },
    { id: "rifle", name: "A trapper’s .22", detail: "Trader’s truck" },
  ],

  clues: [
    "The coroner: one blow behind the right ear with something hard and blunt, between five and a quarter past eleven. No blade, no bullet, no cord.",
    "The gavel turned up at noon, rolled inside a bundle of the black mink, blood dried on its head.",
    "The wet rag in Ballantyne’s fist is black with dye. The prize “black mink” is dyed muskrat, though its grade card calls it prime.",
    "Up the back stair from the cold room, in the grading-room hamper: the house grader’s white coat, its cuff stiff with blood and black dye.",
  ],

  photo: { caption: "Ballantyne’s fur warehouse on Tannery Row, at the river", scene: "harbor" },

  // Ballantyne wrote his code on the catalogue card for the mink. Chenier's statement and the telegram catch Ackroyd's lie.
  evidence: [
    { id: "catalogue", kind: "card", label: "January Sale · Lot 31", note: "Black mink, 40 skins. Consigned T. Ackroyd. Graded prime, A. Carrick." },
    { id: "telegram", kind: "telegram", label: "Western Union · Tannery Row · 11:06 A.M.", note: "MINK SELLS TODAY STOP CASH THE CHECK BEFORE NEW YORK LOOKS CLOSE STOP ACKROYD" },
    { id: "tally-book", kind: "ledger", label: "Ackroyd’s pocket tally book", note: "Dec. 29. To A. C., for the grade card, $500. Paid in the grading room." },
  ],

  cipher: {
    hiddenOn: "evidence:catalogue",
    plaintext: "LOT THIRTY ONE SMELLS OF DYE. I TRY IT WITH A WET RAG AT THE BREAK.",
    shift: 15,
    keepWords: ["DYE"],
    doodle: "moon",
  },

  solution: { suspectId: "carrick", motiveId: "bribe", weaponId: "gavel" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Tobin Ackroyd paid Anders Carrick five hundred dollars to grade dyed muskrat as prime black mink. Septimus " +
        "Ballantyne smelled the dye, and at the break he went below with a wet rag to try it. Carrick took the gavel " +
        "from the rostrum, went down the back stair from the grading room, struck him down among the pelts, and rolled " +
        "the gavel in the mink. Then he came down to clerk the sale and said the gavel was gone. Fifteen states sent " +
        "buyers to that sale, the number he kept his code by.",
      saved:
        "Tobin Ackroyd’s lie hid a wire to his bank, not a killing. He answers for the dyed mink in fraud court, and " +
        "Regina Chenier buys honest sable at the spring sale.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the grader, Anders Carrick, hiding the bribe he took for the grade card. He went down the back stair " +
        "with the gavel while the porter watched the front.",
      cost:
        "The police held Tobin Ackroyd for the murder and let the grader go. Carrick still signs the grade cards on " +
        "Tannery Row.",
    },
  },

  shareLine: "Not everything that shines is what the card says.",
};
