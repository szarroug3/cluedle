// Case 94: The Immortal Memory. Drafted by Claude; edit freely.

export default {
  id: "immortal-memory",
  title: "The Immortal Memory",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Society Chief Stabbed at Burns Night Supper",
    dateline: "RIVERSIDE, Jan. 25, 1949",
    body:
      "Calum Ruthven, 57, whisky importer and for nineteen years president of the Caledonian Society of Riverside, " +
      "was found stabbed to death tonight in the kitchen yard of the Thistle Hall, while two hundred guests sat at " +
      "the society’s Burns Night supper.\n" +
      "Mr. Ruthven gave the Address to a Haggis at a quarter past eight, as he does every year, and plunged the " +
      "ceremonial dirk into the pudding at the line about cutting it up. The Immortal Memory followed at half past " +
      "nine, and the Toast to the Lassies at ten to ten.\n" +
      "He slipped out of the hall during the toast. The kitchen boy found him on the frozen yard steps at twenty past " +
      "ten, and the reels were called off.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "isobel",
      name: "Isobel Ruthven",
      role: "The wife",
      description: "Married Ruthven for his money in 1938 and has been spending it on a dancing teacher since. Divorce would leave her nothing.",
      statement: {
        text: "I sat at the top table beside Calum’s empty chair all evening. I never left the hall.",
        isLie: true,
        truthOptions: [
          "She took her mink from the cloakroom at five to ten and went out the front door",
          "She followed her husband through the kitchen",
          "She was dancing with Mr. Reid",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "quarrie",
      name: "Alasdair Quarrie",
      role: "The schoolmaster",
      description: "Has given the Immortal Memory every year since 1940 and takes snuff from a ram’s-horn mull. Last spring he sold Ruthven a lost letter of Burns’s for five thousand dollars.",
      statement: {
        text: "After the Immortal Memory I went out to the cloakroom for my snuff and a breath of air. I was back in my seat for the reply to the Lassies.",
        isLie: false,
      },
    },
    {
      id: "pitcairn",
      name: "Gavin Pitcairn",
      role: "The piper",
      description: "Has piped in the society’s haggis for twenty years. At New Year Ruthven accused him, before the committee, of watering the society’s whisky.",
      statement: {
        text: "Through the toast I sat by the platform tuning my drones, in full view of the room. At ten past I struck up the first reel.",
        isLie: false,
      },
    },
    {
      id: "reid",
      name: "Lachlan Reid",
      role: "The partner",
      description: "Ruthven’s partner in the whisky trade for twenty years. Ruthven meant to buy him out in March, at the old price.",
      statement: {
        text: "I rose to toast the Lassies at ten to ten and spoke for a quarter of an hour. Every lass in the room heard me.",
        isLie: false,
      },
    },
    {
      id: "strachan",
      name: "Morag Strachan",
      role: "The cook",
      description: "Runs the tearoom on the Thistle Hall’s ground floor. Ruthven owns the building and has let her lease go to a chain lunchroom.",
      statement: {
        text: "I dished the haggis at half past eight and laid the dirk on the kitchen table. At ten I was in the scullery with my back to the door, scraping pots.",
        isLie: false,
      },
    },
    {
      id: "sproat",
      name: "Jessie Sproat",
      role: "The waitress",
      description: "Hired for the night. Her father lost his place at Ruthven’s bonded warehouse after a cask went missing.",
      statement: {
        text: "From a quarter to ten I carried the coffee round the hall, table by table, until the boy screamed.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "divorce", text: "To be free with his money" },
    { id: "forgery", text: "To hide a forged Burns letter" },
    { id: "whisky", text: "To clear his name" },
    { id: "buyout", text: "To keep his half of the business" },
    { id: "tearoom", text: "To keep her tearoom" },
    { id: "father", text: "Revenge for her father’s sacking" },
  ],

  weapons: [
    { id: "dirk", name: "The haggis dirk", detail: "Kitchen table" },
    { id: "sgian", name: "A sgian-dubh", detail: "In a dancer’s hose" },
    { id: "claymore", name: "A claymore", detail: "Over the hall fireplace" },
    { id: "carving", name: "A carving knife", detail: "Serving hatch" },
    { id: "spurtle", name: "A spurtle", detail: "Porridge pot" },
    { id: "bottle", name: "A whisky bottle", detail: "Top table" },
  ],

  clues: [
    "The coroner: stabbed once from behind, through his jacket, with a long blade sharpened on both edges.",
    "The wound is an inch wide and full of oatmeal and suet. The blade had been through the haggis first.",
    "On the frosted yard steps, besides Ruthven’s own, are the prints of a second pair of ghillie brogues, the laced shoes the men wear with the kilt.",
    "Beside the body, a pinch of brown snuff lies scattered on the frost.",
  ],

  photo: { caption: "The Thistle Hall on Burns Night", scene: "lodge" },

  // Ruthven's code is penciled on the back of the evening's programme. The cloakroom ticket catches the liar.
  evidence: [
    { id: "cloakroom", kind: "ticket", label: "Thistle Hall · Cloakroom", note: "Mink coat, Mrs. C. Ruthven. Called for at 9:55 p.m." },
    { id: "watermark", kind: "report", label: "Report from Edinburgh on the Burns letter", note: "The paper bears the watermark J WHATMAN 1834. Burns died in 1796. The letter is a modern forgery." },
    { id: "programme", kind: "card", label: "Burns Supper · Order of the Evening", note: "8:00 Selkirk Grace. 8:15 The Haggis, piped by G. Pitcairn, addressed by C. Ruthven. 9:30 The Immortal Memory, A. Quarrie. 9:50 The Lassies, L. Reid. 10:10 Reels." },
  ],

  cipher: {
    hiddenOn: "evidence:programme",
    plaintext: "THE WATERMARK SAYS EIGHTEEN THIRTY FOUR. I WANT MY FIVE THOUSAND BACK, OR THE PAPERS HEAR OF IT.",
    shift: 19,
    keepWords: ["WATERMARK"],
    doodle: "bell",
  },

  solution: { suspectId: "quarrie", motiveId: "forgery", weaponId: "dirk" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "The Burns letter Alasdair Quarrie sold Calum Ruthven for five thousand dollars was written on paper made in " +
        "1834, and Ruthven had the report from Edinburgh in his pocket. When the Immortal Memory was done, Quarrie " +
        "went out by way of the kitchen, took the haggis dirk from the table behind the cook’s back, and waited on " +
        "the yard steps. Ruthven came out during the toast to have it out with him. Quarrie was back in his seat " +
        "for the reply to the Lassies, but he had spilled his snuff in the frost.",
      saved:
        "Isobel Ruthven’s lie hid ten minutes on the front steps with her dancing teacher. The society burns the " +
        "forged letter, and Gavin Pitcairn pipes the lament.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the schoolmaster, Alasdair Quarrie, before the forged Burns letter could ruin him. He took the haggis " +
        "dirk from the kitchen table during the toast and met Ruthven on the yard steps.",
      cost:
        "The police took the piper, whose brogues fit the prints as well as any. Quarrie gave the Immortal Memory " +
        "again the next January, to a standing ovation.",
    },
  },

  shareLine: "Mind the frost on the back steps.",
};
