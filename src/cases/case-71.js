// Case 71: The Cipher Note. Drafted by Claude; edit freely.

export default {
  id: "cipher-note",
  title: "The Cipher Note",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Organ Builder Found Dead Inside His New Organ",
    dateline: "RIVERSIDE, Jan. 2, 1948",
    body:
      "Wolfram Bachelder, 63, whose firm has built the organs of eight cathedrals, was found dead tonight inside the " +
      "organ chamber at St. Botolph’s Church, where he was voicing the new four-thousand-pipe instrument for " +
      "Sunday’s dedication.\n" +
      "Voicing is night work. The builder sits among the pipes in the chamber, shaving each one’s mouth until it speaks " +
      "true, while a helper at the console plays the notes he calls for.\n" +
      "At twenty to ten the neighbors heard the lowest pedal note begin to drone, and go on droning. Organ men call a " +
      "note that sounds by itself a cipher. This one sounded for twenty minutes, until Bachelder’s son came back from " +
      "an errand, climbed into the chamber and found his father dead among the pipes.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "ashford",
      name: "Percival Ashford",
      role: "The organist",
      description: "Organist of St. Botolph’s for thirty years, on the old organ. Keeps his own key to the church and plays in suede-soled organ shoes.",
      statement: {
        text: "That man would not let me near his new organ. I have never played a note on it.",
        isLie: false,
      },
    },
    {
      id: "ulrich",
      name: "Ulrich Bachelder",
      role: "The son",
      description: "Plays the notes at the console while his father voices. Wants to build organs his own modern way; his father calls them jukeboxes.",
      statement: {
        text: "At half past nine Father sent me to the lunch wagon for coffee. I came back at ten to low C roaring and found him in the chamber.",
        isLie: false,
      },
    },
    {
      id: "sebastian",
      name: "Sebastian Cobbold",
      role: "The young virtuoso",
      description: "A New York concert organist, nephew of the woman who paid for the organ. Bachelder threw him off the console bench in front of the choir on Tuesday.",
      statement: {
        text: "I never went near St. Botolph’s on Friday night. I was at my aunt’s, playing her Steinway.",
        isLie: true,
        truthOptions: [
          "He went to the church at nine to try the new organ and was sent away at a quarter past",
          "He spent the evening with the organist",
          "He went to the lunch wagon with the son",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "leticia",
      name: "Leticia Cobbold",
      role: "The donor",
      description: "Paid thirty thousand dollars for the organ in her late husband’s memory. She has heard that the builder put zinc where he promised tin.",
      statement: {
        text: "My nephew went out at a quarter to nine and was home again by half past. I sat up with the radio until eleven.",
        isLie: false,
      },
    },
    {
      id: "blakely",
      name: "Rev. Ninian Blakely",
      role: "The rector",
      description: "The parish still owes nine thousand dollars on the organ, and Bachelder has threatened to sue the vestry before the dedication.",
      statement: {
        text: "Young Cobbold borrowed my spare key at nine and brought it back at a quarter past, sulking. From the rectory I heard low C begin at twenty to ten.",
        isLie: false,
      },
    },
    {
      id: "abney",
      name: "Lucan Abney",
      role: "The rival builder",
      description: "Lost the St. Botolph’s contract to Bachelder by two hundred dollars. The cathedral organ goes out to bid in March.",
      statement: {
        text: "I dined at the Commercial Club from eight till after eleven, with three men from the cathedral chapter.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "post", text: "To keep his post" },
    { id: "works", text: "To run the works his own way" },
    { id: "snub", text: "Revenge for a public snub" },
    { id: "swindle", text: "To stop a swindle" },
    { id: "lawsuit", text: "To stop a lawsuit" },
    { id: "contract", text: "To win the cathedral contract" },
  ],

  weapons: [
    { id: "pipe", name: "A metal organ pipe", detail: "Voicing floor" },
    { id: "snuffer", name: "A brass candle snuffer", detail: "Altar rail" },
    { id: "voicing-knife", name: "A voicing knife", detail: "Builder’s tool roll" },
    { id: "weight", name: "A bellows weight", detail: "Blower room" },
    { id: "cord", name: "A choir robe cord", detail: "Vestry" },
    { id: "cone", name: "A tuning cone", detail: "Builder’s tool roll" },
  ],

  clues: [
    "The coroner: one swinging blow to the back of the head with something long and heavy. He died between half past nine and ten.",
    "One of the big metal pipes laid out on the chamber floor for voicing is dented at the lip, with blood and grey hair on it.",
    "The drone was no accident: a wooden voicing wedge was jammed under low C of the pedalboard. The church was locked from nine, and besides the builder’s own, the only keys are the rector’s and the organist’s.",
    "On the chamber ladder, fresh chalky prints of suede-soled organ shoes, the kind no one wears but to play. The Bachelders, father and son, work in rubber-soled boots.",
  ],

  photo: { caption: "St. Botolph’s Church, the new organ case above the choir", scene: "theater" },

  // Bachelder pencilled his code on his voicing card. The rector's and the aunt's statements catch the nephew's lie.
  evidence: [
    { id: "vestry", kind: "letter", label: "Bachelder to the vestry, unsent", note: "Gentlemen: Mr. Ashford cannot manage the new instrument. Unless he can by Sunday, give the dedication, and the post, to Mrs. Cobbold’s nephew." },
    { id: "voicing-card", kind: "card", label: "Voicing notes, Great Organ", note: "Open Diapason sweet at last. Trumpet still raw. Dedication Sunday at four, whoever plays it." },
    { id: "wagon", kind: "receipt", label: "Corner Lunch Wagon", note: "Two coffees, two ham on rye. 9:38 p.m. Waited on a fresh pot. U. B." },
  ],

  cipher: {
    hiddenOn: "evidence:voicing-card",
    plaintext: "HE CANNOT PLAY IT AND HE KNOWS IT. THE VESTRY HEARS FROM ME TONIGHT.",
    shift: 8,
    keepWords: ["VESTRY"],
    doodle: "key",
  },

  solution: { suspectId: "ashford", motiveId: "post", weaponId: "pipe" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Wolfram Bachelder meant to tell the vestry that Percival Ashford could not play the new organ, and to give his " +
        "post to the donor’s nephew. When the son went out for coffee, Ashford let himself in with his own key, jammed " +
        "a wedge under low C so the drone would cover him, climbed into the chamber in his organ shoes and struck the " +
        "builder down with one of his own pipes. Eight cathedrals, the number he kept his code by.",
      saved:
        "Sebastian Cobbold lied because he had sneaked in to play the organ he was forbidden to touch. He plays the " +
        "dedication on Sunday, and the parish keeps him on.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the organist, Percival Ashford, keeping his post. He wedged down the lowest note to cover the noise and " +
        "struck the builder down among his pipes.",
      cost:
        "The police took young Cobbold, who had lied about his night. Ashford played the dedication on Sunday, and the " +
        "congregation said he had never sounded better.",
    },
  },

  shareLine: "Some notes sound all by themselves.",
};
