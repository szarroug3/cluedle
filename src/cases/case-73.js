// Case 73: The Homing Loft. Drafted by Claude; edit freely.

export default {
  id: "homing-loft",
  title: "The Homing Loft",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Pigeon Champion Found Dead in Rooftop Loft",
    dateline: "RIVERSIDE, Jan. 4, 1948",
    body:
      "Walenty Banaszak, 58, whose birds have won the Riverside Homing Club’s long race three summers running, was " +
      "found dead at dusk Saturday in his rooftop pigeon loft on Kosciuszko Street.\n" +
      "Banaszak was to bring his champion, a blue checker cock, to the club’s winter auction at five; a Chicago " +
      "fancier had come all that way to bid on it. When he did not come, his son ran home, climbed to the roof, and " +
      "found his father on the loft floor with the birds beating at the wire.\n" +
      "The club called off the auction at once. The blue checker is under lock at the precinct house.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "cieslak",
      name: "Wiktor Cieslak",
      role: "The club secretary",
      description: "Secretary of the Homing Club for ten years. Sets and seals every member’s racing clock with the club’s lead seal, so no one can tamper with the times.",
      statement: {
        text: "Saturday afternoon I went round the lofts collecting the racing clocks for the annual sealing, as I do every January.",
        isLie: false,
      },
    },
    {
      id: "adamczyk",
      name: "Bronislaw Adamczyk",
      role: "The rival fancier",
      description: "Took the club’s short races all last season, and Banaszak said aloud that no honest bird flies that fast.",
      statement: {
        text: "I answered the roll at the club rooms at ten past five, and the whole club saw me there until the boy came running.",
        isLie: false,
      },
    },
    {
      id: "zofia",
      name: "Zofia Banaszak",
      role: "The wife",
      description: "He spent the mortgage money on birds. The bank sells the house on the fifteenth unless someone pays.",
      statement: {
        text: "I was in my kitchen all afternoon, and I never heard a thing on the roof.",
        isLie: true,
        truthOptions: [
          "She was at a pawnshop on Railroad Avenue, a mile off, pawning her wedding ring",
          "She was up on the roof with her husband",
          "She was at the club auction",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "tadek",
      name: "Tadek Banaszak",
      role: "The son",
      description: "Trains the young birds with his father and wants the loft for himself. His father says he’ll have it when he’s dead.",
      statement: {
        text: "I answered the roll at ten past five, right beside Mr. Adamczyk. When Father didn’t come, I ran home and found him.",
        isLie: false,
      },
    },
    {
      id: "aldrich",
      name: "Thurston Aldrich",
      role: "The Chicago buyer",
      description: "Came by train with a thousand dollars in cash for the blue checker. Banaszak sent word he would sell it to the club first.",
      statement: {
        text: "I sat in the club rooms from five, waiting for Banaszak and his bird. He never came.",
        isLie: false,
      },
    },
    {
      id: "bielski",
      name: "Henia Bielski",
      role: "The neighbor",
      description: "Owns the house next door and hates the birds on the shared roof. She has twice called the health inspector on them.",
      statement: {
        text: "At ten past five I saw Zofia Banaszak come out of the pawnshop on Railroad Avenue, crying. I was buying my bread across the way.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "clock", text: "To hide a fixed clock" },
    { id: "trophies", text: "To keep his trophies" },
    { id: "house", text: "To save the house" },
    { id: "loft", text: "To have the loft himself" },
    { id: "bird", text: "To get the champion bird" },
    { id: "roof", text: "To get the birds off her roof" },
  ],

  weapons: [
    { id: "racing-clock", name: "A racing clock", detail: "Loft shelf" },
    { id: "brick", name: "A chimney brick", detail: "The roof" },
    { id: "scraper", name: "A loft scraper", detail: "Loft door" },
    { id: "trap-wire", name: "A length of trap wire", detail: "Landing board" },
    { id: "pocketknife", name: "A pocketknife", detail: "Feed bin" },
    { id: "coal-hod", name: "A coal hod", detail: "Back stairs" },
  ],

  clues: [
    "The coroner: one blow to the temple with something heavy and square-cornered. He died at dusk, between five and half past.",
    "Banaszak’s own racing clock lies under the perches with blood on its brass corner. Its paper tape is stamped 5:12, though no bird was clocked; the blow jarred the striker.",
    "A clock Banaszak tested against the church bells on Friday, Mr. Adamczyk’s, runs four minutes slow under an unbroken club seal.",
    "Just inside the loft door sits a basket of sealed racing clocks, collected that afternoon from other lofts.",
  ],

  photo: { caption: "Pigeon lofts on the rooftops of Kosciuszko Street", scene: "office" },

  // Banaszak wrote his code on the champion's pedigree card. Bielski's statement and the pawn ticket catch the wife's lie.
  evidence: [
    { id: "pedigree", kind: "card", label: "Pedigree card · Blue checker cock", note: "Bred 1944. Winner, long race, three years. Not for sale to Chicago or anyone." },
    { id: "pawn", kind: "ticket", label: "Pawn ticket · Railroad Avenue", note: "Jan. 3, 5:08 p.m. One gold wedding band, $12. Z. Banaszak." },
    { id: "mortgage", kind: "letter", label: "Polish National Savings & Loan", note: "Dear Mr. Banaszak: Your mortgage is three payments behind. The house will be sold on January 15 unless the arrears are paid." },
  ],

  cipher: {
    hiddenOn: "evidence:pedigree",
    plaintext: "THE SLOW CLOCK WAS SLOW UNDER THE SEAL. I TELL THE CLUB AT THE AUCTION TONIGHT.",
    shift: 3,
    keepWords: ["SEAL"],
    doodle: "clock",
  },

  solution: { suspectId: "cieslak", motiveId: "clock", weaponId: "racing-clock" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Wiktor Cieslak had been sealing Bronislaw Adamczyk’s clock four minutes slow, and Walenty Banaszak found it out " +
        "and meant to tell the whole club at the auction. Cieslak came by the loft on his rounds for the clocks, set his " +
        "basket inside the door, and struck Banaszak down with his own racing clock at 5:12, and the clock stamped the " +
        "time. Three summers his birds won, the number he kept his code by.",
      saved:
        "Zofia Banaszak lied because she was ashamed of the pawnshop. The club buys the blue checker for the house’s " +
        "arrears, and she keeps her home.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the club secretary, Wiktor Cieslak, hiding the clock he had fixed. He came for Banaszak’s clock on his " +
        "rounds and killed him with it.",
      cost:
        "The police took the wife, who had lied about her afternoon. Cieslak went on sealing the clocks, and Adamczyk " +
        "went on winning.",
    },
  },

  shareLine: "Every clock tells somebody’s time.",
};
