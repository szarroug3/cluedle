// Case 90: The Hot Room. Drafted by Claude; edit freely.

export default {
  id: "hot-room",
  title: "The Hot Room",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Commissioner Found Dead in Turkish Bath Hot Room",
    dateline: "RIVERSIDE, Jan. 21, 1948",
    body:
      "Barnard Sefton, 58, the city’s Commissioner of Streets, was found dead late Tuesday in the hot " +
      "room of the Ottoman Baths on Water Street, where he had taken a steam every Tuesday night for thirteen years.\n" +
      "Tuesday is men’s night at the Ottoman, and the ladies’ side, with its own door on Canal Lane, stays locked. " +
      "Mr. Sefton went into the hot room alone at a quarter past eleven, as was his habit, and the masseur found him " +
      "on the marble slab at ten to twelve.\n" +
      "Snow began falling at eleven and had covered Water Street by the time police arrived. Last month Mr. Sefton " +
      "condemned the Ottoman’s block for the new expressway.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "hagop",
      name: "Hagop Pashayan",
      role: "The proprietor",
      description: "Has run the Ottoman for thirty years and sleeps above it. The commissioner has condemned it for the expressway.",
      statement: {
        text: "I kept the front desk from ten o’clock until Selim shouted. Nobody came in or went out past me.",
        isLie: false,
      },
    },
    {
      id: "anoush",
      name: "Anoush Pashayan",
      role: "The proprietor’s daughter",
      description: "Runs the ladies’ side and the laundry. The commissioner pinched her every Tuesday and laughed when she slapped him.",
      statement: {
        text: "I was in the laundry folding towels from ten o’clock till Papa shouted. I never left the building.",
        isLie: true,
        truthOptions: [
          "She slipped out the ladies’ door to the late show at the Rialto",
          "She was in the hot room corridor with the commissioner",
          "She was upstairs asleep in the flat",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "estelle",
      name: "Estelle Sefton",
      role: "The wife",
      description: "Twenty years younger than the commissioner, and his heir. Drives him to the baths every Tuesday and waits in the car.",
      statement: {
        text: "I parked on Canal Lane, where I always wait for him, and kept the heater running. Mr. Pashayan came round the corner shouting just before midnight.",
        isLie: false,
      },
    },
    {
      id: "pryce",
      name: "Dalton Pryce",
      role: "The paving contractor",
      description: "Paved half the city on the commissioner’s say-so. The grand jury would like to know what it cost him.",
      statement: {
        text: "I was on Selim’s slab in the washing room the whole three-quarters of an hour, half asleep. I never went near the hot room.",
        isLie: false,
      },
    },
    {
      id: "rahmi",
      name: "Selim Rahmi",
      role: "The masseur",
      description: "Came over in 1938 on a visitor’s visa and never went home. The commissioner knew it, and said so loudly.",
      statement: {
        text: "I rubbed Mr. Pryce from eleven till a quarter to twelve. Then I went for the commissioner and found his door wedged with a clog.",
        isLie: false,
      },
    },
    {
      id: "quam",
      name: "Brodie Quam",
      role: "The stoker",
      description: "Tends the boiler in the cellar. Lost his waterworks pension when the commissioner cut the rolls.",
      statement: {
        text: "At twenty past eleven my gauge dropped. Somebody had opened the hot room cock full. The commissioner liked it hot, so I stoked up and thought no more of it.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "baths", text: "To save the baths" },
    { id: "advances", text: "To stop his advances" },
    { id: "will", text: "To inherit before the new will" },
    { id: "grand-jury", text: "To keep him from the grand jury" },
    { id: "visa", text: "To stay in the country" },
    { id: "pension", text: "Revenge for a lost pension" },
  ],

  weapons: [
    { id: "steam", name: "The steam cock", detail: "Hot room corridor" },
    { id: "towel", name: "A twisted bath towel", detail: "Cooling room" },
    { id: "bowl", name: "A brass bath bowl", detail: "Washing room" },
    { id: "shovel", name: "A coal shovel", detail: "Boiler room" },
    { id: "chloral", name: "Chloral in his sherbet", detail: "Coffee bar" },
    { id: "razor", name: "A barber’s razor", detail: "Shaving room" },
  ],

  clues: [
    "The coroner: no wound, no bruise, and nothing in his stomach but coffee. His heart gave out in heat no man could stand, and his back is scalded red.",
    "The hot room door was wedged shut from the corridor with a wooden bath clog, and the steam cock beside it turned full open. The ladies’ door on Canal Lane, locked on Tuesdays, was found on the latch.",
    "On the corridor tiles lay a tortoiseshell hairpin. No woman is let in on a Tuesday.",
    "The snow began at eleven. In it, a woman’s narrow heel prints run from the curb where a car stood idling to the ladies’ door, and back again.",
  ],

  photo: { caption: "The Ottoman Baths, Water Street", scene: "hotel" },

  // Sefton penciled his code on the back of a photo of the baths. The Rialto stub catches the liar.
  evidence: [
    { id: "stub", kind: "stub", label: "Rialto Theatre · Admit One", note: "Tues. Jan. 20, 10:40 p.m. show. Torn by the usher. Found in an apron pocket in the Ottoman laundry." },
    { id: "will", kind: "letter", label: "From the commissioner’s attorney", note: "As you instructed, the new will is ready to sign Thursday. Mrs. Sefton is to have the house and nothing more." },
    { id: "subpoena", kind: "envelope", label: "County Grand Jury · Subpoena", note: "Barnard Sefton, to appear Monday, Jan. 26, at 10 a.m., with the Streets Department paving books." },
  ],

  cipher: {
    hiddenOn: "photo",
    plaintext: "IF I AM FOUND DEAD, ASK WHO LOSES MOST WHEN I SIGN ON THURSDAY.",
    shift: 13,
    keepWords: ["THURSDAY"],
    doodle: "moon",
  },

  solution: { suspectId: "estelle", motiveId: "will", weaponId: "steam" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Barnard Sefton meant to sign a new will on Thursday and leave his wife the house and nothing more. Waiting " +
        "on Canal Lane, Estelle Sefton watched Anoush Pashayan slip out the ladies’ door and leave it on the latch. " +
        "At twenty past eleven she crossed the new snow, wedged the hot room door with a bath clog, opened the steam " +
        "cock wide, and was back behind the wheel with the heater running before her husband stopped hammering on " +
        "the door. She lost a hairpin in the corridor and left her heel prints in the snow.",
      saved:
        "Anoush Pashayan’s lie hid nothing worse than the late show at the Rialto. Hagop Pashayan keeps his baths " +
        "until the expressway comes, and the grand jury hears Dalton Pryce on Monday instead.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the wife, Estelle Sefton, before the new will could be signed. She came in by the ladies’ door, " +
        "wedged the hot room shut and opened the steam full, then went back to wait in the warm car.",
      cost:
        "The police took Brodie Quam for the steam cock. Estelle Sefton buried the commissioner under the old will and " +
        "sold the house by spring.",
    },
  },

  shareLine: "Mind who waits in a warm car.",
};
