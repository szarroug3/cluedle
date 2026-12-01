// Case 77: Picked Shut. Drafted by Claude; edit freely.

export default {
  id: "picked-shut",
  title: "Picked Shut",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Locksmith Found Dead Behind His Own Locked Doors",
    dateline: "RIVERSIDE, Jan. 8, 1948",
    body:
      "Ruprecht Dressler, 74, the Halsey Street locksmith, was found dead at his workbench this morning, in a shop " +
      "locked from the inside.\n" +
      "Dressler cut keys on Halsey Street for twenty-three years. It was said there was no lock in Riverside he could " +
      "not open, nor one he would open without writing down whose it was.\n" +
      "His nephew found the front door bolted and the back door locked, and had to open it with his own key. Police " +
      "are calling it a locked room, and they don’t like it.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "gault",
      name: "Wilmer Gault",
      role: "The bench hand",
      description: "Out of Sing Sing since March on a burglary sentence. Dressler gave him work at the bench when nobody else in Riverside would.",
      statement: {
        text: "Mr. Dressler sent me home at six. I ate at the Automat and went to the pictures alone.",
        isLie: false,
      },
    },
    {
      id: "dieter",
      name: "Dieter Dressler",
      role: "The nephew",
      description: "Twelve years apprenticed to his uncle, and holds the only other key to the back door. The shop comes to him in the will.",
      statement: {
        text: "I locked the back door behind me at seven and left my uncle at his bench. My key never left my ring.",
        isLie: false,
      },
    },
    {
      id: "engstrom",
      name: "Mrs. Hilde Engstrom",
      role: "The daughter",
      description: "Wants her father to sell the building to the bank going up next door. He told the bank he’d sell over his dead body.",
      statement: {
        text: "I telephoned Father at nine to ask once more about the bank’s offer. He hung up on me, the same as always.",
        isLie: false,
      },
    },
    {
      id: "egan",
      name: "Det. Sgt. Cormac Egan",
      role: "The detective",
      description: "Has used Dressler for years to open doors on his cases, warrant or no warrant. The old man had begun keeping a record of them.",
      statement: {
        text: "I hadn’t laid eyes on the old man in a month. I was at the precinct writing reports all Wednesday evening.",
        isLie: true,
        truthOptions: [
          "Dressler opened a flat on Garnet Street for him at eight, with no warrant",
          "He was at the shop at ten, after the daughter’s call",
          "He was at the Automat with the bench hand",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "fairbrother",
      name: "Mrs. Octavia Fairbrother",
      role: "The widow",
      description: "Had Dressler open her late husband’s strongbox in December. Her letters to another man were inside, and the old man read them.",
      statement: {
        text: "I came in at five for a new latchkey and paid cash. I was home by six, and my sister sat with me all evening.",
        isLie: false,
      },
    },
    {
      id: "gorski",
      name: "Rudi Gorski",
      role: "The rival locksmith",
      description: "Keeps the shop across Halsey Street, and has lost half his trade to Dressler’s cheaper keys.",
      statement: {
        text: "My shutters went down at seven. Walking the dog at half past nine I saw Dressler’s bench light burning, and nobody at his front door.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "prison", text: "To stay out of prison" },
    { id: "shop", text: "To inherit the shop" },
    { id: "sale", text: "To sell the building" },
    { id: "record", text: "To bury the old man’s record" },
    { id: "letters", text: "To keep her letters quiet" },
    { id: "trade", text: "To win back his trade" },
  ],

  weapons: [
    { id: "padlock", name: "A brass padlock", detail: "Shop window" },
    { id: "file", name: "A rat-tail file", detail: "Workbench" },
    { id: "revolver", name: "A .32 revolver", detail: "Cash drawer" },
    { id: "acid", name: "Etching acid", detail: "Back shelf" },
    { id: "cosh", name: "A leather cosh", detail: "Detective’s coat" },
    { id: "hammer", name: "A ball-peen hammer", detail: "Key machine" },
  ],

  clues: [
    "The coroner: one blow to the back of the head, from something small, heavy and square-edged. He died between nine and ten on Wednesday night.",
    "Pressed backward into the wound is a maker’s mark, a lion’s head. Only one thing in the shop bears it: the big brass padlock from the window, wiped clean and hung back on its hook.",
    "The back door was locked after he died, and the front bolt was thrown from inside. There are two keys to the back door: Dressler’s, in his vest pocket, and his nephew’s.",
    "The back-door keyway is scored with fresh pick marks: it was picked shut, not locked with a key. In the alley drain lies a pick ground from a hacksaw blade, the way the men make them inside Sing Sing.",
  ],

  photo: { caption: "Dressler Lock & Key, Halsey Street", scene: "office" },

  // Dressler wrote his code in the back of his key register. The work slip catches the liar.
  evidence: [
    { id: "work-slip", kind: "slip", label: "Dressler Lock & Key · Work Slip", note: "Wed. 8:00 p.m. Opened flat door, 41 Garnet St., for Det. Sgt. C. Egan. No warrant shown. No charge. R.D." },
    { id: "parole", kind: "report", label: "State Division of Parole · Monthly Report", note: "W. Gault, released Sing Sing March 1947 (burglary). Employed bench hand, Dressler Lock & Key. Conduct good. Next report due Jan. 9." },
    { id: "register", kind: "ledger", label: "Dressler’s Key Register", note: "Every key cut on Halsey Street since 1925, with the name of the one who asked for it." },
  ],

  cipher: {
    hiddenOn: "evidence:register",
    plaintext: "WAX IN THE BENCH DRAWER. SOMEBODY IS TAKING IMPRESSIONS OF MY CUSTOMER KEYS. THURSDAY I GO TO THE PRECINCT.",
    shift: 23,
    keepWords: ["WAX"],
    doodle: "key",
  },

  solution: { suspectId: "gault", motiveId: "prison", weaponId: "padlock" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Ruprecht Dressler found wax in his bench drawer, impressions of his customers’ keys, and meant to take it to " +
        "the precinct on Thursday. After the daughter’s call at nine, Wilmer Gault came back, struck the old man down " +
        "with the brass padlock from the window and hung it back on its hook. Then he went out the back and picked the " +
        "lock shut behind him with a pick he had learned to grind in Sing Sing, so it would look like a job for the " +
        "only man with the other key.",
      saved:
        "Det. Sgt. Egan admits the old man opened a Garnet Street flat for him with no warrant. Dieter Dressler keeps " +
        "his uncle’s shop, and changes every lock in it.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the bench hand, Wilmer Gault, keeping out of prison. The old man had found his wax impressions, so " +
        "Gault killed him with the window padlock and picked the back door shut behind him.",
      cost:
        "The police took the nephew for the only other key. Within the month, three houses in the key register were " +
        "burgled.",
    },
  },

  shareLine: "Every lock has more than one key.",
};
