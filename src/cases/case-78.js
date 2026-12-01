// Case 78: The Proofing Room. Drafted by Claude; edit freely.

export default {
  id: "proofing-room",
  title: "The Proofing Room",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Rye King Found Strangled in His Own Flour Loft",
    dateline: "RIVERSIDE, Jan. 9, 1948",
    body:
      "Wenzel Dombek, 66, whose rye bread has gone out to the East Side every morning since 1911, was found strangled " +
      "in the flour loft above his Mill Street bakery early today, while his night shift baked around him.\n" +
      "Dombek’s rye is raised on a sour, the bakers’ word for a living starter, that his father carried from Kraków " +
      "in 1888 and fed every night since. It keeps in a stone crock in the bakery cooler, and Dombek let no one else " +
      "feed it.\n" +
      "The dough is mixed at eleven, the oven fired at half past one, and the wagons roll at five. This morning they " +
      "rolled at five as always. The driver had found the old man in the loft half an hour before.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "gorecki",
      name: "Bogdan Gorecki",
      role: "The oven man",
      description: "Has fired Dombek’s oven for twenty years, in wooden clogs like every baker on the floor. Golden Crust Baking offered him double wages in December; he says he turned them down.",
      statement: {
        text: "I fired the oven at half past one, same as every night, and I was at its mouth when the loaves went in at three.",
        isLie: false,
      },
    },
    {
      id: "dudek",
      name: "Feliks Dudek",
      role: "The mixer",
      description: "Mixes the rye in the big trough and works the bench in clogs. Dombek blacklisted him with every bakery in town after the strike of ’46 and only took him back at half pay.",
      statement: {
        text: "From one o’clock till two I was out in the yard with the driver, loading yesterday’s stale bread on the wagon.",
        isLie: false,
      },
    },
    {
      id: "galligan",
      name: "Patsy Galligan",
      role: "The wagon driver",
      description: "Drives the five o’clock round in rubber boots behind an old mare named Molly. Dombek meant to sell Molly to the knacker on Friday and buy a truck.",
      statement: {
        text: "I loaded the stale bread with Dudek from one till two. At half past four I went up to the loft for empty sacks and found the boss.",
        isLie: false,
      },
    },
    {
      id: "jerzy",
      name: "Jerzy Dombek",
      role: "The son",
      description: "Wants to sell the bakery to Golden Crust and move to Florida. His father said the bakery would be sold over his dead body.",
      statement: {
        text: "I was home in bed by eleven. I didn’t hear a thing till the police knocked.",
        isLie: true,
        truthOptions: [
          "He was drinking with the Golden Crust man at the Hotel Royale bar",
          "He was in the bakery cooler",
          "He was up in the flour loft with his father",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "ebersole",
      name: "Miss Verbena Ebersole",
      role: "The bookkeeper",
      description: "Has kept Dombek’s books for fifteen years. He promised to marry her when his wife died, and then he didn’t.",
      statement: {
        text: "I closed the books at six and went home to my mother. Thursday Mr. Dombek told me the old crock was gone from the cooler, and he meant to call the police.",
        isLie: false,
      },
    },
    {
      id: "edlund",
      name: "Sherwin Edlund",
      role: "The Golden Crust man",
      description: "Buys up neighborhood bakeries for Golden Crust Baking. Dombek threw him out of the shop twice, the second time by the collar.",
      statement: {
        text: "I bought young Dombek drinks at the Hotel Royale bar until nearly two. He wanted my company’s price for the bakery.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "starter", text: "To hide the stolen starter" },
    { id: "blacklist", text: "Revenge for the strike blacklist" },
    { id: "horse", text: "To save his horse" },
    { id: "sale", text: "To sell the bakery" },
    { id: "promise", text: "Revenge for a broken promise" },
    { id: "buyout", text: "To buy the bakery cheap" },
  ],

  weapons: [
    { id: "cutting-wire", name: "A dough-cutting wire", detail: "Rye bench" },
    { id: "twine", name: "Sack twine", detail: "Flour loft" },
    { id: "apron-string", name: "An apron string", detail: "Apron hooks" },
    { id: "peel", name: "An oven peel", detail: "Oven mouth" },
    { id: "scraper", name: "An iron bench scraper", detail: "Mixing trough" },
    { id: "rolling-pin", name: "A rolling pin", detail: "Pastry table" },
  ],

  clues: [
    "The coroner: strangled from behind with a cord, between half past one and two. There was no blow.",
    "The mark on his throat is thin and cut the skin: a wire, not twine or cloth. The rye bench’s dough-cutting wire, wooden handles and all, turned up in the ash pit under the oven.",
    "The loft stair was swept at one. In the flour on the treads, before the driver’s boots at half past four, are the old man’s prints going up and one other set going up and down: a baker’s clogs.",
    "The watchman at the coal yard across the alley: the mixer and the driver were loading stale bread onto the wagon in the yard from one o’clock till two, and neither went inside.",
  ],

  photo: { caption: "Dombek’s Bakery, Mill Street, at the night bake", scene: "office" },

  // Dombek penciled his code on the cooler tag. The hotel bar check catches the liar.
  evidence: [
    { id: "bar-check", kind: "receipt", label: "Hotel Royale · Bar Check", note: "Four rye highballs, two club sandwiches. Closed 1:55 a.m. Signed S. Edlund, for Golden Crust. Guest: J. Dombek." },
    { id: "golden-crust", kind: "letter", label: "Golden Crust Baking Co. · Purchasing", note: "Dear Mr. Dombek, our offer for the Mill Street bakery stands, with or without your rye recipe. We expect to have the recipe in any case." },
    { id: "cooler-tag", kind: "tag", label: "Dombek’s Bakery · Cooler", note: "The Mother. Rye sour, 1888. Fed nightly by W. Dombek only. DO NOT MOVE." },
  ],

  cipher: {
    hiddenOn: "evidence:cooler-tag",
    plaintext: "THE MOTHER IS GONE FROM THE COOLER. ONLY A BAKER KNOWS HOW TO KEEP HER ALIVE. MONDAY THE POLICE.",
    shift: 5,
    keepWords: ["MOTHER"],
    doodle: "moon",
  },

  solution: { suspectId: "gorecki", motiveId: "starter", weaponId: "cutting-wire" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Bogdan Gorecki didn’t turn Golden Crust down. He sold them the Dombek sour, carried out of the cooler in its " +
        "stone crock, and only a baker would have known how to keep it alive on the way. When Wenzel Dombek found the " +
        "crock gone and talked of the police, Gorecki fired his oven at half past one, followed the old man up the " +
        "loft stair in his clogs, and strangled him with the cutting wire from the rye bench. Then he dropped the wire " +
        "in the ash pit and was back at the oven mouth when the loaves went in.",
      saved:
        "Jerzy Dombek admits he was drinking with the Golden Crust man, not asleep. The police bring the crock back " +
        "from the Golden Crust plant, Jerzy keeps the bakery after all, and Molly keeps the five o’clock round.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was the oven man, Bogdan Gorecki, hiding the starter he sold to Golden Crust. He followed the old man up " +
        "to the loft and strangled him with the dough-cutting wire.",
      cost:
        "The police took Feliks Dudek, the man with the blacklist and the clogs. Golden Crust sold Dombek’s rye in " +
        "every grocery in town by spring.",
    },
  },

  shareLine: "Bread rises. So do lies.",
};
