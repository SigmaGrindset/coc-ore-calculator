
export function getImagePath(type: "hero" | "equipment", name: string) {
  let path = "/"

  if (type === "hero") path = path.concat("heroes/")
  else if (type === "equipment") path = path.concat("equipments/")

  path = path.concat(name.split(" ").join("_")).concat(".png")
  return path
}



export const allHeroEquipments = {
  "Barbarian King": [
    { name: "Barbarian Puppet", maxLevel: 18 },
    { name: "Rage Vial", maxLevel: 18 },
    { name: "Earthquake Boots", maxLevel: 18 },
    { name: "Vampstache", maxLevel: 18 },
    { name: "Giant Gauntlet", maxLevel: 27 },
    { name: "Spiky Ball", maxLevel: 27 },
    { name: "Snake Bracelet", maxLevel: 27 }
  ],
  "Archer Queen": [
    { name: "Archer Puppet", maxLevel: 18 },
    { name: "Invisibility Vial", maxLevel: 18 },
    { name: "Giant Arrow", maxLevel: 18 },
    { name: "Healer Puppet", maxLevel: 18 },
    { name: "Frozen Arrow", maxLevel: 27 },
    { name: "Magic Mirror", maxLevel: 27 },
    { name: "Action Figure", maxLevel: 27 }
  ],
  "Minion Prince": [
    { name: "Henchmen Puppet", maxLevel: 18 },
    { name: "Dark Orb", maxLevel: 18 },
    { name: "Metal Pants", maxLevel: 18 },
    { name: "Noble Iron", maxLevel: 18 },
    { name: "Dark Crown", maxLevel: 27 }
  ],
  "Grand Warden": [
    { name: "Eternal Tome", maxLevel: 18 },
    { name: "Life Gem", maxLevel: 18 },
    { name: "Rage Gem", maxLevel: 18 },
    { name: "Healing Tome", maxLevel: 18 },
    { name: "Fireball", maxLevel: 27 },
    { name: "Lavaloon Puppet", maxLevel: 27 },
    { name: "Heroic Torch", maxLevel: 27 }
  ],
  "Royal Champion": [
    { name: "Royal Gem", maxLevel: 18 },
    { name: "Seeking Shield", maxLevel: 18 },
    { name: "Hog Rider Puppet", maxLevel: 18 },
    { name: "Haste Vial", maxLevel: 18 },
    { name: "Rocket Spear", maxLevel: 27 },
    { name: "Electro Boots", maxLevel: 27 }
  ]
};


export const oreLeagues = {
  "Bronze III": { shiny: 125, glowy: 6 },
  "Bronze II": { shiny: 175, glowy: 7 },
  "Bronze I": { shiny: 175, glowy: 8 },
  "Silver III": { shiny: 200, glowy: 9 },
  "Silver II": { shiny: 250, glowy: 10 },
  "Silver I": { shiny: 275, glowy: 11 },
  "Gold III": { shiny: 300, glowy: 12 },
  "Gold II": { shiny: 325, glowy: 14 },
  "Gold I": { shiny: 350, glowy: 16 },
  "Crystal III": { shiny: 375, glowy: 18 },
  "Crystal II": { shiny: 400, glowy: 20 },
  "Crystal I": { shiny: 425, glowy: 22 },
  "Master III": { shiny: 450, glowy: 24 },
  "Master II": { shiny: 500, glowy: 26 },
  "Master I": { shiny: 525, glowy: 28 },
  "Champion III": { shiny: 550, glowy: 30 },
  "Champion II": { shiny: 625, glowy: 34 },
  "Champion I": { shiny: 700, glowy: 38 },
  "Titan III": { shiny: 775, glowy: 42 },
  "Titan II": { shiny: 850, glowy: 46 },
  "Titan I": { shiny: 925, glowy: 50 },
  "Legend": { shiny: 1000, glowy: 54 }
}

export const oreWarAttack = [
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 0, glowy: 0, starry: 0 },
  { shiny: 380, glowy: 15, starry: 0 },
  { shiny: 410, glowy: 18, starry: 0 },
  { shiny: 460, glowy: 21, starry: 3 },
  { shiny: 560, glowy: 24, starry: 3 },
  { shiny: 610, glowy: 27, starry: 4 },
  { shiny: 710, glowy: 30, starry: 4 },
  { shiny: 810, glowy: 33, starry: 4 },
  { shiny: 960, glowy: 36, starry: 5 },
  { shiny: 1110, glowy: 39, starry: 6 },
  { shiny: 1110, glowy: 39, starry: 6 }
];


export const upgradeCosts = {
  "epic": [
    { shiny: 120, glowy: 0, starry: 0 },   // Level 2
    { shiny: 240, glowy: 20, starry: 0 },  // Level 3
    { shiny: 400, glowy: 0, starry: 0 },   // Level 4
    { shiny: 600, glowy: 0, starry: 0 },   // Level 5
    { shiny: 840, glowy: 100, starry: 0 }, // Level 6
    { shiny: 1120, glowy: 0, starry: 0 },  // Level 7
    { shiny: 1440, glowy: 0, starry: 0 },  // Level 8
    { shiny: 1800, glowy: 200, starry: 10 }, // Level 9
    { shiny: 1900, glowy: 0, starry: 0 },  // Level 10
    { shiny: 2000, glowy: 0, starry: 0 },  // Level 11
    { shiny: 2100, glowy: 400, starry: 20 }, // Level 12
    { shiny: 2200, glowy: 0, starry: 0 },  // Level 13
    { shiny: 2300, glowy: 0, starry: 0 },  // Level 14
    { shiny: 2400, glowy: 600, starry: 30 }, // Level 15
    { shiny: 2500, glowy: 0, starry: 0 },  // Level 16
    { shiny: 2600, glowy: 0, starry: 0 },  // Level 17
    { shiny: 2700, glowy: 600, starry: 50 }, // Level 18
    { shiny: 2800, glowy: 0, starry: 0 },  // Level 19
    { shiny: 2900, glowy: 0, starry: 0 },  // Level 20
    { shiny: 3000, glowy: 600, starry: 100 }, // Level 21
    { shiny: 3100, glowy: 0, starry: 0 },  // Level 22
    { shiny: 3200, glowy: 0, starry: 0 },  // Level 23
    { shiny: 3300, glowy: 600, starry: 120 }, // Level 24
    { shiny: 3400, glowy: 0, starry: 0 },  // Level 25
    { shiny: 3500, glowy: 0, starry: 0 },  // Level 26
    { shiny: 3600, glowy: 600, starry: 150 }  // Level 27
  ],
  "common": [
    { shiny: 120, glowy: 0, starry: 0 },   // Level 2
    { shiny: 240, glowy: 20, starry: 0 },  // Level 3
    { shiny: 400, glowy: 0, starry: 0 },   // Level 4
    { shiny: 600, glowy: 0, starry: 0 },   // Level 5
    { shiny: 840, glowy: 100, starry: 0 }, // Level 6
    { shiny: 1120, glowy: 0, starry: 0 },  // Level 7
    { shiny: 1440, glowy: 0, starry: 0 },  // Level 8
    { shiny: 1800, glowy: 200, starry: 0 }, // Level 9
    { shiny: 1900, glowy: 0, starry: 0 },  // Level 10
    { shiny: 2000, glowy: 0, starry: 0 },  // Level 11
    { shiny: 2100, glowy: 400, starry: 0 }, // Level 12
    { shiny: 2200, glowy: 0, starry: 0 },  // Level 13
    { shiny: 2300, glowy: 0, starry: 0 },  // Level 14
    { shiny: 2400, glowy: 600, starry: 0 }, // Level 15
    { shiny: 2500, glowy: 0, starry: 0 },  // Level 16
    { shiny: 2600, glowy: 0, starry: 0 },  // Level 17
    { shiny: 2700, glowy: 600, starry: 0 } // Level 18
  ]
}
