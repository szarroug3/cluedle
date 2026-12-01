// Case 88: Heavy Starch. Drafted by Claude; edit freely.

export default {
  id: "heavy-starch",
  title: "Heavy Starch",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Laundry Owner Found Dead in His Finishing Room",
    dateline: "RIVERSIDE, Jan. 19, 1948",
    body:
      "Cuthbert Mumford, 63, owner of Mumford’s Steam Laundry on River Street, was found dead on the floor of his " +
      "finishing room early Monday by the girls coming in for the morning shift.\n" +
      "Mumford’s washes the sheets and table linen of twelve downtown hotels, and January is its heaviest month, with " +
      "every hotel in town turning out its linen closets for the white sales. Mumford had come in alone Sunday " +
      "night to count the Hotel Regent’s rush order himself.\n" +
      "The plant was closed Sunday. Police want to know who else had a reason to be there.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "lockridge",
      name: "Delmar Lockridge",
      role: "The manager",
      description: "Keeps the books and the hotel accounts, and is never seen without French cuffs and gold links. Carries a key to the plant.",
      statement: {
        text: "Mr. Mumford told me Saturday to bring the hotel ledgers in Monday at eight. I had them ready on his desk.",
        isLie: false,
      },
    },
    {
      id: "nordahl",
      name: "Sven Nordahl",
      role: "The foreman",
      description: "Runs the washroom and the boilers, and carries a key to the plant. He signed up half the plant for the laundry workers’ union; Mumford swore he’d close the doors first.",
      statement: {
        text: "I came in Sunday at eight to raise steam for Monday’s wash and left by the side door at ten. The finishing stove was cold.",
        isLie: false,
      },
    },
    {
      id: "oakley",
      name: "Rosaleen Oakley",
      role: "The shirt finisher",
      description: "Hand-finishes the hotels’ dress shirts at the stove. Mumford had her boy arrested at Christmas for a missing bundle of towels.",
      statement: {
        text: "I pressed my last shirt Saturday at six and raked out the stove myself. It was stone cold when I went home.",
        isLie: false,
      },
    },
    {
      id: "adelaide",
      name: "Adelaide Mumford",
      role: "The wife",
      description: "Married Mumford for his laundry and has regretted it ever since. His life insurance would set her up in Florida.",
      statement: {
        text: "Cuthbert telephoned at half past ten to say someone was coming to see him about the books, and not to wait up.",
        isLie: false,
      },
    },
    {
      id: "moxley",
      name: "Lorne Moxley",
      role: "The rival",
      description: "Owns the Bon Ton Laundry and wears a wing collar and French cuffs at his own counter. He has been after Mumford’s hotel accounts for years.",
      statement: {
        text: "I spent Sunday night at the Hotel Regent bar, buying their housekeeper drinks to get the linen contract. She took the drinks.",
        isLie: false,
      },
    },
    {
      id: "nagle",
      name: "Burl Nagle",
      role: "The driver",
      description: "Drives the hotel route. Mumford was counting the sheets because too many had gone missing.",
      statement: {
        text: "I parked the truck in the yard at nine Sunday and went home to bed.",
        isLie: true,
        truthOptions: [
          "He was selling hotel sheets on Water Street",
          "He was in the finishing room with Mr. Mumford",
          "He was at the union hall with the foreman",
        ],
        truthIndex: 0,
      },
    },
  ],

  motives: [
    { id: "embezzlement", text: "To cover his embezzlement" },
    { id: "union", text: "To save the union" },
    { id: "son", text: "Revenge for her son" },
    { id: "insurance", text: "For his insurance" },
    { id: "accounts", text: "To take the hotel accounts" },
    { id: "sheets", text: "To hide the stolen sheets" },
  ],

  weapons: [
    { id: "sad-iron", name: "A sad iron", detail: "Finishing stove" },
    { id: "paddle", name: "A washing paddle", detail: "Washroom tubs" },
    { id: "crank", name: "A wringer crank", detail: "Old wringer" },
    { id: "marking-ink", name: "Marking ink", detail: "Marking desk" },
    { id: "bale-hook", name: "A bale hook", detail: "Loading dock" },
    { id: "bleach", name: "Chloride of lime", detail: "Bleach room" },
  ],

  clues: [
    "The coroner: one blow to the temple from something heavy and smooth. He died where he fell, close to eleven o’clock Sunday night.",
    "The wound is scorched and shaped like a pointed nose. The weapon was hot, and the irons on the finishing stove are the only hot things in the plant.",
    "Someone lit the finishing stove after the plant closed. On the board lies a man’s dress shirt with French cuffs, one cuff scrubbed pink and pressed half dry.",
    "The watchman across the lane: at half past ten one man let himself in at the side door with his own key. Only Mumford, his manager and his foreman carry one.",
  ],

  photo: { caption: "Mumford’s Steam Laundry, River Street", scene: "office" },

  // Mumford's code is on the Regent's bundle tag. The Water Street receipt catches the liar.
  evidence: [
    { id: "water-street", kind: "receipt", label: "Water Street Linen Exchange", note: "Bought of B. Nagle, 10 doz. sheets, hotel stamps cut out. Paid $40. Sunday, 10:50 p.m." },
    { id: "bank", kind: "letter", label: "Second National Bank", note: "Dear Mr. Mumford: your December deposits do not match the hotel invoices you sent us. Please call on Monday." },
    { id: "bundle", kind: "tag", label: "Mumford’s Steam Laundry · Bundle tag", note: "Hotel Regent, 40 doz. sheets, rush. Owner to check the count himself." },
  ],

  cipher: {
    hiddenOn: "evidence:bundle",
    plaintext: "THE HOTEL MONEY IS FOUR THOUSAND SHORT. IT IS SOMEBODY IN THE OFFICE. SEE THE BANK MONDAY.",
    shift: 12,
    keepWords: ["SHORT"],
    doodle: "key",
  },

  solution: { suspectId: "lockridge", motiveId: "embezzlement", weaponId: "sad-iron" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Delmar Lockridge had skimmed four thousand dollars from the hotel accounts, and Mumford had the bank’s letter " +
        "in his pocket. Sunday night Lockridge let himself in with his key to talk it over. When talk failed he took a " +
        "hot iron off the finishing stove and struck Mumford down, then tried to scrub the blood from his French cuff " +
        "and press it dry before he slipped out the side door.",
      saved:
        "Burl Nagle’s lie hid ten dozen stolen sheets on Water Street, and he’ll answer for those. The foreman keeps the " +
        "plant open, union and all.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Delmar Lockridge, the manager, covering his embezzlement. He let himself in Sunday night and struck " +
        "Mumford down with a hot iron off the finishing stove.",
      cost:
        "Police took the driver who lied about his Sunday night. Lockridge balanced the books himself, and the widow " +
        "kept him on.",
    },
  },

  shareLine: "Always check the count yourself.",
};
