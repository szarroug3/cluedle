// Case 95: The Car Barn. Drafted by Claude; edit freely.

export default {
  id: "car-barn",
  title: "The Car Barn",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Streetcar Boss Found Dead in Barn Pit",
    dateline: "RIVERSIDE, Jan. 26, 1948",
    body:
      "Osgood Wexford, 56, superintendent of the Front Street car barn of Riverside Transit, was found dead early " +
      "this morning in the inspection pit beneath car No. 20, the owl car that runs the Crosstown line all night.\n" +
      "Snow began at midnight and lay two inches deep in the barn yard by the time the owl car came home at five " +
      "past two. Wexford, who had walked the pits every night since he took the barn in 1931, went down to look at " +
      "her brakes. The pit man found him there at three, face down beside his lantern.\n" +
      "The owl car ran its first trip this morning with a new motorman. Transit police have closed the yard.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "vachon",
      name: "Dolph Vachon",
      role: "The owl car motorman",
      description: "Ran car No. 20 through a red signal on Christmas Eve. Wexford put him up for dismissal at the February hearing.",
      statement: {
        text: "I ran her into the barn at five past two, pulled my controller handle, and went straight home to bed.",
        isLie: true,
        truthOptions: [
          "He sat in the lunch wagon across Front Street until nearly three",
          "He went back into the barn for his controller handle",
          "He rode the Crosstown home with the conductor",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "tuttle",
      name: "Wilma Tuttle",
      role: "The owl car conductor",
      description: "Hired in the war, when the men were overseas. Wexford’s notice lets every woman conductor go on February 1.",
      statement: {
        text: "I turned in my fare box at the money-room window at ten past two. Mr. Zelinka counted it while I waited, and I was out on Front Street by a quarter past.",
        isLie: false,
      },
    },
    {
      id: "zelinka",
      name: "Ferdinand Zelinka",
      role: "The fare receiver",
      description: "Counts every fare box that comes into the barn, alone, behind a steel door. Bought a new Hudson in the fall.",
      statement: {
        text: "I counted the owl car’s box at the window at ten past two. After that I was alone with the night’s money until the day man came at six.",
        isLie: false,
      },
    },
    {
      id: "urquhart",
      name: "Seamus Urquhart",
      role: "The union steward",
      description: "Led the 1946 strike that Wexford broke with men from out of town. Three of his friends never got their runs back.",
      statement: {
        text: "I played pinochle in the trainmen’s room with the pit man from midnight on. Neither of us left the table till he went down to the pits at three.",
        isLie: false,
      },
    },
    {
      id: "zorn",
      name: "Benedikt Zorn",
      role: "The pit man",
      description: "Drew up a new brake shoe on the back of a time card. The patent came through in the fall, in Wexford’s name.",
      statement: {
        text: "Urquhart and I played cards from midnight to three, and he took every hand. At three I went down to the pits and found the old man.",
        isLie: false,
      },
    },
    {
      id: "ione",
      name: "Ione Wexford",
      role: "The superintendent’s wife",
      description: "Married to him thirty years. He would not hear of a divorce, and he kept the bankbook in his vest.",
      statement: {
        text: "I brought Osgood his supper pail at one, as I do every night, and I was home by half past. It hadn’t started to drift yet.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "dismissal", text: "To stop his dismissal" },
    { id: "job", text: "To keep her job" },
    { id: "shortage", text: "To hide a fare shortage" },
    { id: "strike", text: "Revenge for the broken strike" },
    { id: "patent", text: "Credit for his invention" },
    { id: "free", text: "To be free of him" },
  ],

  weapons: [
    { id: "switch-iron", name: "A switch iron", detail: "Yard switch, outdoors" },
    { id: "controller", name: "A controller handle", detail: "Car No. 20" },
    { id: "wrench", name: "A lug wrench", detail: "Pit bench" },
    { id: "shovel", name: "A coal shovel", detail: "Barn stove" },
    { id: "rope", name: "A trolley rope", detail: "Rear platform of car No. 20" },
    { id: "lantern", name: "A pit lantern", detail: "Beside the body" },
  ],

  clues: [
    "The coroner: one blow to the crown, struck from above while he stood in the pit, with something narrow and iron. Flakes of rust in the wound. He died between ten past two and half past.",
    "The switch iron was back in its bracket by the yard switch, wiped down, but a gray hair was frozen to its hooked end.",
    "In the new snow, the only tracks to the switch bracket that night ran out from the money-room yard door and back to it.",
    "Riverside Transit’s auditors: the Front Street fare count has come up short every week since August. One man does the count.",
  ],

  photo: { caption: "Car No. 20 in the Front Street barn", scene: "train" },

  // Wexford penciled his code on the night count sheet. The lunch-wagon check catches the motorman's lie.
  evidence: [
    { id: "count-sheet", kind: "report", label: "Money Room · Night Count Sheet", note: "Car 20, Crosstown owl. Box received 2:10 a.m. Count: ______. Initialed F.Z." },
    { id: "lunch-check", kind: "receipt", label: "The Night Hawk Lunch Wagon, Front St.", note: "2:15 a.m. Coffee and crullers, twice. Coffee again, 2:50. Charged to the motorman, Car 20." },
    { id: "notice", kind: "letter", label: "Riverside Transit · Notice to Platform Staff", note: "All women conductors are released from service February 1, 1948, with thanks. O. Wexford, Supt." },
  ],

  cipher: {
    hiddenOn: "evidence:count-sheet",
    plaintext: "THE OWL CAR FARES COME UP SHORT AGAIN. TONIGHT I COUNT THE BOX MYSELF.",
    shift: 20,
    keepWords: ["FARES"],
    doodle: "train",
  },

  solution: { suspectId: "zelinka", motiveId: "shortage", weaponId: "switch-iron" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Ferdinand Zelinka had been skimming the fare count since August, and Osgood Wexford meant to count the owl " +
        "car’s box himself. When the old man went down into the pit under car No. 20, Zelinka slipped out the money " +
        "room’s yard door, took the switch iron from its bracket, and struck him from above. He wiped the iron and hung " +
        "it back, never thinking the new snow would keep his tracks.",
      saved:
        "Dolph Vachon admits he spent the night in the lunch wagon, not his bed, and the Night Hawk’s counterman swears " +
        "to it. The Hudson goes back to the dealer, and the Crosstown owl runs on time.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Ferdinand Zelinka, the fare receiver, hiding the money he had skimmed since August. He stepped out his " +
        "own yard door with the switch iron while Wexford stood in the pit, and the snow kept his tracks till the thaw.",
      cost:
        "The motorman’s lie about the lunch wagon put him in a cell for a week. By the time the snow melted, so had the " +
        "tracks, and Zelinka still counts the fares.",
    },
  },

  shareLine: "Fresh snow keeps every promise.",
};
