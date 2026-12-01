// Case 76: The Close Shave. Drafted by Claude; edit freely.

export default {
  id: "close-shave",
  title: "The Close Shave",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Alderman Found Dead in Hotel Barber’s Chair",
    dateline: "RIVERSIDE, Jan. 7, 1948",
    body:
      "Alderman Maurice Duggan, 61, boss of the Fourth Ward for nineteen years, was found dead this morning in the " +
      "barber shop of the Hotel Aldine, under a stack of hot towels.\n" +
      "Every morning at half past seven Duggan has taken chair four, the end chair, for a shave, three hot towels, a " +
      "manicure and a shine. Every morning his barber leaves him to steam under the towels while he fetches the " +
      "Alderman’s papers from the lobby.\n" +
      "This morning the barber came back to find the towels still and the Alderman dead beneath them. A grand jury " +
      "sits Monday on last year’s Foundry Lane warehouse fire, and Duggan was to be its first witness.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "esposito",
      name: "Salvatore Esposito",
      role: "The head barber",
      description: "Has shaved the Alderman every morning for eleven years. Duggan’s cousin wants the shop’s lease when it comes up in March.",
      statement: {
        text: "I laid on the towels at twenty to eight and went for his papers, same as every day. When I came back at ten to, he was gone.",
        isLie: false,
      },
    },
    {
      id: "fodor",
      name: "Emeric Fodor",
      role: "The second barber",
      description: "Owes eight hundred dollars to a loan shark who answers to the Alderman, and pays the vig out of his tips.",
      statement: {
        text: "I had the hotel manager in chair two from half past seven. I never put down my shears till the shouting started.",
        isLie: false,
      },
    },
    {
      id: "fenimore",
      name: "Maeve Fenimore",
      role: "The manicurist",
      description: "Does the Alderman’s nails every morning once the towels come off. Her kid brother was the night watchman at Foundry Lane the night it burned.",
      statement: {
        text: "I was at my little table by chair four from half past seven, waiting for the towels to come off. That’s where they found me.",
        isLie: false,
      },
    },
    {
      id: "easley",
      name: "Byron “Pinky” Easley",
      role: "The shoeshine man",
      description: "Has shined shoes at the Aldine since 1920, in a brown canvas apron. The Alderman’s men put him out of his flat in December to make room for a parking garage.",
      statement: {
        text: "I was at my stand blacking the Alderman’s spare pair. In the wall mirror I saw a white sleeve leaning over chair four, and took it for Mr. Esposito come back.",
        isLie: false,
      },
    },
    {
      id: "galvin",
      name: "Nestor Galvin",
      role: "The bodyguard",
      description: "Drives the Alderman and stands at his door. A rival ward boss has been seen buying him drinks.",
      statement: {
        text: "I stood at the shop door from the minute he sat down. Nobody came in or went out past me.",
        isLie: true,
        truthOptions: [
          "He was at the lobby cigar stand, telephoning a bet",
          "He was in chair two, getting a trim",
          "He was out at the curb with the car",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "dacey",
      name: "Kendall Dacey",
      role: "The son-in-law",
      description: "Married the Alderman’s daughter and runs his insurance agency. Duggan’s will leaves the agency to the daughter, not to him.",
      statement: {
        text: "I sat in the waiting chairs behind a newspaper, with papers for my father-in-law to sign. I didn’t look up till Esposito shouted.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "lease", text: "To keep his shop" },
    { id: "loan", text: "To be rid of a loan shark" },
    { id: "brother", text: "Revenge for her brother" },
    { id: "flat", text: "Revenge for his lost home" },
    { id: "payoff", text: "For a rival boss’s money" },
    { id: "agency", text: "To get the agency" },
  ],

  weapons: [
    { id: "towel", name: "A hot towel", detail: "Steam cabinet" },
    { id: "razor", name: "A straight razor", detail: "Chair four" },
    { id: "shears", name: "Barber’s shears", detail: "Chair two" },
    { id: "strop", name: "A razor strop", detail: "Strop hook" },
    { id: "chloroform", name: "Chloroform", detail: "Hotel infirmary" },
    { id: "spittoon", name: "A brass spittoon", detail: "Shop floor" },
  ],

  clues: [
    "The coroner: no cut, no blow, no mark on his throat. He died under the towels between twenty to eight and ten to, without a sound.",
    "No chloroform or drug in him. A wet towel was folded small and pressed over his nose and mouth until he stopped. With his heart, it didn’t take long.",
    "The newsstand girl: the head barber was buying the Alderman’s papers and cigars from twenty to eight till ten to. The only other white coats in the shop belong to the second barber and the manicurist.",
    "The hotel manager: the second barber was cutting his hair in chair two the whole time, and he watched him do it in the mirror.",
  ],

  photo: { caption: "The Hotel Aldine barber shop, chair four at the end", scene: "hotel" },

  // Duggan's code is penciled on his standing appointment card. The cigar stand receipt catches the liar.
  evidence: [
    { id: "cigar-stand", kind: "receipt", label: "Hotel Aldine · Lobby Cigar Stand", note: "Two Havanas, one house telephone call. 7:41 a.m. Charged to Ald. Duggan’s account. Signed N. Galvin." },
    { id: "fire-report", kind: "report", label: "Fire Marshal · Foundry Lane Warehouse, Nov. 1946", note: "Cause undetermined. Owner of record, Duggan Realty. One dead: E. Garrigan, night watchman, 22. Next of kin, a sister, Mrs. M. Fenimore." },
    { id: "appointment", kind: "card", label: "Aldine Barber Shop · Standing Appointment", note: "Ald. M. Duggan. Daily, 7:30. Chair four. Shave, towels, nails, shine." },
  ],

  cipher: {
    hiddenOn: "evidence:appointment",
    plaintext: "THE GRAND JURY WANTS THE FOUNDRY LANE FIRE. I WILL TELL THEM THE BOY WAS ASLEEP ON DUTY.",
    shift: 4,
    keepWords: ["FOUNDRY"],
    doodle: "clock",
  },

  solution: { suspectId: "fenimore", motiveId: "brother", weaponId: "towel" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "On Monday Maurice Duggan meant to tell the grand jury that the Foundry Lane fire was the watchman’s fault, and " +
        "the watchman was Maeve Fenimore’s kid brother. When Esposito went for the papers, she took a hot towel from " +
        "the steam cabinet, folded it small and leaned over chair four: the white sleeve the shine man saw in the " +
        "mirror. The Alderman’s heart did the rest, and she was back at her table laying out her files when the " +
        "shouting started.",
      saved:
        "Nestor Galvin admits he was at the cigar stand phoning a bet, not at the door. The grand jury hears the fire " +
        "marshal instead, and the Foundry Lane fire goes on the record under the Alderman’s name.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the manicurist, Maeve Fenimore, for the brother who burned at Foundry Lane. While the head barber " +
        "fetched the papers, she pressed a hot towel over the Alderman’s face.",
      cost:
        "The coroner called it his heart. Nestor Galvin lost his job for leaving the door, and Maeve did the hotel " +
        "manager’s nails the next morning.",
    },
  },

  shareLine: "Some men should shave themselves.",
};
