// Case 74: The Blue Lantern. Drafted by Claude; edit freely.

export default {
  id: "blue-lantern",
  title: "The Blue Lantern",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Sign Man Found Dead at His Neon Bench",
    dateline: "RIVERSIDE, Jan. 5, 1948",
    body:
      "Dominic Abruzzo, 47, whose shop bends the glass for nine signs in ten on Grand Avenue, was found dead at his " +
      "bending bench this morning by his apprentice.\n" +
      "Abruzzo had worked late Sunday on the great blue-and-red sign for the Blue Lantern supper club, which reopens " +
      "Friday under new lights. The sign lay half finished on the bench, its glass lantern cracked across.\n" +
      "Police found the front door locked and the alley door off the latch. Abruzzo Neon is dark tonight for the first " +
      "time since 1931.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "bannon",
      name: "Lester Bannon",
      role: "The partner",
      description: "Abruzzo’s partner since 1931. Sells the signs and keeps the books, while Abruzzo bends the glass and takes the credit.",
      statement: {
        text: "I left Dom at the shop at nine Sunday night, with the Blue Lantern on the bench and a glass of grappa in his hand. We shook hands.",
        isLie: false,
      },
    },
    {
      id: "rosaria",
      name: "Rosaria Abruzzo",
      role: "The wife",
      description: "Married at nineteen to a jealous man who counts her steps. Talks of leaving him, but never quite does.",
      statement: {
        text: "I was at my sister’s on Mott Lane from eight Sunday until my son fetched me home at midnight.",
        isLie: false,
      },
    },
    {
      id: "bertolli",
      name: "Dino Bertolli",
      role: "The apprentice",
      description: "Bends better glass than his master, who signs the apprentice’s designs as his own. Found the body Monday morning.",
      statement: {
        text: "I went home at six Sunday and was in bed by ten. I knew nothing till I opened up this morning.",
        isLie: true,
        truthOptions: [
          "He sat in the Owl Diner across the street until nearly midnight",
          "He was in the shop with Mr. Abruzzo",
          "He was at the Blue Lantern with Mr. Cavanaugh",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "cavanaugh",
      name: "Mitch Cavanaugh",
      role: "The club owner",
      description: "Owns the Blue Lantern. Owes the shop $1,200 for the sign and has said aloud he won’t pay a dime.",
      statement: {
        text: "I rehearsed the new floor show at the Blue Lantern from nine till two. Forty people will tell you so.",
        isLie: false,
      },
    },
    {
      id: "brill",
      name: "Agatha Brill",
      role: "The landlady",
      description: "Owns the building and lives upstairs. Wants the gas burners and the high-voltage gear out of it before they burn her in her bed.",
      statement: {
        text: "At ten to eleven I heard glass smash downstairs and a man say, “Dom, be sensible.” I keep my door bolted at night, so I stayed put.",
        isLie: false,
      },
    },
    {
      id: "coburn",
      name: "Fritz Coburn",
      role: "The glass man",
      description: "Sold the shop its tubing for ten years. Abruzzo switched suppliers in the fall and told the trade Coburn’s glass was cracked.",
      statement: {
        text: "I played pinochle at the Elks from eight Sunday till one, and lost eleven dollars doing it.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "business", text: "To keep the business" },
    { id: "free", text: "To be free of a jealous husband" },
    { id: "designs", text: "To sign his own designs" },
    { id: "bill", text: "To dodge a sign bill" },
    { id: "building", text: "To clear her building" },
    { id: "trade", text: "Revenge for a ruined trade" },
  ],

  weapons: [
    { id: "flask", name: "A steel neon flask", detail: "Filling bench" },
    { id: "hammer", name: "A ball-peen hammer", detail: "Tool board" },
    { id: "tongs", name: "A pair of tube tongs", detail: "Bending bench" },
    { id: "glass", name: "A broken glass tube", detail: "Scrap bin" },
    { id: "mercury", name: "A tin of mercury", detail: "Blue-tube shelf" },
    { id: "cable", name: "A bombarder cable", detail: "High-voltage transformer" },
  ],

  clues: [
    "The coroner: one blow above the left ear with something heavy and rounded. He died at once, between half past ten and eleven Sunday night.",
    "Behind the glass rack, the steel flask of neon from the filling bench, dented on its shoulder and wiped clean.",
    "In the shop stove, a scorched corner of typed paper: “…the partnership is dissolved, the shop, its name and its accounts to D. Abruzzo, to be signed Monday, January 5…”",
    "To the trade and the street he was Mr. Abruzzo. Only his partner and his wife ever called him Dom.",
  ],

  photo: { caption: "Grand Avenue by night, lit by Abruzzo Neon", scene: "nightclub" },

  // Abruzzo wrote his code on the Blue Lantern sketch. The diner check catches the apprentice's lie.
  evidence: [
    { id: "sketch", kind: "card", label: "Blue Lantern sign, working sketch", note: "Lantern in red neon, lettering in blue. Designed by D. Bertolli; “D. Abruzzo” inked over it." },
    { id: "diner", kind: "receipt", label: "The Owl Diner · Booth by the window", note: "Sunday, 10:05 p.m. to 11:50 p.m. Coffee, pie, coffee, coffee. On the Abruzzo Neon account, D. Bertolli." },
    { id: "lawyer", kind: "letter", label: "From the shop’s attorney", note: "Dear Mr. Abruzzo: The dissolution papers are ready for signing Monday at ten. Until both partners sign, the old agreement stands, and it leaves the whole shop to the survivor." },
  ],

  cipher: {
    hiddenOn: "evidence:sketch",
    plaintext: "I SIGN MONDAY AT TEN AND THE SHOP IS MINE. LET HIM SULK ALL HE LIKES.",
    shift: 9,
    keepWords: ["MONDAY"],
    doodle: "star",
  },

  solution: { suspectId: "bannon", motiveId: "business", weaponId: "flask" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Dominic Abruzzo was to sign the partnership away from Lester Bannon on Monday at ten, and until he did, the old " +
        "agreement left the whole shop to whichever partner outlived the other. Bannon shook hands with him at nine, came " +
        "back up the alley at a quarter to eleven, and asked him one last time to be sensible. Then he struck him down with " +
        "the neon flask and burned the papers in the stove. Nine signs in ten on Grand Avenue, the number he kept his code by.",
      saved:
        "Dino Bertolli lied because he’d been waiting in the diner to use the bench for his own side work. He finishes the " +
        "Blue Lantern sign under his own name, and it lights on Friday.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the partner, Lester Bannon, keeping the business. He came back up the alley after they shook hands, struck " +
        "Abruzzo down at his bench and burned the dissolution papers in the stove.",
      cost:
        "The police took the apprentice, who had lied about his night. Bannon kept the shop, and the Blue Lantern opened " +
        "under his name.",
    },
  },

  shareLine: "Mind who calls you by your first name.",
};
