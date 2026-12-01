// Case 70: The First Plunge. Drafted by Claude; edit freely.

export default {
  id: "first-plunge",
  title: "The First Plunge",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Polar Bear Club President Drowns in New Year’s Dip",
    dateline: "RIVERSIDE, Jan. 1, 1948",
    body:
      "Aurelius Crabtree, 64, the coal merchant who has led the Riverside Polar Bear Club since its founding, drowned " +
      "under the river ice at noon today before a crowd of three hundred on the municipal pier.\n" +
      "By club custom the president goes into the plunge hole first and alone, on a lifeline paid out from the ice, " +
      "and the members follow once he is out. Crabtree went in at the stroke of noon. Two minutes later the line came " +
      "back without him.\n" +
      "Firemen cut him out from under the ice forty feet downstream. The club’s annual meeting, called for the pier " +
      "straight after the plunge, was not held.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "albright",
      name: "Maxine Albright",
      role: "The club secretary",
      description: "Secretary and treasurer since 1941. Keeps the minutes, the dues money and the club key ring.",
      statement: {
        text: "I opened the boathouse at eleven to set out the minute book. From half past I was on the pier with the club, waiting to open the meeting.",
        isLie: false,
      },
    },
    {
      id: "burkett",
      name: "Waldo Burkett",
      role: "The lifeline man",
      description: "Vice-president, and holder of the president’s lifeline for twenty years. Crabtree promises to stand down every year and never does.",
      statement: {
        text: "I locked the new line in the rope locker at four yesterday and took it out at noon to tie him on. It looked sound to me, and my key never left my watch chain.",
        isLie: false,
      },
    },
    {
      id: "opaline",
      name: "Opaline Crabtree",
      role: "The wife",
      description: "Twenty years his junior, with expensive tastes. She hates the river, the club and the coal yard, which comes to her.",
      statement: {
        text: "Aurelius and I saw the New Year in at home, and I walked down to the river with him this morning.",
        isLie: true,
        truthOptions: [
          "She saw the New Year in at the Hotel Belvedere and came to the pier in the doctor’s car",
          "She spent the night in the boathouse",
          "She went to the Elks’ ball with her husband",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "bascombe",
      name: "Dr. Prosper Bascombe",
      role: "The club doctor",
      description: "On the pier every New Year’s Day with blankets and brandy. A bachelor, and much too fond of Mrs. Crabtree.",
      statement: {
        text: "I saw the New Year in at the Hotel Belvedere and drove to the pier at half past eleven with my bag and the blankets.",
        isLie: false,
      },
    },
    {
      id: "cagle",
      name: "Merv Cagle",
      role: "The press photographer",
      description: "Shoots the plunge for the Courier every year. Last New Year’s, Crabtree smashed his camera on the pier and broke his hand.",
      statement: {
        text: "At half past eleven I got Mrs. Crabtree stepping out of the doctor’s car. Mr. Crabtree came down alone ten minutes later.",
        isLie: false,
      },
    },
    {
      id: "boyden",
      name: "Arch Boyden",
      role: "The truck driver",
      description: "Drove a Crabtree Coal truck until Christmas Eve, when Crabtree fired him for short weight in front of the whole yard.",
      statement: {
        text: "I came down to watch the old man freeze, that’s all. I stood with the crowd on the bank and never went near the boathouse.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "dues", text: "To hide the missing dues" },
    { id: "president", text: "To be club president" },
    { id: "coal-yard", text: "To inherit the coal yard" },
    { id: "widow", text: "To marry the widow" },
    { id: "hand", text: "Revenge for a broken hand" },
    { id: "fired", text: "Revenge for being fired" },
  ],

  weapons: [
    { id: "lifeline", name: "A sawn lifeline", detail: "Boathouse rope locker" },
    { id: "boat-hook", name: "A boat hook", detail: "Boathouse wall" },
    { id: "chloral", name: "Chloral drops", detail: "Doctor’s bag" },
    { id: "ice-chisel", name: "An ice chisel", detail: "The plunge hole" },
    { id: "tire-iron", name: "A tire iron", detail: "Coal truck" },
    { id: "ice-cake", name: "A cake of ice", detail: "Cut from the plunge hole" },
  ],

  clues: [
    "The coroner: drowned under the ice. No mark of a blow on him, and nothing in his blood but cold river and the club’s rum.",
    "The lifeline parted three feet from his waist. Two-thirds of its strands were sawn clean through, and the cut was daubed with black tar to hide it.",
    "The line sat in the boathouse rope locker from four on New Year’s Eve until noon. Only two keys open that locker: the vice-president’s, and one on the club key ring.",
    "Under the pier, a hacksaw blade sticky with black tar, wrapped in one of the club’s dues envelopes.",
  ],

  photo: { caption: "The Riverside Polar Bear Club boathouse, New Year’s Day", scene: "lodge" },

  // Crabtree penciled his code on his card of resolutions. Cagle's statement and the hotel bill catch the wife's lie.
  evidence: [
    { id: "auditor", kind: "letter", label: "From the club’s auditor", note: "Dear Mr. Crabtree: As you ask, I shall read the dues accounts aloud at the annual meeting on the pier, New Year’s Day. The shortage stands at $1,900." },
    { id: "hotel", kind: "receipt", label: "Hotel Belvedere · Room 412", note: "Dec. 31, 1947. Dr. P. Bascombe and guest. Champagne at midnight, breakfast for two at nine." },
    { id: "resolutions", kind: "card", label: "Crabtree’s resolutions for 1948", note: "Go in first, as always. Stand again for president. Find out who has been at the dues." },
  ],

  cipher: {
    hiddenOn: "evidence:resolutions",
    plaintext: "THE DUES ARE SHORT. I READ THE BOOKS ALOUD ON THE PIER AND LET THE CLUB DECIDE.",
    shift: 2,
    keepWords: ["DUES"],
    doodle: "snowflake",
  },

  solution: { suspectId: "albright", motiveId: "dues", weaponId: "lifeline" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Aurelius Crabtree had found $1,900 of the club’s dues missing and meant to have the books read aloud on the " +
        "pier after the plunge. Maxine Albright kept the dues and the club key ring. At eleven on New Year’s morning she " +
        "let herself into the boathouse, sawed the new lifeline two-thirds through in its locker and tarred over the cut. " +
        "When Waldo Burkett hauled, the line parted and the current took Crabtree under the ice. Two minutes, the number " +
        "he kept his code by.",
      saved:
        "Opaline Crabtree’s lie hid a night at the Hotel Belvedere with the club doctor, not a murder. Waldo Burkett, " +
        "cleared of the line he held, goes into the river first next New Year’s Day.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the secretary, Maxine Albright, hiding the missing dues. She sawed the lifeline in its locker on New " +
        "Year’s morning and tarred over the cut, and the river did the rest.",
      cost:
        "The coroner called it a frayed rope and a weak heart. Waldo Burkett resigned in disgrace, and the club never " +
        "saw its $1,900 again.",
    },
  },

  shareLine: "Never be the first one in.",
};
