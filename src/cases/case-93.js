// Case 93: The Prize Grid. Drafted by Claude; edit freely.

export default {
  id: "prize-grid",
  title: "The Prize Grid",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Courier Puzzle Editor Found Dead Over Sunday Prize Grid",
    dateline: "RIVERSIDE, Jan. 24, 1948",
    body:
      "Edwin Quennell, 61, who has set the Courier’s Sunday crossword for eighteen years, was found dead at his desk " +
      "in the puzzle room late Friday, his head on the proofs of tomorrow’s $1,000 prize puzzle.\n" +
      "Mr. Quennell was a fixture of the fourth floor: green eyeshade, a dozen sharp pencils in a cup, and a habit " +
      "of wetting each pencil on his tongue before he wrote. He came back from supper at seven and was found by the " +
      "night watchman at twenty to nine.\n" +
      "The prize puzzle will run tomorrow as planned. Its solutions remain locked in the Courier’s safe.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "pinsky",
      name: "Hyman Pinsky",
      role: "The assistant puzzle editor",
      description: "Checks every grid and carries the proofs to the composing room. Lately he wears a new camel-hair coat on an assistant’s pay.",
      statement: {
        text: "I took the prize proofs down to the composing room at a quarter past six, and came back up with the corrected pull at a quarter past seven. Ed was bent over his grid.",
        isLie: false,
      },
    },
    {
      id: "ruddock",
      name: "Minerva Ruddock",
      role: "The puzzle maker",
      description: "Has mailed Quennell a grid every week for nine years. He ran three of them, under his own name.",
      statement: {
        text: "I came up at half past six to have it out with him about my grids. The room was empty, so I left my new grid on his desk and went home.",
        isLie: false,
      },
    },
    {
      id: "quigley",
      name: "Carleton Quigley",
      role: "The managing editor",
      description: "Runs the newsroom. Quennell meant to take his puzzle to the Morning Star in March for twice the money.",
      statement: {
        text: "I had supper with Ed at the Press Club from a quarter past six to seven, and walked him back to the door of the puzzle room.",
        isLie: false,
      },
    },
    {
      id: "sprague",
      name: "Orville Sprague",
      role: "The prize solver",
      description: "A retired bookkeeper who swears he sent in a perfect grid in December. Quennell ruled it late and kept the thousand in the pot.",
      statement: {
        text: "I never came near the Courier on Friday. I put my complaint in the mail, like a gentleman.",
        isLie: true,
        truthOptions: [
          "He signed in at the front desk at twenty to seven to see the puzzle room",
          "He waited in the lobby all evening for Mr. Quigley",
          "He was down in the composing room with Mr. Pinsky",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "samperi",
      name: "Nino Samperi",
      role: "The composing room foreman",
      description: "Sets the puzzle in type every Friday night. Quennell had his brother thrown out of the proofroom for one misprinted clue.",
      statement: {
        text: "Mr. Pinsky dropped the proofs on my stone at a quarter past six and went off. I stood at that stone with three compositors all evening, and he came back for the pull at a quarter past seven.",
        isLie: false,
      },
    },
    {
      id: "spadaro",
      name: "Dinny Spadaro",
      role: "The copy boy",
      description: "Sixteen. Fills the pencil cups and runs copy. Quennell boxed his ears in front of the whole city room last week over a cold coffee.",
      statement: {
        text: "At six I put a dozen fresh pencils in Mr. Quennell’s cup, sharpened on the crank. Then I was in the wire room till nine.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "answers", text: "To hide the sold answers" },
    { id: "grids", text: "Revenge for her stolen grids" },
    { id: "rival", text: "To keep the puzzle from the Morning Star" },
    { id: "prize", text: "For the prize he was refused" },
    { id: "brother", text: "Revenge for his brother" },
    { id: "cuffing", text: "Revenge for a public cuffing" },
  ],

  weapons: [
    { id: "pencils", name: "Strychnine on his pencils", detail: "His pencil cup" },
    { id: "coffee", name: "A poisoned coffee", detail: "Lunch cart" },
    { id: "spike", name: "A copy spike", detail: "Night desk" },
    { id: "slug", name: "A lead slug", detail: "Composing room" },
    { id: "shears", name: "Paste-up shears", detail: "Copy desk" },
    { id: "dictionary", name: "An unabridged dictionary", detail: "Reference shelf" },
  ],

  clues: [
    "The coroner: strychnine, taken by mouth within the hour before he died. No wound and no blow.",
    "His coffee cup is clean. Every pencil in his cup has strychnine dried on its point, where he wet it on his tongue.",
    "The poisoned pencils were sharpened with a penknife, not on the crank. They went into his cup while he was at supper, between a quarter past six and seven.",
    "The copy boy’s twelve crank-sharpened pencils turned up in the composing room’s hellbox, among the broken type.",
  ],

  photo: { caption: "The Courier city room, fourth floor", scene: "office" },

  // Quennell's code is penciled in the margin of the classifieds. The visitors' slip catches the liar.
  evidence: [
    { id: "visitors", kind: "slip", label: "Courier Front Desk · Visitors", note: "Fri. Jan. 23. 6:40 p.m., O. Sprague, to see the Puzzle Dept. Out at 6:55." },
    { id: "classified", kind: "classified", label: "Courier Classifieds · Personal", note: "SURE WINNERS. Sunday $1,000 crossword, every answer, Friday night. $50 cash. Write Box 212." },
    { id: "memo", kind: "letter", label: "Memo from the puzzle room", note: "Carleton: someone is selling the prize answers. I’ll know who by Monday. Not a word to anyone. E.Q." },
  ],

  cipher: {
    hiddenOn: "evidence:classified",
    plaintext: "THE ANSWERS LEAVE THIS ROOM ON FRIDAY NIGHTS, IN THE PROOF ENVELOPE.",
    shift: 18,
    keepWords: ["ANSWERS"],
    doodle: "pen",
  },

  solution: { suspectId: "pinsky", motiveId: "answers", weaponId: "pencils" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Every Friday night Hyman Pinsky carried the prize proofs to the composing room, and every Friday night he " +
        "copied the answers on the way and sold them through Box 212. Edwin Quennell had worked it out. At a quarter " +
        "past six Pinsky left the proofs on the stone, went back up to the empty puzzle room, and swapped the copy " +
        "boy’s pencils for a dozen of his own, sharpened with a penknife and dipped in strychnine. When he went down for " +
        "the pull, he dropped the clean ones in the hellbox.",
      saved:
        "Orville Sprague’s lie hid nothing worse than a quarter of an hour of shouting at an empty desk. The prize " +
        "puzzle runs on Sunday, and this time nobody knows the answers.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the assistant, Hyman Pinsky, before Quennell could prove he was selling the answers. He swapped the " +
        "editor’s pencils for poisoned ones and let the old man’s habit finish the job.",
      cost:
        "The police held Orville Sprague for a week on the strength of his lie. Hyman Pinsky set the Sunday puzzle " +
        "for the next twenty years, and the Box 212 ad ran every Friday.",
    },
  },

  shareLine: "Fill in every square before you sign it.",
};
