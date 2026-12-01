// Case 83: The Devil’s Entrance. Drafted by Claude; edit freely.

export default {
  id: "devils-entrance",
  title: "The Devil’s Entrance",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Puppet Master Strangled Above His Own Stage",
    dateline: "RIVERSIDE, Jan. 14, 1949",
    body:
      "Casimir Hrabal, 61, master of the Hrabal Marionette Theatre on Linden Street, was found strangled on the " +
      "puppeteers’ bridge last night, high above his own stage, in the third act of Faust.\n" +
      "For fifteen years the company has played its Faust every January, with marionettes two feet tall that Hrabal " +
      "carved himself. The puppeteers work from a narrow bridge above the scenery, out of sight, while their figures " +
      "play below.\n" +
      "When the Devil makes his entrance the stage goes red. Last night the red light came up, Mephisto stepped out, " +
      "and then crumpled to the boards. The children in the house laughed. Then the curtain came down.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "zdenka",
      name: "Zdenka Hrabal",
      role: "The wife",
      description: "Works Wagner, the student, from the bridge, and speaks every woman’s part. Knows her husband has been keeping company with the costumer.",
      statement: {
        text: "I worked Wagner beside Pavel all through the third act. Our two were kneeling in prayer when the red came up.",
        isLie: false,
      },
    },
    {
      id: "kovar",
      name: "Pavel Kovar",
      role: "The partner",
      description: "Came over from Prague with Hrabal in 1938 and has worked Faust from the bridge ever since. This season his name came off the posters.",
      statement: {
        text: "Faust was on his knees at center stage for the whole red-light scene. Casimir was two arms’ lengths from me, and I never took my eyes off my puppet.",
        isLie: false,
      },
    },
    {
      id: "kearns",
      name: "Franz Kearns",
      role: "The apprentice",
      description: "Twenty-two. Works Gretchen from the bridge and carves in the shop downstairs. Hrabal took him on at sixteen and taught him every cut.",
      statement: {
        text: "Gretchen goes off before the Devil comes on. I hung her on her hook and stood by for my next cue.",
        isLie: false,
      },
    },
    {
      id: "jirasek",
      name: "Ludmila Jirasek",
      role: "The costumer",
      description: "Sews every costume and stands on the bridge for the quick changes. Hrabal promised to marry her when the divorce came through, and it never did.",
      statement: {
        text: "I stood at the far end of the bridge with Mephisto’s second cloak over my arm. In the red light I could not see past my own hand.",
        isLie: false,
      },
    },
    {
      id: "hurst",
      name: "Cornelia Hurst",
      role: "The pianist",
      description: "Plays the pit piano. Hrabal kept letters she once wrote to a married man, and lent her money against them.",
      statement: {
        text: "I played the Devil’s music from the pit, as written. When Mephisto fell I stopped, and the house laughed.",
        isLie: false,
      },
    },
    {
      id: "ives",
      name: "Bartley Ives",
      role: "The impresario",
      description: "Booked the company a forty-city tour for the spring. Hrabal refused to sign on Monday, and Ives has already paid for the theaters.",
      statement: {
        text: "I watched the whole performance standing at the back of the house. I never left the theater.",
        isLie: true,
        truthOptions: [
          "He was at the telegraph office, cancelling the tour",
          "He was up on the bridge with Mr. Hrabal",
          "He was in the pit, beside the piano",
        ],
        truthIndex: 0,
      },
    },
  ],

  motives: [
    { id: "affair", text: "Revenge for his affair" },
    { id: "credit", text: "Revenge for his lost credit" },
    { id: "forgery", text: "To hide his forgeries" },
    { id: "promise", text: "Revenge for a broken promise" },
    { id: "letters", text: "To get back her letters" },
    { id: "tour", text: "To save his tour" },
  ],

  weapons: [
    { id: "string", name: "Black linen string", detail: "Stringing table" },
    { id: "control", name: "A marionette control", detail: "The bridge" },
    { id: "gouge", name: "A carving gouge", detail: "Carving shop" },
    { id: "laudanum", name: "Laudanum in his tea", detail: "Dressing room" },
    { id: "counterweight", name: "A counterweight", detail: "Fly gallery" },
    { id: "rail", name: "A sawn bridge rail", detail: "Bridge rail" },
  ],

  clues: [
    "The coroner: strangled from behind with a thin cord that cut deep. Not a rope, and not hands. No drug in him and no blow.",
    "The cord is the black linen the company strings its puppets with, cut from the spool on the bridge. The pit and the house are a storey below; only those who work the bridge could reach him.",
    "Through the whole red-light scene, Faust and Wagner knelt side by side in prayer and never stopped moving. The house was watching them.",
    "Caught in the knot: curls of fresh pear wood. Hrabal carved only in lime wood; the one bench in the shop that works pear belongs to his apprentice.",
  ],

  photo: { caption: "The Hrabal Marionette Theatre, Linden Street", scene: "theater" },

  // Hrabal wrote his code on the evening's program. The telegram catches the impresario's lie.
  evidence: [
    { id: "program", kind: "card", label: "Hrabal Marionette Theatre · Faust", note: "Act III, The Devil’s Entrance, 8:40. Mephisto, C. Hrabal. Faust, P. Kovar. Wagner, Z. Hrabal. Gretchen, F. Kearns." },
    { id: "wire", kind: "telegram", label: "Western Union · Linden St., filed 8:40 p.m.", note: "CANCEL ALL SPRING DATES STOP HRABAL WILL NOT SIGN STOP IVES" },
    { id: "dealer", kind: "letter", label: "Stern & Vail, Antiques, Chicago", note: "Returning the old Prague Kaspar bought from your shop in November. Our man says the wood is not a year old. We want our $300." },
  ],

  cipher: {
    hiddenOn: "evidence:program",
    plaintext: "THE DEALER’S KASPAR IS NEW PEAR WOOD. I CARVED ONLY ONE, AND HE HANGS IN MY SHOP.",
    shift: 15,
    keepWords: ["KASPAR"],
    doodle: "mask",
  },

  solution: { suspectId: "kearns", motiveId: "forgery", weaponId: "string" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "In November Franz Kearns sold a Chicago dealer a Kaspar puppet as Hrabal’s old Prague work, carved new from " +
        "pear wood at his own bench. This week the dealer sent it back. In the third act Kearns hung Gretchen on her " +
        "hook, cut a length of black linen from the bridge spool, and waited for the red light. While the whole house " +
        "watched Faust and Wagner pray, he strangled his master behind the scenery, with pear shavings from his own " +
        "bench still on his sleeves.",
      saved:
        "Bartley Ives was at the telegraph office cancelling the tour when he said he was at the back of the house. " +
        "The company plays Faust again in February, with Pavel Kovar’s name back on the posters.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the apprentice, Franz Kearns, hiding his forged puppets. In the red light of the Devil’s entrance he " +
        "strangled his master on the bridge with the company’s own string.",
      cost:
        "Police held the impresario over his lie. Kearns took over the carving shop and sold three more “old " +
        "Hrabals” before spring.",
    },
  },

  shareLine: "Watch the hands you can’t see.",
};
