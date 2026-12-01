// Case 82: The Clippings File. Drafted by Claude; edit freely.

export default {
  id: "clippings-file",
  title: "The Clippings File",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Evening Star’s Morgue Keeper Found Dead Among His Files",
    dateline: "RIVERSIDE, Jan. 13, 1948",
    body:
      "Erskine Hennessey, 71, who kept the clippings library of the Riverside Evening Star for forty years, was found " +
      "dead last night among his files, seven floors below the Star’s city room.\n" +
      "Newspapermen call it the morgue: a basement of steel drawers holding a clipping on every name the Star has " +
      "printed since 1908, filed by surname in brown envelopes, beside bound volumes of every edition. Hennessey knew " +
      "them all, and said so.\n" +
      "A rolling ladder lay across his body, and police at first called it a fall. The Star went to press without its " +
      "morgue man for the first time in forty years.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "kipling",
      name: "Winona Kipling",
      role: "The assistant",
      description: "Has filed for Hennessey for twelve years. He refused to retire, and the publisher won’t promote her until he does.",
      statement: {
        text: "I locked the morgue door at six and went home. Mr. Hennessey stayed on, as he always did, to let in the late callers.",
        isLie: false,
      },
    },
    {
      id: "ivers",
      name: "Cass Ivers",
      role: "The star reporter",
      description: "Up for a Pulitzer for his waterfront series. Hennessey found most of it in a 1922 envelope, word for word, under another man’s byline.",
      statement: {
        text: "I was at the Press Club bar from seven until midnight. Ask anyone there; I was buying.",
        isLie: false,
      },
    },
    {
      id: "jaffe",
      name: "Barnett Jaffe",
      role: "The candidate",
      description: "Running for mayor on a clean-hands ticket. His first campaign, in 1931, ended inside a week, and he won’t say why. Came down to the morgue last night.",
      statement: {
        text: "I came down at half past seven to see my own clippings. Hennessey told me the files weren’t for sale, and I went back up the stairs.",
        isLie: false,
      },
    },
    {
      id: "haddon",
      name: "Marjorie Haddon",
      role: "The society editor",
      description: "Hennessey caught her writing up a charity ball she never attended, and he kept her column “for the file.”",
      statement: {
        text: "I left the building at six sharp and dined at home. I was nowhere near the Star last night.",
        isLie: true,
        truthOptions: [
          "She was at her desk upstairs, sending down late copy",
          "She was in the morgue with Mr. Hennessey",
          "She was at the Press Club bar with Mr. Ivers",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "keane",
      name: "Rudolph Keane",
      role: "The photo chief",
      description: "Runs the darkroom and a standing bet with the sports desk bookie. Owes Hennessey four hundred dollars, due Thursday.",
      statement: {
        text: "I was printing the late pictures from seven till ten, with the darkroom door shut and the red light on.",
        isLie: false,
      },
    },
    {
      id: "joplin",
      name: "Lenny Joplin",
      role: "The copy boy",
      description: "Sixteen. Got into the Star himself once, for a joyride at fourteen, and Hennessey filed it. Last week Hennessey caught him selling morgue photographs to a scandal sheet.",
      statement: {
        text: "Mr. Hennessey sent me upstairs with a tube at half past seven. That was the last I saw of him.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "post", text: "To take his place" },
    { id: "plagiarism", text: "To hide his plagiarism" },
    { id: "scandal", text: "To bury an old scandal" },
    { id: "column", text: "To keep her column" },
    { id: "debt", text: "To wipe out a debt" },
    { id: "sideline", text: "To keep his job" },
  ],

  weapons: [
    { id: "volume", name: "A bound volume", detail: "Back-file shelves" },
    { id: "spike", name: "A copy spike", detail: "Hennessey’s desk" },
    { id: "carrier", name: "A brass tube carrier", detail: "Pneumatic tube" },
    { id: "cyanide", name: "Darkroom cyanide", detail: "Photo department" },
    { id: "ladder", name: "A shove from the ladder", detail: "Rolling file ladder" },
    { id: "paste-pot", name: "A paste pot", detail: "Reading table" },
  ],

  clues: [
    "The coroner: struck once from behind, about eight o’clock, with something heavy, broad and flat. He was dead before the ladder came down on him.",
    "The bound volume of the 1931 Star is back on its shelf with blood on its cover. Its pages for March 1931 have been razored out.",
    "One drawer of the name files stands open, the drawer for surnames beginning with J. An envelope is missing from it.",
    "The composing-room foreman: the copy boy came up with a tube from the morgue at half past seven, and he kept him folding proofs until nine.",
  ],

  photo: { caption: "The Evening Star’s morgue, seven floors down", scene: "office" },

  // Hennessey's code is on the back of the morgue photograph. The tube slip catches the society editor's lie.
  evidence: [
    { id: "tube-slip", kind: "slip", label: "Evening Star · Tube to Composing Room", note: "Society, late copy, 3 items. Sent 8:15 p.m. M.H." },
    { id: "iou", kind: "card", label: "IOU", note: "$400 to E. Hennessey. Due Jan. 15. R. Keane." },
    { id: "wanted", kind: "classified", label: "Evening Star · Classified", note: "WANTED: back numbers of the Star, March 1931. Top price paid. Box 19." },
  ],

  cipher: {
    hiddenOn: "photo",
    plaintext: "HE OFFERED ME A THOUSAND DOLLARS FOR ONE ENVELOPE. THE FILES ARE NOT FOR SALE.",
    shift: 7,
    keepWords: ["ENVELOPE"],
    doodle: "key",
  },

  solution: { suspectId: "jaffe", motiveId: "scandal", weaponId: "volume" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "In March 1931 the Star printed that young Barnett Jaffe had taken a paving contractor’s money, and his first " +
        "campaign was over in a week. Seventeen years later he was running on clean hands and buying up every copy of " +
        "March 1931 in town. The last ones were in the morgue. Hennessey turned down a thousand dollars at half past " +
        "seven and sent the copy boy upstairs. At eight Jaffe came back down, struck him with the bound volume, took " +
        "his envelope from the J drawer, razored out March, and tipped the ladder over the body.",
      saved:
        "Marjorie Haddon was upstairs all evening, writing up another party she never went to, and lied to keep that " +
        "quiet. The Star runs March 1931 again on its front page, and Winona Kipling keeps the morgue.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Barnett Jaffe, the candidate, burying 1931. Refused his envelope, he came back down after eight, struck " +
        "the morgue keeper with a bound volume, and tipped the ladder over him.",
      cost:
        "The coroner called it a fall from the ladder. Jaffe was elected mayor in April, and the Star’s March 1931 is " +
        "gone for good.",
    },
  },

  shareLine: "Everything is on file somewhere.",
};
