// Case 92: The Winter Épée. Drafted by Claude; edit freely.

export default {
  id: "winter-epee",
  title: "The Winter Épée",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Fencing Champion Dies on the Piste in Title Bout",
    dateline: "RIVERSIDE, Jan. 23, 1948",
    body:
      "Stellan Rydberg, 44, seven times winner of the Winter Épée at the Riverside Fencing Club, collapsed and died " +
      "on the club’s piste tonight at the first touch of the final, before a gallery of members and guests.\n" +
      "Épée is fenced with a blunted point, a little steel crown that scores a touch but cannot break the skin. His " +
      "opponent, Adrian Saltonstall, 23, threw down his blade when Rydberg fell and had to be led from the floor.\n" +
      "The final closed a field of 17 fencers. Mr. Rydberg was also the club’s treasurer. Police have locked the " +
      "club armory and would not say how he died.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "saltonstall",
      name: "Adrian Saltonstall",
      role: "The challenger",
      description: "The best young épée in the state. Rydberg called him a boy with a fast hand and no head, and beat him every winter.",
      statement: {
        text: "Before the final I tested my own point at the armory door, with the weight. It held as it should.",
        isLie: true,
        truthOptions: [
          "He was in the Rathskeller bar till two minutes to nine and took his blade untested",
          "He tested Mr. Rydberg’s blade, not his own",
          "He handed his blade to the armorer to test",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "pengelly",
      name: "Verity Pengelly",
      role: "The club secretary",
      description: "Keeps the books, the membership rolls and a key to every door in the club. Rydberg, as treasurer, called an audit of the dues for Saturday.",
      statement: {
        text: "From eight o’clock I sat at the score table, and I never left it until the final.",
        isLie: false,
      },
    },
    {
      id: "rabinet",
      name: "Ignace Rabinet",
      role: "The fencing master",
      description: "Has taught at the club since 1931. Rydberg owns the building, and has sold it to a bank, lease and all.",
      statement: {
        text: "From six until the final I gave lessons on the main floor to the junior class. Thirty boys and their mothers watched me.",
        isLie: false,
      },
    },
    {
      id: "pascoe",
      name: "Ferdy Pascoe",
      role: "The armorer",
      description: "Mends the blades, wires and masks. Rydberg told the committee to buy épées ready-made and let Pascoe go in February.",
      statement: {
        text: "I locked the armory at six with every blade passed and tagged, and went to supper at the Automat. At a quarter to nine I found it locked as I’d left it.",
        isLie: false,
      },
    },
    {
      id: "prather",
      name: "Col. Royden Prather",
      role: "The director",
      description: "Presides over every bout from the director’s chair. Rydberg held three thousand dollars of his card debts.",
      statement: {
        text: "Both blades carried the armorer’s tag, so I didn’t test them again. I called them on guard at nine sharp.",
        isLie: false,
      },
    },
    {
      id: "quarrington",
      name: "Cressida Quarrington",
      role: "The ladies’ foil champion",
      description: "Was to marry Rydberg in June. He broke it off at the New Year’s dance, in front of the whole club.",
      statement: {
        text: "I was in the ladies’ dressing room with the foil team from eight until the final. We came out together to watch.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "title", text: "To take his title" },
    { id: "dues", text: "To hide the missing dues" },
    { id: "salle", text: "To keep the salle open" },
    { id: "job", text: "To keep his job" },
    { id: "markers", text: "To tear up his markers" },
    { id: "jilted", text: "Revenge for a broken engagement" },
  ],

  weapons: [
    { id: "epee", name: "A sharpened épée", detail: "Armory rack" },
    { id: "foil", name: "A broken foil", detail: "Practice floor" },
    { id: "sabre", name: "A cavalry sabre", detail: "Trophy wall" },
    { id: "dagger", name: "A parrying dagger", detail: "Master’s office" },
    { id: "club", name: "An Indian club", detail: "Gymnasium" },
    { id: "file", name: "A blade file", detail: "Armorer’s bench" },
  ],

  clues: [
    "The coroner: one thrust under the left arm, a hand deep into the heart, from a long, narrow blade with three sides.",
    "Mr. Saltonstall’s épée had its steel crown pulled off and its tip ground to a needle on the armory’s emery wheel, then capped with black tape to pass for a point.",
    "The armory was locked from six until a quarter to nine. Three keys open it: the armorer’s, the master’s and the club secretary’s.",
    "A grey cardigan hangs on the score-table chair. Its sleeve is peppered with tiny burns, the kind an emery wheel’s sparks leave.",
  ],

  photo: { caption: "The Winter Épée final, Riverside Fencing Club", scene: "ring" },

  // Rydberg penciled his code on the back of the final's photo. The bar check catches the liar.
  evidence: [
    { id: "bar-check", kind: "receipt", label: "The Rathskeller · Bar Check", note: "Jan. 23. Three ryes, one beer. Paid 8:58 p.m. Signed A. Saltonstall." },
    { id: "dues", kind: "ledger", label: "Riverside Fencing Club · Dues", note: "January dues collected, $412. Deposited at the bank, $112. Entered by V.P." },
    { id: "ring-note", kind: "letter", label: "Note on club paper", note: "Stellan, keep your ring. You’ll be sorry you did it in front of everyone. C." },
  ],

  cipher: {
    hiddenOn: "photo",
    plaintext: "THE DUES DO NOT ADD UP. SAY NOTHING TONIGHT; SATURDAY WE AUDIT.",
    shift: 17,
    keepWords: ["AUDIT"],
    doodle: "mask",
  },

  solution: { suspectId: "pengelly", motiveId: "dues", weaponId: "epee" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Three hundred dollars of the club’s dues had gone into Verity Pengelly’s pocketbook, and Stellan Rydberg " +
        "had called the audit for Saturday. At half past six, with the armorer at supper and the master on the floor, " +
        "she let herself into the armory with her key, pulled the crown off Adrian Saltonstall’s épée, ground the tip " +
        "to a needle and taped it over. Then she took her seat at the score table and watched the boy do it for her. " +
        "The sparks had burned her sleeve.",
      saved:
        "Adrian Saltonstall’s lie hid three ryes at the Rathskeller, not a murder. He never fences again, but he " +
        "walks out of the station a free man.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the secretary, Verity Pengelly, before the audit could find the missing dues. She ground the " +
        "challenger’s point to a needle in the locked armory and let him run the champion through.",
      cost:
        "Adrian Saltonstall went to trial for manslaughter. The club voted Verity Pengelly a gold pin for her " +
        "years of service.",
    },
  },

  shareLine: "Test every point before the bout.",
};
