// Case 100: Madame Zora. Drafted by Claude; edit freely.

export default {
  id: "madame-zora",
  title: "Madame Zora",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Arcade Owner Slain Beneath Fortune Machine",
    dateline: "SEABRIGHT PIER, Jan. 31, 1948",
    body:
      "Jerrold Tallant, 63, owner of the Tallant Penny Arcade, was found dead at midnight on the floor of his arcade " +
      "at the end of Seabright Pier, beneath Madame Zora, the fortune-telling machine that made his name.\n" +
      "The arcade is the only thing on the pier that stays open in winter, and every machine in it still takes one " +
      "penny. Madame Zora, a wax lady in a glass case, nods over her crystal ball and drops a printed fortune card " +
      "down a brass slot.\n" +
      "The night watchman found her lamp still lit and her ball cracked. Her last card was waiting in the slot.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "yoder",
      name: "Alvah Yoder",
      role: "The mechanic",
      description: "Keeps every machine on the pier running. Built Madame Zora from a junked peep show in 1938; Tallant’s name is on the patent.",
      statement: {
        text: "Mr. Tallant was alive at ten, counting pennies with Birdie. I went back to the shop to work on the claw machine.",
        isLie: false,
      },
    },
    {
      id: "wallin",
      name: "Birdie Wallin",
      role: "The change girl",
      description: "Makes change and rolls the pennies. Tallant told her the arcade could do without her after February.",
      statement: {
        text: "I rolled the day’s pennies with Mr. Tallant at ten and caught the twenty-to-eleven bus into town.",
        isLie: false,
      },
    },
    {
      id: "zettel",
      name: "Ottmar Zettel",
      role: "The taffy man",
      description: "Runs the saltwater taffy shop by the pier gate. The pier lease comes up in March, and Tallant bid against him.",
      statement: {
        text: "I shut the taffy shop at nine and went to the Elks’ midwinter dance in town. I danced every dance until one.",
        isLie: false,
      },
    },
    {
      id: "dagmar",
      name: "Dagmar Tallant",
      role: "The wife",
      description: "Married Tallant for the pier and found it closed eight months a year. Taffy from the shop by the gate turns up in her handbag.",
      statement: {
        text: "I was at the hotel all evening with a headache. The desk clerk will tell you I never came down.",
        isLie: true,
        truthOptions: [
          "She was dancing at the Elks with the taffy man",
          "She was at the arcade with her husband",
          "She was having her palm read across the boardwalk",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "volkova",
      name: "Zinaida Volkova",
      role: "The palmist",
      description: "Reads palms across the boardwalk. Madame Zora’s wax face is a cast of her own, and she has never seen a cent for it.",
      statement: {
        text: "I read palms until eleven, a sailor and his girl, then locked my parlor and went upstairs to bed.",
        isLie: false,
      },
    },
    {
      id: "uttley",
      name: "Fitz Uttley",
      role: "The night watchman",
      description: "Watches the pier from a gatehouse by the land end. Tallant fired his son at Christmas for pocketing pennies.",
      statement: {
        text: "At my eleven o’clock round the arcade lights were on and Mr. Tallant was at his desk. At midnight I found him under Madame Zora.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "patent", text: "Credit for the fortune machine" },
    { id: "job", text: "To keep her job" },
    { id: "lease", text: "To win the pier lease" },
    { id: "free", text: "To be free to remarry" },
    { id: "face", text: "Payment for her stolen face" },
    { id: "son", text: "Revenge for his son" },
  ],

  weapons: [
    { id: "ball", name: "Madame Zora’s crystal ball", detail: "The fortune machine" },
    { id: "skee-ball", name: "A skee-ball", detail: "Skee-ball alley" },
    { id: "pennies", name: "A sock of pennies", detail: "Change booth" },
    { id: "gaff", name: "A gaff hook", detail: "Pier rail" },
    { id: "taffy-hook", name: "A taffy hook", detail: "Taffy shop" },
    { id: "candlestick", name: "A brass candlestick", detail: "Palmist’s parlor" },
  ],

  clues: [
    "The coroner: struck once behind the ear with something heavy, round and hard, between eleven and midnight.",
    "In the cut, a chip of painted glass: gold stars on midnight blue.",
    "Madame Zora’s case was opened with its own key, not forced, and the cracked ball set back in her hands. Tallant never carried that key; the only one hangs on the mechanic’s ring.",
    "A letter in Tallant’s desk from a Chicago coin-machine firm: ten thousand dollars for the patent on Madame Zora, if he will sign by the first of the month.",
  ],

  photo: { caption: "The Tallant Penny Arcade, Seabright Pier", scene: "harbor" },

  // Tallant's code is penciled on the back of Madame Zora's last card. The Elks ticket catches the wife's lie.
  evidence: [
    { id: "fortune", kind: "card", label: "Madame Zora Speaks", note: "“A hand you trust will turn your fortune.” Left in the brass slot. Pencil on the back." },
    { id: "elks", kind: "ticket", label: "Seabright Elks · Midwinter Dance", note: "Fri., Jan. 30, 1948. Table 9: Mr. O. Zettel and Mrs. D. Tallant. Stub torn at the door, 9:20 p.m." },
    { id: "lawyer", kind: "letter", label: "Venable & Tusk, Attorneys", note: "Our client Mme. Volkova demands payment for the use of her likeness, or the machine comes out of the arcade." },
  ],

  cipher: {
    hiddenOn: "evidence:fortune",
    plaintext: "CHICAGO PAYS TEN THOUSAND FOR ZORA. THE PATENT IS IN MY NAME AND THERE IT STAYS.",
    shift: 1,
    keepWords: ["PATENT"],
    doodle: "moon",
  },

  solution: { suspectId: "yoder", motiveId: "patent", weaponId: "ball" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Alvah Yoder built Madame Zora out of a junked peep show, and Jerrold Tallant was selling her patent to Chicago " +
        "for ten thousand dollars with his own name on it. After eleven Yoder came up from the shop, unlocked her case " +
        "with the only key, and took the crystal ball from her wax hands. He struck Tallant behind the ear, set the " +
        "cracked ball back where it belonged, and locked her up again.",
      saved:
        "Dagmar Tallant admits she spent the evening dancing with the taffy man, and the pier talks of nothing else. The " +
        "Chicago firm buys the patent from the estate, and Madame Zora gets a new ball.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Alvah Yoder, the mechanic who built her, taking back the credit Tallant stole. He opened Madame Zora’s " +
        "case with his own key, struck Tallant with her crystal ball, and put it back in her hands.",
      cost:
        "The police took the palmist, whose face is on the machine. Chicago bought the patent from the widow, and Yoder " +
        "oils Madame Zora every morning.",
    },
  },

  shareLine: "Never trust a lady who only nods.",
};
