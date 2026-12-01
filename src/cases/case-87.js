// Case 87: The Red Varnish. Drafted by Claude; edit freely.

export default {
  id: "red-varnish",
  title: "The Red Varnish",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Violin Dealer Strangled in His Own Shop",
    dateline: "RIVERSIDE, Jan. 18, 1948",
    body:
      "Gottfried Nussbaum, 71, who came to Riverside from Vienna at sixteen and has sold and mended fiddles on " +
      "Cathedral Street since 1901, was found dead behind his counter Saturday night.\n" +
      "Every fine instrument in the city has passed across that counter, and a Nussbaum certificate is good as gold " +
      "with any orchestra in the country. Two of his certificates were to be signed this week.\n" +
      "His daughter found him at half past nine, home from her recital. The till was full, and not a violin was " +
      "missing from the wall.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "lorenz",
      name: "Evander Lorenz",
      role: "The cellist",
      description: "Principal cello of the Riverside Symphony, a big bear of a man. Paid Nussbaum $12,000 in 1946 for a Montagnana; last week a New York expert called it a German copy.",
      statement: {
        text: "Nussbaum sold me a factory cello for twelve thousand dollars. I meant to have every cent of it back, through the courts.",
        isLie: false,
      },
    },
    {
      id: "rahel",
      name: "Rahel Nussbaum",
      role: "The daughter",
      description: "A cellist at the conservatory. Her father refused his blessing to her fiancé, a penniless composer, and his money with it.",
      statement: {
        text: "I played the Saint-Saëns at the conservatory at seven, and two hundred people heard me. I came home at half past nine and found him.",
        isLie: false,
      },
    },
    {
      id: "lacey",
      name: "Pim Lacey",
      role: "The apprentice",
      description: "A gifted copyist. His violins, smoked and fitted with old labels, have begun turning up in other dealers’ windows as Italian.",
      statement: {
        text: "I locked up with Mr. Nussbaum at six and went straight home to my mother’s for supper.",
        isLie: true,
        truthOptions: [
          "He was across the avenue selling a violin with a false label",
          "He was back in the shop at a quarter to seven",
          "He was at the conservatory recital",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "ostler",
      name: "Anatole Ostler",
      role: "The rival dealer",
      description: "Deals violins across the avenue and has wanted Nussbaum’s customers for thirty years.",
      statement: {
        text: "The Lacey boy brought me an “old Italian” fiddle at half past six. Old Italian, my eye. I kept him haggling till past seven.",
        isLie: false,
      },
    },
    {
      id: "morrow",
      name: "Lisette Morrow",
      role: "The widow",
      description: "Selling her late husband’s “Stradivarius” to pay his debts. For a month Nussbaum has refused to sign its certificate.",
      statement: {
        text: "I telephoned Mr. Nussbaum at five to beg him once more. He hung up on me, and I sat home with my sister all evening.",
        isLie: false,
      },
    },
    {
      id: "mazur",
      name: "Teofil Mazur",
      role: "The bow maker",
      description: "Makes bows in the workroom upstairs and pays Nussbaum half of all he earns. The partnership papers can’t be broken while Nussbaum lives.",
      statement: {
        text: "I was upstairs rehairing bows all evening. The shop bell rang at a quarter to seven and again a little after seven, and I thought nothing of it.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "fake-cello", text: "Revenge for a fake cello" },
    { id: "marry", text: "To marry her composer" },
    { id: "forgeries", text: "To hide his forgeries" },
    { id: "customers", text: "To take his customers" },
    { id: "strad", text: "To sell her husband’s violin" },
    { id: "partner", text: "To be free of his partner" },
  ],

  weapons: [
    { id: "string", name: "A cello string", detail: "A player’s cello" },
    { id: "picture-wire", name: "Picture wire", detail: "Certificates on the wall" },
    { id: "endpin", name: "A cello endpin", detail: "Repair bench" },
    { id: "gouge", name: "A carving gouge", detail: "Tool rack" },
    { id: "realgar", name: "Realgar powder", detail: "Varnish shelf" },
    { id: "glue-pot", name: "An iron glue pot", detail: "Glue stove" },
  ],

  clues: [
    "The coroner: strangled from behind with something thin and hard that bit into his neck. He died close to seven o’clock.",
    "The mark on his throat is ridged in a fine spiral: a wound string, not smooth wire. The shop’s cello-string drawer has been empty since Christmas.",
    "The string is worn flat where a player’s fingers stop it and caked with rosin. It came off a cello somebody plays.",
    "A cab driver let a fare out at the shop at a quarter to seven: a big man with a cello case, who was back on the corner hailing another cab at five past.",
  ],

  photo: { caption: "Nussbaum & Co., Violins, Cathedral Street", scene: "office" },

  // Nussbaum's code is on a blank certificate in his desk. Ostler's receipt catches the liar.
  evidence: [
    { id: "ostler-receipt", kind: "receipt", label: "Ostler Violins · Purchase", note: "Bought of P. Lacey, one violin, labeled Italian, 18th c. Paid $400. Jan. 17, 6:30 p.m." },
    { id: "expert", kind: "letter", label: "Brightman & Cole, Experts, New York", note: "The cello submitted by Mr. E. Lorenz is a Mittenwald trade instrument of about 1880. It is not by Montagnana." },
    { id: "certificate", kind: "card", label: "Nussbaum & Co. · Certificate of Authenticity", note: "Made out for Mrs. L. Morrow’s violin. Left blank and unsigned." },
  ],

  cipher: {
    hiddenOn: "evidence:certificate",
    plaintext: "THE MONTAGNANA IS A MITTENWALD COPY. I KNEW IT IN 1946 AND SOLD IT ANYWAY.",
    shift: 16,
    keepWords: ["COPY"],
    doodle: "bell",
  },

  solution: { suspectId: "lorenz", motiveId: "fake-cello", weaponId: "string" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Gottfried Nussbaum knew in 1946 that the Montagnana was a Mittenwald copy, and sold it to Evander Lorenz for " +
        "twelve thousand dollars anyway. Saturday at a quarter to seven Lorenz came to the shop with his cello case, " +
        "took the old silver-wound C string off his own cello, and strangled the dealer behind his counter. He was " +
        "hailing a cab on the corner twenty minutes later.",
      saved:
        "Pim Lacey’s lie hid a fiddle with a false label, and Anatole Ostler has bought his last “old Italian.” Rahel " +
        "Nussbaum marries her composer in June.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Evander Lorenz, the cellist, paying back a fake cello. He brought a string off his own instrument and " +
        "strangled Nussbaum behind the counter.",
      cost:
        "Police held the apprentice who lied about his evening. Lorenz played the Dvořák concerto with the Symphony in " +
        "February, on a new string.",
    },
  },

  shareLine: "Everything on that wall was signed, sealed and suspect.",
};
