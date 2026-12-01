// Case 99: Take Four. Drafted by Claude; edit freely.

export default {
  id: "take-four",
  title: "Take Four",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Record Man Slain at Secret Midnight Session",
    dateline: "RIVERSIDE, Jan. 30, 1948",
    body:
      "Lazar Tamarkin, 47, owner of Tamarkin Records, was found dead early this morning in the old projection booth of " +
      "the shuttered Rivoli picture house on Dock Street, which he has used as a recording studio since the war.\n" +
      "Since New Year’s Day the musicians’ union has forbidden its members to make records at all. Tamarkin paid $25 " +
      "a man, cash, for a session after midnight with the blinds down, and he ran the controls himself.\n" +
      "Police found the cutting lathe still turning beside the booth and a fresh master disc on it. Six players " +
      "and hangers-on are being held as witnesses. The union says none of its members were there.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "truscott",
      name: "Booker Truscott",
      role: "The trumpet player",
      description: "Leads the date and wrote half of Tamarkin’s catalog. Has not seen a royalty check since 1945.",
      statement: {
        text: "I blew every bar of every take. Tamarkin owed me two years of royalties, and I told him so between takes.",
        isLie: false,
      },
    },
    {
      id: "vance",
      name: "Lila Vance",
      role: "The singer",
      description: "Two big labels want her. Tamarkin has her on a contract at forty dollars a side and means to keep her there.",
      statement: {
        text: "I begged Lazar for a night off. He said he’d let me go home when he had a take he liked.",
        isLie: false,
      },
    },
    {
      id: "wetherby",
      name: "Orson Wetherby",
      role: "The recording engineer",
      description: "Cuts the masters on the lathe next to the booth. In January Tamarkin found records under his own label in a Newark shop, pressed from masters he never sold.",
      statement: {
        text: "I cut take four on the lathe in the cutting room. When the booth went dark I left the lathe turning and ran round.",
        isLie: false,
      },
    },
    {
      id: "yount",
      name: "Silky Yount",
      role: "The pianist",
      description: "Wrote “Rivoli Blues,” Tamarkin’s one hit. The label reads “Words and music by L. Tamarkin.”",
      statement: {
        text: "I never got up off the piano bench all night. Take four was the best we cut.",
        isLie: false,
      },
    },
    {
      id: "zink",
      name: "Manfred Zink",
      role: "The partner",
      description: "Owns half of Tamarkin Records and wants to sell the catalog to a New York label. Tamarkin would not hear of it.",
      statement: {
        text: "I sat in the back row of the old picture house through every take and never left my seat.",
        isLie: true,
        truthOptions: [
          "He was in the lobby on a long-distance call to New York",
          "He was in the cutting room with the engineer",
          "He was asleep in Tamarkin’s Buick outside",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "ulmer",
      name: "Chick Ulmer",
      role: "The drummer",
      description: "Lost three hundred dollars to Tamarkin at cards in December. Tamarkin holds his IOU.",
      statement: {
        text: "The booth went dark in the middle of take four. I kept time till the engineer hollered.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "royalties", text: "For his unpaid royalties" },
    { id: "contract", text: "To break her contract" },
    { id: "bootleg", text: "To hide his bootleg pressings" },
    { id: "song", text: "Credit for his song" },
    { id: "catalog", text: "To sell the catalog" },
    { id: "iou", text: "To tear up his IOU" },
  ],

  weapons: [
    { id: "talkback", name: "The talkback microphone", detail: "Projection booth" },
    { id: "rye", name: "A bottle of rye", detail: "Piano lid" },
    { id: "string", name: "A bass string", detail: "Bass case" },
    { id: "trumpet", name: "A trumpet", detail: "Bandstand" },
    { id: "cymbal", name: "A cymbal", detail: "Drum kit" },
    { id: "tire-iron", name: "A tire iron", detail: "Tamarkin’s Buick" },
  ],

  clues: [
    "The coroner: one blow to the temple with something heavy and smooth, about twenty to three. He fell where he stood, at the booth’s controls.",
    "Under the music on the take-four master, through the open talkback: a body falling, then a crash as the talkback itself goes dead. Its heavy chrome microphone lay on the booth floor, dented and bloody.",
    "On take four the trumpet, piano and drums play straight through to the knock. The vocal chorus never comes; the band vamps where it ought to be.",
    "Tamarkin’s lawyer: on Thursday evening Tamarkin made his singer sign seven more years at the same money. The contract was in his breast pocket. It is gone.",
  ],

  photo: { caption: "The Rivoli on Dock Street, blinds down", scene: "theater" },

  // Tamarkin's code is penciled on the back of the photo. The telephone slip catches the partner's lie.
  evidence: [
    { id: "phone", kind: "slip", label: "Long Distance · Rivoli Lobby Pay Station", note: "To New York, person to person. 2:30 to 2:50 a.m. Party calling: Mr. M. Zink." },
    { id: "master", kind: "tag", label: "Tamarkin Records · Master, Take 4", note: "“Blue for the Rivoli.” Cut 2:38 a.m. Lathe found still turning. O.W." },
    { id: "royalty", kind: "ledger", label: "Tamarkin Records · Royalties Due", note: "B. Truscott, 1946 and 1947: $1,140. Paid: nothing." },
  ],

  cipher: {
    hiddenOn: "photo",
    plaintext: "THE CONTRACT IS SIGNED. SEVEN MORE YEARS AT THE SAME MONEY, AND THE BIG LABELS CAN WHISTLE.",
    shift: 25,
    keepWords: ["CONTRACT"],
    doodle: "clock",
  },

  solution: { suspectId: "vance", motiveId: "contract", weaponId: "talkback" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Lazar Tamarkin made Lila Vance sign seven more years at forty dollars a side, with two big labels waiting for " +
        "her. On take four she left her microphone while the band played the opening chorus, climbed to the " +
        "projection booth, and struck him with the heavy talkback microphone at his own controls. She took the " +
        "contract from his pocket and turned out the light, never knowing the open talkback put it all on the record.",
      saved:
        "Manfred Zink admits he was in the lobby selling the catalog to New York behind his partner’s back. The take-four " +
        "master goes to the district attorney, not the pressing plant.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Lila Vance, the singer, breaking her contract. She slipped away from her microphone during take four, " +
        "climbed to the booth and struck Tamarkin with the talkback microphone, and the record caught every bar she missed.",
      cost:
        "Nobody played the master. Zink’s lie made him the suspect, the catalog went to New York, and Lila Vance " +
        "signed with a big label in the spring.",
    },
  },

  shareLine: "The needle never lies.",
};
