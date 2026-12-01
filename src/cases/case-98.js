// Case 98: Long Distance. Drafted by Claude; edit freely.

export default {
  id: "long-distance",
  title: "Long Distance",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Night Chief Operator Dies at Telephone Exchange",
    dateline: "RIVERSIDE, Jan. 29, 1948",
    body:
      "Miss Theodora Wilde, 52, night chief operator of the Orchard telephone exchange, died early this morning in " +
      "the operators’ rest room, minutes after drinking her tea.\n" +
      "Miss Wilde ran the night shift at Orchard, all twenty-four positions of the big board, for most of her " +
      "working life. Her girls say she had ears like a cat and walked behind the board all night, listening.\n" +
      "Wednesday night’s storm brought down a cable on the roof, and the exchange was short-handed. Callers who got " +
      "no answer between two and three this morning will know why.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "upton",
      name: "Cordelia Upton",
      role: "The long-distance operator",
      description: "Works Position 7 on the toll board, where the out-of-town calls come in. Bought a fur collar in the fall and has been short of money ever since.",
      statement: {
        text: "I worked my toll position all night, except my relief at two, when I went down to the locker room for my sweater.",
        isLie: false,
      },
    },
    {
      id: "teale",
      name: "Coralie Teale",
      role: "The information operator",
      description: "Answers the information desk. Miss Wilde has written her up twice since Christmas; a third time and she is out.",
      statement: {
        text: "I never left the information desk from midnight on. Miss Wilde put her tea to steep at two and went out to walk the board, and at a quarter past she came back for it and fell down screaming.",
        isLie: false,
      },
    },
    {
      id: "wolfe",
      name: "Gertrude Wolfe",
      role: "The assistant chief",
      description: "Eighteen years at Orchard and passed over twice for the night chief’s chair. Miss Wilde was not due to retire till 1960.",
      statement: {
        text: "I sat at the chief’s desk out on the floor while Miss Wilde made her tea. I never left it until she fell.",
        isLie: false,
      },
    },
    {
      id: "vail",
      name: "Merton Vosper",
      role: "The wire chief",
      description: "Keeps the lines working and a tin of strychnine tonic tablets on his test desk for his nerves. Miss Wilde jilted him in 1939.",
      statement: {
        text: "I sat at my test desk in the frame room from midnight until the screaming started. Nobody touched my tin of tablets.",
        isLie: true,
        truthOptions: [
          "He was up on the roof mending the storm-broken cable",
          "He was in the rest room making the tea",
          "He was at the toll board, relieving the long-distance operator",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "zuber",
      name: "Benjy Zuber",
      role: "The messenger",
      description: "Runs telegrams and toll tickets for the exchange. Miss Wilde had his mother fired from the board in 1940.",
      statement: {
        text: "I ran a wire over to Western Union at ten to two and wasn’t back till half past. The tea was spilled all over the floor when I got in.",
        isLie: false,
      },
    },
    {
      id: "tisch",
      name: "Ewald Tisch",
      role: "The night watchman",
      description: "Miss Wilde reported him asleep in his chair twice this winter. A third report costs him his pension.",
      statement: {
        text: "I let the wire chief up through the roof hatch at five to two to mend the storm cable, and I kept it locked behind him till half past.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "blackmail", text: "To end the blackmail" },
    { id: "job", text: "To keep her job" },
    { id: "chair", text: "To be chief operator" },
    { id: "jilted", text: "Revenge for a broken engagement" },
    { id: "mother", text: "Revenge for his mother" },
    { id: "pension", text: "To save his pension" },
  ],

  weapons: [
    { id: "tablets", name: "Nerve tonic tablets", detail: "Wire chief’s test desk" },
    { id: "carbolic", name: "Carbolic acid", detail: "Janitor’s closet" },
    { id: "paregoric", name: "Paregoric", detail: "First-aid box" },
    { id: "headset", name: "A headset cord", detail: "The toll board" },
    { id: "spindle", name: "A ticket spindle", detail: "Chief’s desk" },
    { id: "axe", name: "A fire axe", detail: "Back stair" },
  ],

  clues: [
    "The coroner: poisoned in her tea, which she drank at a quarter past two. No mark on her, and no burn about the mouth.",
    "She died in convulsions, her back arched like a bow: strychnine. The wire chief’s tin of tonic tablets is a dozen short.",
    "In the rest-room wastebasket, a long-distance toll ticket from Position 7, stamped 1:58 a.m., folded small, white powder in the crease.",
    "The State House switchboard: an assemblyman places a call to Orchard every Wednesday at midnight and asks for the same toll operator by her first name.",
  ],

  photo: { caption: "The Orchard exchange switchboard, night shift", scene: "office" },

  // Miss Wilde's code is on a torn steno sheet from her locker. The trouble report and the watchman catch the wire chief's lie.
  evidence: [
    { id: "steno", kind: "slip", label: "Torn steno sheet · Miss Wilde’s locker", note: "Shorthand, dates and dollar amounts down the margin. The newest line is underlined twice." },
    { id: "trouble", kind: "report", label: "Orchard Exchange · Trouble Report", note: "Storm damage, roof terminal box. Repaired 1:55–2:30 a.m. M. Vosper, wire chief." },
    { id: "record", kind: "card", label: "Operator’s Record · C. Teale", note: "Late, Dec. 29. Talking on position, Jan. 20. Second warning. T. Wilde, Night Chief." },
  ],

  cipher: {
    hiddenOn: "evidence:steno",
    plaintext: "THE STATE HOUSE CALLED AGAIN AT MIDNIGHT. FRIDAY SHE PAYS OR HIS WIFE HEARS IT ALL.",
    shift: 24,
    keepWords: ["STATE HOUSE"],
    doodle: "bell",
  },

  solution: { suspectId: "upton", motiveId: "blackmail", weaponId: "tablets" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Theodora Wilde listened in on the toll board every Wednesday at midnight, when a married assemblyman called " +
        "Cordelia Upton long distance, and every other Friday Cordelia paid her to keep it to herself. With the wire " +
        "chief up on the roof, Cordelia took a dozen tablets from his tin, ground them in a toll ticket, and at her " +
        "two o’clock relief stirred them into the tea steeping in the rest room.",
      saved:
        "Merton Vosper admits he left his tin on an empty desk and lied to cover it. The assemblyman resigns, and the " +
        "Orchard girls stop paying for their privacy.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Cordelia Upton, the long-distance operator, ending the blackmail. She took the wire chief’s tablets " +
        "while he was on the roof and put them in Miss Wilde’s tea at her two o’clock relief.",
      cost:
        "The wire chief’s lie and his tin of tablets sent him to trial. The assemblyman still calls at midnight, and " +
        "nobody is listening.",
    },
  },

  shareLine: "Every line has someone on it.",
};
