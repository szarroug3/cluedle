// Case 97: The Night Druggist. Drafted by Claude; edit freely.

export default {
  id: "night-druggist",
  title: "The Night Druggist",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Druggist Slain Behind His Prescription Counter",
    dateline: "RIVERSIDE, Jan. 28, 1948",
    body:
      "Hubert Tolbert, 64, who has kept the corner drugstore at Elm and Fourth since the year the No. 22 bus first " +
      "stopped at its door, was found dead behind his prescription counter at midnight, a few minutes before he " +
      "would have locked up.\n" +
      "Tolbert’s was the only drugstore on the East Side open till midnight, and half the neighborhood had a " +
      "prescription filled there after hours. His wife came down from their flat upstairs to lock the door and " +
      "found him on the floor among the powders.\n" +
      "Police have sealed the narcotics cabinet. The soda fountain will be closed today.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "yelverton",
      name: "Bud Yelverton",
      role: "The soda jerk",
      description: "Works the fountain after school and nights. Tolbert gave him his notice Saturday for pouring free sodas for his girl.",
      statement: {
        text: "I scrubbed down the fountain and was out the front door by twenty past eleven. Mr. Tolbert was still grinding something at the back.",
        isLie: false,
      },
    },
    {
      id: "vrabel",
      name: "Leocadia Vrabel",
      role: "The junior pharmacist",
      description: "Licensed since 1941 and runs the store whenever Tolbert is ill. He promised her a partnership, then promised the store to his nephew.",
      statement: {
        text: "I closed out the register at eleven and caught the bus home from the door. I didn’t go back behind the counter after ten.",
        isLie: false,
      },
    },
    {
      id: "wilhelm",
      name: "Wilhelm Tolbert",
      role: "The nephew",
      description: "Clerks at the cigar counter and is to have the store when his uncle retires. Owes a bookmaker more than the store takes in a month.",
      statement: {
        text: "I went home at nine and listened to the fights on the radio all evening. I never left my room.",
        isLie: true,
        truthOptions: [
          "He was ringside at the Arena, betting on the fights",
          "He was upstairs in the flat with his aunt",
          "He was behind the cigar counter until midnight",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "uhlman",
      name: "Dr. Elwin Uhlman",
      role: "The neighborhood doctor",
      description: "Has his office over the bank across the street. Half the prescriptions Tolbert fills after hours carry his name.",
      statement: {
        text: "I saw my last patient at eleven and walked home past the store. The lights were on and Tolbert was alone behind his counter.",
        isLie: false,
      },
    },
    {
      id: "rosella",
      name: "Rosella Tolbert",
      role: "The druggist’s wife",
      description: "Keeps the books in the flat upstairs. Tolbert has spent her inheritance on new fixtures and will not let her see the bank statements.",
      statement: {
        text: "I did the books upstairs until midnight. After the soda boy left I heard the bell over the door ring twice, then nothing till I came down.",
        isLie: false,
      },
    },
    {
      id: "wyandt",
      name: "Vic Wyandt",
      role: "The drug salesman",
      description: "Sells Tolbert his patent tonics. Tolbert tested the last case, found it half water, and wrote to the wholesaler.",
      statement: {
        text: "I left Tolbert’s at six with his order and took the ten o’clock train to Albany with my sample cases.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "fired", text: "Revenge for his firing" },
    { id: "partnership", text: "For the partnership he promised" },
    { id: "inherit", text: "To get the store and pay the bookie" },
    { id: "license", text: "To keep his license" },
    { id: "money", text: "For her lost inheritance" },
    { id: "tonic", text: "To hide the watered tonic" },
  ],

  weapons: [
    { id: "pestle", name: "A marble pestle", detail: "Prescription counter" },
    { id: "siphon", name: "A soda siphon", detail: "The fountain" },
    { id: "cane", name: "A walking cane", detail: "Cane rack by the door" },
    { id: "chloroform", name: "Chloroform", detail: "Poison cabinet" },
    { id: "hypodermic", name: "A hypodermic", detail: "Narcotics cabinet" },
    { id: "spatula", name: "A pill spatula", detail: "Compounding slab" },
  ],

  clues: [
    "The coroner: one heavy blow to the back of the head, between twenty past eleven and midnight. No poison, no needle, no blade.",
    "In the wound, grit of white marble.",
    "On the floor behind the counter, a prescription blank for a quarter grain of morphine, the doctor’s half torn away.",
    "The Federal Narcotics Bureau: Tolbert wrote them on Monday about a doctor who signs for the same patients’ morphine every week.",
  ],

  photo: { caption: "Tolbert’s Drugs, Elm and Fourth", scene: "office" },

  // Tolbert's code is penciled in his narcotics register. The fight ticket catches the nephew's lie.
  evidence: [
    { id: "register", kind: "ledger", label: "Tolbert’s Drugs · Narcotics Register", note: "Morphine sulphate, ¼ gr. Same six names, same doctor, every Tuesday since October. Pencil in the margin." },
    { id: "fights", kind: "stub", label: "Riverside Arena · Tuesday Night Fights", note: "Jan. 27, 1948. Ringside, Row B. Found in the nephew’s coat with a bookmaker’s slip." },
    { id: "will", kind: "letter", label: "H. Tolbert to his nephew", note: "When I retire the store is yours, not Miss Vrabel’s. Stay away from the Arena." },
  ],

  cipher: {
    hiddenOn: "evidence:register",
    plaintext: "SAME SIX NAMES, SAME MORPHINE, EVERY TUESDAY. THE BUREAU HAS MY LETTER AND I FILL NO MORE.",
    shift: 22,
    keepWords: ["MORPHINE"],
    doodle: "pen",
  },

  solution: { suspectId: "uhlman", motiveId: "license", weaponId: "pestle" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Dr. Elwin Uhlman had been signing for the same six patients’ morphine every week and selling it on, and Hubert " +
        "Tolbert had written to the Narcotics Bureau. Tuesday night the doctor came in after the soda boy left with " +
        "one more prescription. When Tolbert tore it up, Uhlman took the marble pestle from the counter and struck " +
        "him from behind, then snatched his own half of the blank and walked out under the bell.",
      saved:
        "Wilhelm Tolbert admits he spent the night ringside, not by the radio, and his aunt pays off his bookie. Miss " +
        "Vrabel runs the store, and the Bureau closes the doctor’s office.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Dr. Uhlman, keeping his license and his morphine trade. He came in after closing with one more " +
        "prescription, and when Tolbert refused it, he used the druggist’s own pestle.",
      cost:
        "The nephew’s lie and his bookie’s debts put him on trial. The doctor still writes on Tuesdays, and another " +
        "druggist fills them.",
    },
  },

  shareLine: "Some prescriptions should never be filled.",
};
