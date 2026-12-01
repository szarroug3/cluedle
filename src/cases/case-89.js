// Case 89: The Towline. Drafted by Claude; edit freely.

export default {
  id: "towline",
  title: "The Towline",

  clipping: {
    masthead: "The Riverside Courier",
    headline: "Tugboat Captain Found Drowned Beside His Own Boat",
    dateline: "RIVERSIDE, Jan. 20, 1948",
    body:
      "Capt. Hezekiah Oldham, 64, master and owner of the harbor tug Annie Oldham, was found floating between his " +
      "boat and the Coal Street pier at daybreak Tuesday, in water skinned with ice.\n" +
      "For twenty-three years the Annie has nosed the grain ships in and out of Riverside harbor, and her captain has " +
      "never missed a tide. He lived aboard, and every night at midnight he went aft to the galley for his last cup " +
      "of coffee.\n" +
      "Police first took it for a slip on the icy deck. The coroner has asked them to look again.",
  },

  // Every witness is a suspect, so each statement lives on its suspect's card. Exactly one lies.
  suspects: [
    {
      id: "seth",
      name: "Seth Oldham",
      role: "The mate",
      description: "The captain’s son, forty years old and still mate. The old man swore he’d never hand over the wheel while he could stand at it.",
      statement: {
        text: "I turned in at ten in the forecastle. I heard Pa go aft to the galley for his coffee about midnight, same as every night.",
        isLie: false,
      },
    },
    {
      id: "murtagh",
      name: "Absalom Murtagh",
      role: "The engineer",
      description: "Lame in the left leg since a boiler burst in 1938. At Wednesday’s Coast Guard hearing on December’s boiler casualty, it is his word against the captain’s.",
      statement: {
        text: "The fireman went ashore at eleven, so I kept steam up for the morning tow myself. I never went to bed.",
        isLie: false,
      },
    },
    {
      id: "olshansky",
      name: "Dmitri Olshansky",
      role: "The fireman",
      description: "Shovels the Annie’s coal and loses his pay at dice. The captain holds $200 of his IOUs against his wages.",
      statement: {
        text: "I fired the boiler all night, every half hour, and never left the fire room.",
        isLie: true,
        truthOptions: [
          "He was shooting dice at the Sailors’ Rest",
          "He was in the galley with the captain",
          "He was asleep in the forecastle",
        ],
        truthIndex: 0,
      },
    },
    {
      id: "mudd",
      name: "Ferdie Mudd",
      role: "The cook",
      description: "Has cooked aboard the Annie since the war. The captain owes him eleven weeks’ wages and laughs when he asks.",
      statement: {
        text: "I filled the washtub with hot water at eleven to soak the pots and turned in. I sleep like the dead.",
        isLie: false,
      },
    },
    {
      id: "lomasney",
      name: "Capt. Ransom Lomasney",
      role: "The rival",
      description: "Runs two tugs out of the next pier. Oldham has beaten him to the grain-ship towing three winters running.",
      statement: {
        text: "I was aboard my own tug at the next pier, playing cribbage with my mate till one. Ask him.",
        isLie: false,
      },
    },
    {
      id: "loretta",
      name: "Loretta Oldham",
      role: "The daughter",
      description: "Keeps house for her father ashore. He has forbidden her to marry a deckhand off the Lomasney tugs.",
      statement: {
        text: "I brought Pa his supper at seven and went home at eight. He said Wednesday’s hearing could go hang.",
        isLie: false,
      },
    },
  ],

  motives: [
    { id: "command", text: "For his own command" },
    { id: "license", text: "To keep his license" },
    { id: "ious", text: "To wipe out his IOUs" },
    { id: "wages", text: "To collect his back pay" },
    { id: "towing", text: "For the grain-ship towing" },
    { id: "sweetheart", text: "To marry her deckhand" },
  ],

  weapons: [
    { id: "washtub", name: "A galley washtub", detail: "Galley" },
    { id: "fire-bucket", name: "A fire bucket", detail: "Deckhouse" },
    { id: "heaving-line", name: "A heaving line", detail: "Afterdeck" },
    { id: "shovel", name: "A coal shovel", detail: "Fire room" },
    { id: "fire-axe", name: "A fire axe", detail: "Wheelhouse" },
    { id: "boathook", name: "A boathook", detail: "Rail" },
  ],

  clues: [
    "The coroner: hardly a mark on him but four finger bruises at the back of his neck, where a strong hand held him down.",
    "His lungs held fresh water, warm and soapy. He drowned aboard, not in the cold salt harbor he was found in.",
    "Coal dust floats on the galley washtub, and there is a sooty handprint on its rim. The killer came straight up from the fire room.",
    "The pier watchman: at half past midnight a man on the Annie’s afterdeck rolled something heavy over the side, then went below dragging his left leg.",
  ],

  photo: { caption: "The tug Annie Oldham at the Coal Street pier", scene: "harbor" },

  // The captain penciled his code on the back of the photo. The tavern matchbook catches the liar.
  evidence: [
    { id: "matchbook", kind: "matchbook", label: "Sailors’ Rest Tavern, Coal Street", note: "Inside, in pencil: “Olshansky owes $14, dice. 12:15 a.m.”" },
    { id: "hearing", kind: "letter", label: "U.S. Coast Guard · Marine Inspection", note: "Hearing on the boiler casualty aboard the tug Annie Oldham, Wednesday, Jan. 21, 10 a.m. Master and engineer to appear." },
    { id: "wages", kind: "ledger", label: "Tug Annie Oldham · Wages owing", note: "F. Mudd, cook, eleven weeks. D. Olshansky, fireman, nothing, against his IOUs." },
  ],

  cipher: {
    hiddenOn: "photo",
    plaintext: "WEDNESDAY I TELL THE HEARING THE BOILER WAS NEVER MY ORDER. LET THE ENGINE ROOM TAKE IT.",
    shift: 23,
    keepWords: ["HEARING"],
    doodle: "anchor",
  },

  solution: { suspectId: "murtagh", motiveId: "license", weaponId: "washtub" },

  endings: {
    closed: {
      headline: "Case Closed",
      text:
        "Captain Oldham meant to swear at Wednesday’s hearing that December’s boiler casualty was his engineer’s " +
        "fault, and Absalom Murtagh would never have stood in an engine room again. With the fireman ashore, Murtagh " +
        "came up from the fire room at midnight, found the captain at the galley washtub, and held his head under. " +
        "Then he rolled him over the side and limped back below to keep steam for the morning tow.",
      saved:
        "Dmitri Olshansky’s lie hid nothing worse than a dice game at the Sailors’ Rest. Seth Oldham takes the Annie out " +
        "on the morning tide, master at last.",
    },
    cold: {
      headline: "Gone Cold",
      text:
        "It was Absalom Murtagh, the engineer, saving his license. He drowned the captain in the galley washtub and " +
        "rolled him over the side to look like a slip on the ice.",
      cost:
        "Police took the fireman who lied about his night. The hearing heard only the engineer, and Murtagh kept his " +
        "papers.",
    },
  },

  shareLine: "The harbor keeps what it’s given.",
};
