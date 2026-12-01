// Case 84: Prospect Hill. Drafted by Claude; edit freely.

export default {
  id: "prospect-hill",
  title: "Prospect Hill",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Incline Railway Owner Found Dead in Cable Shop",
    dateline: "RIVERSIDE, Jan. 15, 1948",
    body:
      "Mordecai Jellicoe, 57, owner of the Prospect Hill Incline, was found dead in the incline’s cable shop at the " +
      "foot of the hill early this morning by his own splicer, come to open up.\n" +
      "Since 1887 two cars on one steel cable have carried the hill’s people up and down, one rising as the other " +
      "falls, every ten minutes from six in the morning until the last car at eleven. Jellicoe rode that last car " +
      "down last night to lock the cable shop, as he did every night.\n" +
      "The city has offered to buy the incline and tear it out for a bus line. The first car ran an hour late today, " +
      "and police are questioning the incline crew.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "inglis",
      name: "Mercy Inglis",
      role: "The ticket seller",
      description: "Sells fares in the booth at the bottom station. Says she is Jellicoe’s daughter by a first wife he walked out on, and he has never owned to either of them.",
      statement: {
        text: "I closed the booth at a quarter past eleven, after Mr. Jellicoe went into the cable shop. The patrolman walked me to the trolley.",
        isLie: false,
      },
    },
    {
      id: "kemble",
      name: "Waldemar Kemble",
      role: "The engineer",
      description: "Runs the winding engine at the top of the hill and sleeps beside it. Was at the levers in 1946 when a car ran away and a man died. The inquest opens Monday.",
      statement: {
        text: "I shut the engine down at five past eleven and banked the boiler. Mr. Jellicoe rode the last car down to lock the cable shop, the same as every night.",
        isLie: false,
      },
    },
    {
      id: "hackett",
      name: "Buster Hackett",
      role: "The splicer",
      description: "Splices and greases the cable in the shop at the bottom station. His father was the man killed in 1946, and he blames Jellicoe’s worn cable.",
      statement: {
        text: "I hung the shop key in the ticket booth at half past ten and went home to bed. I found him at six, when I came to open up.",
        isLie: false,
      },
    },
    {
      id: "keller",
      name: "Esther Keller",
      role: "The partner’s widow",
      description: "Owns half the incline through her late husband. Jellicoe means to sell to the city, and she has sworn to stop him.",
      statement: {
        text: "I was home on Front Street all evening with my sister, writing to every man on the city council.",
        isLie: false,
      },
    },
    {
      id: "imbrie",
      name: "Ephraim Imbrie",
      role: "The land man",
      description: "Buys up hilltop lots for apartment houses. Jellicoe owns the land under the top station and told him he’d sooner give it to the city.",
      statement: {
        text: "I haven’t laid eyes on Jellicoe since Christmas. We deal through lawyers.",
        isLie: true,
        truthOptions: [
          "He dined with Mr. Jellicoe at the Hilltop Inn that evening",
          "He rode the last car down with Mr. Jellicoe",
          "He was waiting in the cable shop at eleven",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "huckins",
      name: "Dora Huckins",
      role: "The housekeeper",
      description: "Keeps Jellicoe’s house at the top of the hill. He talked her into putting her savings into the incline, and the city’s price won’t pay her back.",
      statement: {
        text: "I waited up at the top with his cocoa till midnight. When he didn’t come up the steps, I went to bed.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "mother", text: "Revenge for her mother" },
    { id: "inquest", text: "To silence a witness" },
    { id: "father", text: "Revenge for his father" },
    { id: "sale", text: "To stop the sale" },
    { id: "land", text: "To get the hilltop land" },
    { id: "savings", text: "Revenge for her lost savings" },
  ],

  weapons: [
    { id: "fid", name: "A splicing fid", detail: "Cable shop" },
    { id: "shovel", name: "A coal shovel", detail: "Boiler room" },
    { id: "spanner", name: "A brake spanner", detail: "Winding house" },
    { id: "strychnine", name: "Strychnine in his cocoa", detail: "Jellicoe’s kitchen" },
    { id: "revolver", name: "A .38 revolver", detail: "Ticket booth drawer" },
    { id: "fare-box", name: "The fare box", detail: "Bottom station" },
  ],

  clues: [
    "The coroner: one deep puncture at the base of the skull, from a long, tapered steel point. He died between eleven and midnight.",
    "The cable shop’s own splicing fid, wiped and hung back on its peg. Only the incline crew know where the fid hangs and where the shop key is kept.",
    "The beat patrolman saw the ticket seller onto the 11:20 trolley at Front Street and watched it pull away.",
    "Snow began at eleven. One line of boot tracks came down the 312 steps from the top station to the shop door and went back up. None came from the street until six.",
  ],

  photo: { caption: "The Prospect Hill Incline, the two cars passing halfway", scene: "train" },

  // Jellicoe's code is on his inquest notice. The Hilltop Inn check catches the land man's lie.
  evidence: [
    { id: "inquest", kind: "report", label: "Coroner’s Inquest · Runaway of Car No. 2, Aug. 1946", note: "Witness: M. Jellicoe, owner. Opens Monday, Jan. 19, 10 a.m." },
    { id: "dinner", kind: "receipt", label: "Hilltop Inn · Dinner for Two, Jan. 14", note: "Signed to the account of E. Imbrie. His guest, Mr. M. Jellicoe." },
    { id: "offer", kind: "letter", label: "City of Riverside · Dept. of Transit", note: "We offer $40,000 for the incline, its track and both stations. Reply by Feb. 1." },
  ],

  cipher: {
    hiddenOn: "evidence:inquest",
    plaintext: "I SMELLED RYE ON THE MAN AT THE LEVERS THAT DAY. ON MONDAY I SAY SO UNDER OATH.",
    shift: 10,
    keepWords: ["LEVERS"],
    doodle: "train",
  },

  solution: { suspectId: "kemble", motiveId: "inquest", weaponId: "fid" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "In August 1946 a car ran away on Prospect Hill and a man died, and Mordecai Jellicoe smelled rye on his " +
        "engineer at the levers. The inquest opens Monday. Waldemar Kemble shut the engine down at five past eleven, " +
        "walked down the 312 steps in the new snow, and found Jellicoe locking up the cable shop. He took the fid from " +
        "its peg, killed him, hung it back, and climbed home, leaving the only tracks on the hill.",
      saved:
        "Ephraim Imbrie lied about a dinner he wanted kept from Mrs. Keller. Buster Hackett gets the inquest he has " +
        "waited two years for, and the incline runs on until spring.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the engineer, Waldemar Kemble, silencing the one witness to 1946. He walked down the steps in the snow, " +
        "took the fid from the shop, and killed Jellicoe as he locked up.",
      cost:
        "Police took the splicer, whose fid it was and whose father died in 1946. The inquest cleared the man at the " +
        "levers.",
    },
  },

  shareLine: "Count the tracks in the snow.",
};
