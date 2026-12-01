// Case 75: The King of the Bean. Drafted by Claude; edit freely.

export default {
  id: "king-of-the-bean",
  title: "The King of the Bean",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Host Dies Crowned King at Twelfth Night Party",
    dateline: "MILLBROOK FERRY, Jan. 6, 1948",
    body:
      "Bertrand Drury, 67, the retired steamship owner, died at midnight in the great hall of Drury Hall, his house " +
      "above the river, before forty guests at his own Twelfth Night party.\n" +
      "For sixteen years Drury has kept the old English custom: a Twelfth Cake with one dried bean baked inside. " +
      "Whoever finds the bean is King for the night, crowned in paper, robed in red, and drinks the King’s Cup at the " +
      "stroke of twelve. Every year the bean has found the host’s slice, and nobody asks the cook how.\n" +
      "Last night it found him again. He drank the cup, went rigid, and was dead before the clock had finished " +
      "striking. The sheriff has kept the household at the Hall.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "farnsworth",
      name: "Cosmo Farnsworth",
      role: "The steward",
      description: "Has run the Drury estate and kept its books for twenty years. Wears a key to half the doors in the Hall on his watch chain.",
      statement: {
        text: "At a quarter to twelve I filled the King’s Cup from the wassail bowl and set it on the mantel, in front of forty guests. I never touched it again.",
        isLie: false,
      },
    },
    {
      id: "leander",
      name: "Leander Drury",
      role: "The nephew",
      description: "Heir to Drury Hall and in debt to a New York bookmaker. His uncle paid his debts twice and swore at Christmas he’d never pay again.",
      statement: {
        text: "From the cutting of the cake till midnight I sat by the great hall fire. I never stirred from it.",
        isLie: true,
        truthOptions: [
          "He was in the butler’s pantry, on the telephone to New York",
          "He was in the gun room",
          "He was out in the orchard at the bonfire",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "clementine",
      name: "Clementine Drury",
      role: "The daughter",
      description: "Engaged against her father’s wishes to a penniless painter. Drury swore to cut her off if she married before thirty.",
      statement: {
        text: "I cut the Twelfth Cake at half past eleven, and Father found the bean as always. Then I played the carols on the piano until midnight.",
        isLie: false,
      },
    },
    {
      id: "gatling",
      name: "Ewan Gatling",
      role: "The gamekeeper",
      description: "Keeps the guns, the dogs and a key to the gun room. Drury had his best spaniel shot in November for running the sheep.",
      statement: {
        text: "I was out in the orchard from half past eleven, building the wassail bonfire. My key ring hung on the orchard gate the whole time.",
        isLie: false,
      },
    },
    {
      id: "easterbrook",
      name: "Rev. Peregrine Easterbrook",
      role: "The rector",
      description: "Drury pays his living, and meant to stop paying it at Easter unless the church sold him the glebe meadow.",
      statement: {
        text: "I went out to help Gatling with the bonfire at half past eleven. Neither of us came indoors until the clock had struck.",
        isLie: false,
      },
    },
    {
      id: "fournier",
      name: "Mrs. Delphine Fournier",
      role: "The cook",
      description: "Has baked every Twelfth Cake at the Hall. Drury gave her notice at Christmas to make way for a French chef from New York.",
      statement: {
        text: "I sent the cake up at half past eleven and never left my kitchen after. The maids were with me at the washing up.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "thefts", text: "To hide his thefts" },
    { id: "debts", text: "To pay his gambling debts" },
    { id: "marry", text: "To marry against his wishes" },
    { id: "dog", text: "Revenge for a shot dog" },
    { id: "living", text: "To keep the church’s living" },
    { id: "notice", text: "Revenge for her dismissal" },
  ],

  weapons: [
    { id: "strychnine", name: "Strychnine", detail: "Vermin tin, gun room" },
    { id: "laudanum", name: "Laudanum", detail: "Medicine chest, upstairs" },
    { id: "cake-knife", name: "A cake knife", detail: "Sideboard" },
    { id: "poker", name: "A fire poker", detail: "Great hall hearth" },
    { id: "fowling-piece", name: "A fowling piece", detail: "Gun room rack" },
    { id: "sword", name: "The King’s sword", detail: "Twelfth Night robe box" },
  ],

  clues: [
    "The coroner: poison, in the King’s Cup and nowhere else. Forty guests drank from the wassail bowl it was filled from, and not one of them is ill.",
    "He went rigid and arched like a drawn bow: strychnine. The vermin tin in the gun room is short a spoonful.",
    "The gun room is kept locked, and its lock was not forced. There are two keys: one on the gamekeeper’s ring, one on the steward’s watch chain. The King’s Cup itself is kept in the steward’s locked plate cupboard until he takes it out to fill it.",
    "The estate ledger, in the steward’s hand: $11,000 paid since 1945 to rebuild the north barn. The north barn burned in 1944, and its black timbers still stand in the snow.",
  ],

  photo: { caption: "Drury Hall above the river, Twelfth Night", scene: "mansion" },

  // Drury penciled his code on the order of the evening. The toll ticket catches the liar.
  evidence: [
    { id: "toll", kind: "slip", label: "Hudson Valley Telephone Co. · Toll Ticket", note: "Drury Hall, pantry extension, to New York City. 11:48 to 11:57 p.m., Jan. 5. Charge to Mr. L. Drury." },
    { id: "bank", kind: "letter", label: "Riverside Trust Company · Trust Department", note: "Dear Mr. Drury, as you ask, our auditors will call at the Hall on Wednesday, the 7th, to go through the estate books. We shall not trouble your staff with notice." },
    { id: "order", kind: "card", label: "Twelfth Night at Drury Hall · Order of the Evening", note: "11:30 The Cake. 11:45 His Majesty robed; the Cup filled. Midnight, the Cup drunk. 12:15 Wassail the orchard." },
  ],

  cipher: {
    hiddenOn: "evidence:order",
    plaintext: "WHO REBUILT THE NORTH BARN? THE BANK MEN WILL FIND OUT ON WEDNESDAY.",
    shift: 16,
    keepWords: ["BARN"],
    doodle: "star",
  },

  solution: { suspectId: "farnsworth", motiveId: "thefts", weaponId: "strychnine" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Cosmo Farnsworth had been paying himself for a barn that burned in 1944, and on Wednesday the bank’s auditors " +
        "were coming to count the money. He let himself into the gun room on his own key, took a spoonful from the " +
        "vermin tin, and measured it into the bottom of the old silver King’s Cup before he filled it from the wassail " +
        "bowl in front of forty witnesses. The bean found the host, as it had for sixteen years, the number Drury kept " +
        "his code by, and the King drank at the stroke of twelve.",
      saved:
        "Leander Drury admits he was on the pantry telephone to his bookmaker, not by the fire. Ewan Gatling keeps his " +
        "place, and the north barn goes up in the spring, paid for honestly.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the steward, Cosmo Farnsworth, hiding the barn money before the auditors came. He dosed the King’s Cup " +
        "with strychnine from the gun room and filled it himself, in front of everyone.",
      cost:
        "The sheriff took the gamekeeper for the gun room key and the shot spaniel. Farnsworth went on keeping the books " +
        "for the nephew, who never looked at them.",
    },
  },

  shareLine: "Hail the King, and mind what you drink.",
};
