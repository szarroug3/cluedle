// Case 85: Fresh Ink. Drafted by Claude; edit freely.

export default {
  id: "fresh-ink",
  title: "Fresh Ink",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Front Street Tattooist Found Dead at His Bench",
    dateline: "RIVERSIDE, Jan. 16, 1948",
    body:
      "Cyprian Laidlaw, 58, who has tattooed sailors on Front Street since 1919 as “Professor” Laidlaw, was found " +
      "dead in his parlor early Friday, slumped over his bench with an electric needle still in his hand.\n" +
      "The Professor kept his door open as long as there was a sailor on the sidewalk, and Thursday the Navy oiler " +
      "Kenwood tied up at nine with her whole crew on liberty. He worked through the line well past midnight.\n" +
      "The night patrolman found the parlor lights burning at two and the chair empty. Police have taken the " +
      "Professor’s cash book and are asking who sat in that chair last.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "molloy",
      name: "Davy Molloy",
      role: "The apprentice",
      description: "Five years at the Professor’s elbow, drawing flash and sweeping up. He was promised the shop, and on Wednesday the Professor wrote to a buyer in Norfolk.",
      statement: {
        text: "I swept up at eleven and went up to my cot over the shop. I could hear the needle buzzing under me till I dropped off.",
        isLie: false,
      },
    },
    {
      id: "nadeau",
      name: "Zelda Nadeau",
      role: "The tattooed lady",
      description: "Shows her pictures at the Dreamland Dime Museum. The Professor inked every inch of her, and takes half her pay under a contract that runs to 1955.",
      statement: {
        text: "I came by at ten to beg him once more to tear up my contract. He laughed in my face, and I went home to the museum.",
        isLie: false,
      },
    },
    {
      id: "orme",
      name: "Clancy Orme",
      role: "The sailor",
      description: "Boatswain’s mate off the Kenwood, in a pea coat and a hurry. Sweet on Zelda, and the Professor told him she wasn’t free to marry anybody till 1955.",
      statement: {
        text: "I had my anchor done at ten and was back aboard the Kenwood by eleven, sober as a judge.",
        isLie: true,
        truthOptions: [
          "He was brawling at the Blue Anchor Grill till the Shore Patrol took him",
          "He was back in the Professor’s chair after midnight",
          "He was at the Dreamland Dime Museum with Zelda",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "lacombe",
      name: "Frenchy Lacombe",
      role: "The rival",
      description: "Tattoos across the street. He cut his price to a dime a star; the Professor cut his to a nickel, and Lacombe is two months behind on his rent.",
      statement: {
        text: "My shop stayed open as long as his, and I watched his window all night. The last man in his chair wore a dark overcoat, not Navy blue.",
        isLie: false,
      },
    },
    {
      id: "mudge",
      name: "Lamont Mudge",
      role: "The bank cashier",
      description: "Cashier at the Mercantile Savings Bank and a deacon at Grace Church. Did three years in the state pen as a boy, and the number they inked inside his left wrist is still there under his cuff.",
      statement: {
        text: "Yes, I go to the Professor every Thursday. He was covering an old mistake for me, a little at a time.",
        isLie: false,
      },
    },
    {
      id: "noakes",
      name: "Hortense Noakes",
      role: "The landlady",
      description: "Owns the building and the cigar store next door. The Navy YMCA will pay her well for the lot, if only the Professor’s lease could be broken.",
      statement: {
        text: "I live over the cigar store and was in bed by ten. I heard nothing till the patrolman knocked at two.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "shop", text: "For the shop he was promised" },
    { id: "contract", text: "To break her contract" },
    { id: "zelda", text: "Jealousy over a woman" },
    { id: "price-war", text: "To end the price war" },
    { id: "blackmail", text: "To stop the blackmail" },
    { id: "lease", text: "To sell the building" },
  ],

  weapons: [
    { id: "transformer", name: "An iron transformer", detail: "Tattoo bench" },
    { id: "marlinspike", name: "A marlinspike", detail: "Sailor’s ditty bag" },
    { id: "sap", name: "A leather sap", detail: "Landlady’s rent drawer" },
    { id: "razor", name: "A straight razor", detail: "Shaving mug" },
    { id: "carbolic", name: "Carbolic acid", detail: "Needle tray" },
    { id: "sword", name: "A sword-swallower’s sword", detail: "Dime museum trunk" },
  ],

  clues: [
    "The coroner: one heavy blow to the back of the skull, struck from behind while he sat on his stool at the bench. He died about half past twelve.",
    "The iron transformer that runs his needles has blood on one corner. Someone wiped it and set it back in its place on the bench.",
    "The rag on his knee holds a customer’s blood and wet red ink. He was at work on somebody in the chair when he died.",
    "Under the bench lies the Professor’s last stencil: a rose and dagger, sized to cover the inside of a man’s wrist.",
  ],

  photo: { caption: "Front Street, where the sailors come ashore", scene: "harbor" },

  // The Professor penciled his code on a sheet of his flash. The Shore Patrol slip catches the liar.
  evidence: [
    { id: "shore-patrol", kind: "slip", label: "U.S. Navy Shore Patrol · Riverside", note: "BM2 C. Orme, USS Kenwood. Taken 12:20 a.m. from a fight at the Blue Anchor Grill. Held at the station till 7 a.m." },
    { id: "norfolk", kind: "letter", label: "Tidewater Tattoo Co., Norfolk", note: "Agreed, $1,500 for the shop, the flash and the chair. We bring our own man. Let the boy go." },
    { id: "flash", kind: "card", label: "A sheet of the Professor’s flash", note: "Roses, daggers, swallows, MOTHER in a banner. 25¢ to $3." },
  ],

  cipher: {
    hiddenOn: "evidence:flash",
    plaintext: "THE THURSDAY MAN PAYS TEN A WEEK TO KEEP HIS NUMBER COVERED. TELL HIM IT IS TWENTY NOW.",
    shift: 9,
    keepWords: ["THURSDAY"],
    doodle: "star",
  },

  solution: { suspectId: "mudge", motiveId: "blackmail", weaponId: "transformer" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Every Thursday since March, Lamont Mudge climbed the parlor steps to have his prison number covered a rose at " +
        "a time, and paid the Professor ten dollars a week besides to keep it quiet. Thursday the price went to twenty. " +
        "Past midnight, with the stencil ready and the needle loaded, the Professor turned to his bench, and Mudge rose " +
        "from the chair, brought the iron transformer down on his head, wiped it, set it back, and walked out past " +
        "Frenchy Lacombe’s window in his dark overcoat.",
      saved:
        "Clancy Orme’s lie hid nothing worse than a night in the Shore Patrol lockup. The Kenwood sails Monday, and Zelda " +
        "Nadeau’s contract died with the Professor.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Lamont Mudge, the bank cashier, ending the blackmail. He sat for his Thursday cover job after midnight " +
        "and brought the Professor’s own transformer down on his head when he turned his back.",
      cost:
        "Police leaned on the sailor who lied about his night. Mudge kept his cuffs buttoned and passed the plate at Grace " +
        "Church that Sunday.",
    },
  },

  shareLine: "Some marks never come off.",
};
