/**
 * Names with the drawing a person would expect. Written before the word list, so the picker is
 * tested on names it was not built from. `clean` are names people type; `messy` are file names.
 */
type Labels = Record<string, string>

export const CLEAN_FX: Labels = {
  'Wolf Howl': 'wolf', 'Thunder Crack': 'thunder', 'Horse Gallop': 'horse-gallop', 'Goblin Laugh': 'goblin',
  'Zombie Moan': 'zombie', 'Glass Shatter': 'glass-shatter', 'Coins Drop': 'coins', 'Footsteps on Gravel': 'steps-on-gravel',
  Heartbeat: 'heartbeat', Fireball: 'fireball', 'Door Slam': 'door-slam', Doorbell: 'doorbell', 'Crowd Cheer': 'cheer',
  Gunshot: 'revolver', 'Cannon Fire': 'cannon', 'Laser Blast': 'laser', 'Ship Horn': 'fog-horn', 'Baby Cry': 'baby-cry',
  'Cat Meow': 'cat', 'Rat Squeak': 'rat', 'Frost Nova': 'frost-nova', 'Drink Potion': 'potion-drink',
  'Crossbow Reload': 'crossbow', 'Barking Dogs': 'dog', Hounds: 'dog', 'Swords Clashing': 'parry', 'Level Up': 'level-up',
  'Dice Roll': 'dice', Lightsaber: 'energy-sword', 'Open Chest': 'chest', Seagulls: 'seagull', 'Bear Growl': 'bear',
  Warhorn: 'war-horn', 'Fire Breath Dragon': 'dragon', 'Ice Dragon Roar': 'dragon', 'Creaky Door': 'creaking-door',
  'Evil Laugh': 'evil-laugh', 'Witch Cackle': 'evil-laugh', 'Church Bells': 'church-bell', 'Clock Ticking': 'clock-tick',
  'Page Turn': 'page-turn', 'Pick Lock': 'lockpick', 'Rusty Chains': 'chain-rattle', 'Skeleton Rattle': 'skeleton',
  'Healing Spell': 'heal', Teleport: 'teleport', 'Magic Missile': 'arcane-blast', 'Lightning Bolt': 'lightning-strike',
  Explosion: 'fused-bomb', Applause: 'applause', 'Woman Screaming': 'scream', 'Sneeze': 'sneeze', 'Arrow Whoosh': 'arrow',
  'Axe Chop': 'axe', 'Chopping Wood': 'wood-chop', 'Shield Block': 'shield-block', 'Punch Impact': 'punch',
  'Bone Crack': 'bone-break', 'Body Falls': 'body-fall', 'Blood Splat': 'blood-splatter', 'Sharpening Sword': 'whetstone',
  'Draw Sword': 'draw-and-sheathe', 'Bow Release': 'bow-draw', Catapult: 'catapult', 'Musket Shot': 'musket',
  'Owl Hoot': 'owl', 'Crow Caw': 'crow', 'Eagle Screech': 'eagle', Rooster: 'rooster', 'Birds Chirping': 'songbird',
  'Snake Hiss': 'snake', 'Bees Buzzing': 'bee-swarm', Crickets: 'cricket', 'Frog Croak': 'frog', 'Whale Song': 'whale',
  'Troll Roar': 'troll', 'Giant Spider': 'giant-spider', 'Vampire Hiss': 'vampire', 'Ghost Wail': 'ghost',
  'Demon Growl': 'demon', 'Angel Choir': 'angel', 'Werewolf Transformation': 'werewolf', 'Slime Squelch': 'slime',
  'Kraken Attack': 'kraken', 'Treasure Pickup': 'pick-up', 'Coin Purse': 'coin-purse', 'Key in Lock': 'key',
  'Spike Trap': 'spike-trap', 'Stone Door Sliding': 'secret-wall', 'Portcullis Raising': 'portcullis',
  'Beer Mugs Clinking': 'mug-clink', 'Bubbling Cauldron': 'cauldron', 'Anvil Strike': 'anvil', 'Horse Cart': 'cart',
  'Rain on Window': 'rain', 'Wind Howling': 'howling-wind', 'Waves Crashing': 'wave', Waterfall: 'waterfall',
  'Water Drip': 'drip', 'Campfire Crackle': 'campfire', Earthquake: 'earthquake', 'Rockslide': 'landslide',
  'War Drums': 'war-drum', 'Lute Strum': 'lute', 'Harp Glissando': 'harp', 'Trumpet Fanfare': 'fanfare', 'Gong Hit': 'gong',
  'Tavern Crowd Murmur': 'murmur', 'Angry Mob': 'torch-mob', 'Soldiers Marching': 'army-march', 'Phone Ringing': 'phone-ring',
  'Police Siren': 'police-siren', 'Car Crash': 'car-crash', 'Train Whistle': 'steam-whistle', 'Helicopter Flyby': 'helicopter',
  'Robot Voice': 'robot-voice', 'Spaceship Landing': 'ship-fly-by', 'Sad Trombone': 'sad-trombone', Boing: 'boing',
  'Record Scratch': 'record-scratch', 'Jump Scare': 'jump-scare', 'Deep Rumble': 'rumble', Whoosh: 'whoosh', Riser: 'riser',
  'Error Beep': 'error', 'Button Click': 'click', 'Quest Complete': 'quest-complete', 'Game Over': 'game-over',
  'Running Footsteps': 'running', 'Splash into Water': 'splash', 'Snoring Dwarf': 'snore', 'Old Man Coughing': 'cough',
  'Whispering Voices': 'whisper', 'Monk Chant': 'chant', 'Glass Breaking': 'glass-shatter', 'Poison Gas': 'poison-cloud',
  'Critical Hit': 'critical-hit', 'Dispel Magic': 'dispel', 'Counterspell': 'counterspell', 'Raise Dead': 'necromancy',
}

export const MESSY_FX: Labels = {
  'SFX_wpn_sword_hit_03.wav': 'sword', 'draong_roar.ogg': 'dragon', 'dragon-studio-dragon-roar-364478': 'dragon',
  'musicholder-sword-sound-260274': 'sword', 'WolfHowl02_48k_stereo': 'wolf', 'freesound__door_creak_v2': 'creaking-door',
  'zapsplat_horror_scream_female_001': 'scream', 'MONSTER_GROWL_LOOP_FINAL': 'creature-growl', 'amb_rain_heavy_lp': 'rain',
  'ftstp_wood_01': 'steps-on-wood', 'UI_Click_07': 'click', 'mag_heal_cast_02': 'heal', 'thunderclap1': 'thunderclap',
  'swordfight-short': 'parry', 'Explosion (Large) [free]': 'fused-bomb', 'horse_whinny-96252': 'horse-neigh',
  'pixabay-glass-breaking-93803': 'glass-shatter', 'bloodSplatterHeavy': 'blood-splatter', 'chruch bell toll': 'church-bell',
  'skeltons rattle': 'skeleton', 'footstepsSnow_loop': 'steps-in-snow', 'epic-sword-slash-44khz': 'slice',
  'Mixkit-arrow-shot-through-air-2771': 'arrow', 'goblin_death_3': 'goblin', 'crossbowFire': 'crossbow',
  'teleprot spell': 'teleport', 'coin-drop-39914': 'coins', 'chest_open_creak': 'chest', 'orc-warcry': 'orc',
  'fire_whoosh_short_a': 'flame', 'ghostly-whispers-6030': 'haunting-whisper', 'gun_reload_01': 'reload',
  'bird_wings_flap2': 'wing-flap', 'zombieBite': 'zombie', 'sci-fi-door-6451': 'airlock', 'male_pain_grunt_11': 'pain',
  'hammer_anvil_hits': 'anvil', 'ship_creaking_wood': 'hull-creak', 'mug-cheers-tavern': 'mug-clink',
  'heart beat slow': 'heartbeat', 'lightening strike': 'lightning-strike', 'big_door_close_dungeon': 'door-slam',
  'magical_portal_open_12': 'portal-opens', 'paper-scroll-unroll': 'scroll-unrolls', 'crowd_boo_stadium': 'boo',
  'spider_crawl': 'spider', 'metal_gate_open': 'iron-gate', 'level_up_retro_8bit': 'level-up', 'babycrying': 'baby-cry',
  'war horn 2 (epic)': 'war-horn', 'raven_calls': 'crow', 'potionBottle_break': 'broken-vial',
}

export const CLEAN_PLACES: Labels = {
  Tavern: 'tavern', 'Haunted Mansion': 'haunted-house', 'Desert Caravan': 'caravan', 'Snowy Mountains': 'mountain-pass',
  Underwater: 'underwater', 'Space Station': 'space-station', 'Pirate Ship': 'ship-deck', Sewers: 'sewer',
  'Village Market': 'market', Graveyard: 'graveyard', 'Dwarven Forge': 'forge', Prison: 'prison', Library: 'library',
  'Cyberpunk City': 'neon-city', 'Warm Hearth': 'tavern', Hell: 'hell', 'Castle Court': 'castle', Jungle: 'jungle',
  Sad: 'sorrow', Victory: 'triumph', Chase: 'chase', Swamp: 'swamp', Beach: 'beach', 'Dragon Lair': 'dragon-lair',
  Cave: 'cave', Rain: 'rainy-town', Forest: 'forest', Boss: 'throne-of-the-boss', Combat: 'battle', Mystery: 'arcane-gate',
  Bonfire: 'campfire', Restaurant: 'tavern', Warehouse: 'factory', 'Wooden Bridge': 'river', Storm: 'thunderstorm',
  'Medieval City': 'old-city-street', 'Elven Kingdom': 'elven-city', Cathedral: 'cathedral', 'Ancient Ruins': 'ruins',
  Crypt: 'catacombs', 'Wizard Tower': 'wizards-study', 'Boat on the River': 'river', 'Siege of the Keep': 'siege',
  Arena: 'arena', 'Tense Negotiation': 'tension', Horror: 'dread', 'Love Theme': 'romance', 'Heroic Journey': 'heroic',
  'Crystal Cavern': 'crystal-cave', Mine: 'mine', 'Frozen Lake': 'frozen-lake', Volcano: 'volcano', Farm: 'farmland',
  Hospital: 'hospital', 'Subway Station': 'subway', 'Alien Planet': 'alien-planet', 'Western Saloon': 'frontier-town',
  'Feywild': 'fey-court', 'Shadowfell': 'shadow-realm', 'Astral Plane': 'astral-void', Dreams: 'dream', Port: 'harbour',
  'Stormy Ocean': 'stormy-sea', 'Royal Ball': 'ballroom', Investigation: 'investigation', Festival: 'festival',
  'Night Ambience': 'starry-night', Sneaking: 'stealth', 'Spooky Forest': 'dark-forest', 'Mountain Wind': 'mountain-pass',
}

export const MESSY_PLACES: Labels = {
  'amb_tavern_busy_loop': 'tavern', 'ForestNight_48k': 'forest', 'Epic Battle Music (No Copyright)': 'battle',
  'dungeon-ambience-10min': 'dungeon', 'D&D Ambience | Swamp at night': 'swamp', 'oceanWaves': 'open-sea',
  'medival market': 'market', 'Relaxing Campfire Sounds 1 hour': 'campfire', 'underwater_amb': 'underwater',
  'boss_fight_theme_v3': 'throne-of-the-boss', 'creepy graveyrad': 'graveyard', 'Snowstorm howling 8 hours': 'blizzard',
}

/** A second round, written after the word list was tuned on the lists above. */
export const LATER_FX: Labels = {
  'Dwarf Snoring': 'snore', 'wooden_door_knock_x3': 'knock', 'Cavalry Horn': 'cavalry-charge', 'Pistol Cock': 'reload', 'Witch Brew Bubbling': 'cauldron',
  'Sword Unsheathed': 'draw-and-sheathe', 'Heavy Rain on Tent': 'rain', 'Bandit Death': 'death-rattle', 'Griffon Screech': 'griffin',
  'Wooden Crate Smash': 'crate-break', 'Man Falling Scream': 'long-fall', 'Distant Thunder Rolling': 'thunder', 'Goat Bleating': 'goat',
  'SpellFizzle': 'fizzle', 'Eldritch Blast 2': 'arcane-blast', 'Dragon Wings Flapping': 'dragon', 'tavern door bell': 'doorbell', 'BigExplosion-04': 'fused-bomb',
  'Fairy Dust': 'fairy', 'Lich Laugh': 'lich', 'Steel Chain Dragged': 'chain-rattle', 'Lockpicking Success': 'lockpick', 'Poisoned Dart': 'dart-trap',
  'kids laughing playground': 'giggle', 'Bow and Arrow': 'arrow', 'Broken Glass': 'glass-shatter', 'Horses Galloping Away': 'horse-gallop',
  'Kettle Whistle': 'kettle', 'Old Clock Strikes Midnight': 'clock-chime', 'Eating Apple': 'chewing', 'Beholder Death Ray': 'many-eyed-orb',
  'Car Door Slam': 'door-slam', 'Machine Gun Burst': 'machine-gun', 'Submarine Sonar': 'radar-ping', 'Skeletal Archer': 'skeleton', 'Angry Bees': 'bee-swarm',
  'magic_sparkle': 'spell-cast', 'Stomach Rumble': 'burp', 'Leaves Rustling': 'rustling-leaves', 'Twig Snap': 'branch-snap', 'Ice Cracking': 'ice-crack',
  'Turn Undead': 'smite', 'Mimic Bite': 'mimic', 'Violin Screech Horror': 'violin', 'Boulder Rolling Trap': 'rolling-boulder', 'Coin Flip': 'coins',
  'Writing with Quill': 'quill', 'Oars Rowing': 'rowing', 'Roaring Crowd': 'cheer', 'Blacksmith Hammering': 'anvil',
}
export const LATER_PLACES: Labels = {
  'Goblin Camp': 'war-camp', 'Rainy Village': 'rainy-town', 'Lost Temple': 'ruins', 'Sailing the High Seas': 'open-sea', 'Dark Alley': 'slums',
  'Winter Wonderland': 'snowfield', 'The Prancing Pony': 'tavern', 'Undead Crypt': 'catacombs', 'Final Showdown': 'duel', 'Mad Scientist Lab': 'laboratory',
  'Drow City': 'deep-dark', 'Sneaky Heist': 'stealth', 'Sunset at the Beach': 'beach', 'Creepy Carnival': 'circus', 'Vikings': 'battle', 'Calm Lake': 'lake',
  'Mage College': 'wizards-study', 'Zombie Apocalypse': 'ruined-future', 'Quiet Night in the Woods': 'forest', 'Mountain Temple': 'temple', 'Sailor Pub': 'tavern',
  'Lava Cave': 'lava-field', 'King\'s Banquet': 'ballroom', 'Funeral': 'sorrow', 'Escape from Prison': 'prison', 'Jazz Bar': 'cafe',
}

/** A third round, scored once before the word list saw it: 54 of 60 effects and 24 of 30 places. `a|b` accepts either. */
export const FRESH_FX: Labels = {
  'Heavy wooden door closing': 'door-slam', 'Longsword unsheathe': 'draw-and-sheathe', 'Zombie moan 2': 'zombie', 'Angry mob': 'torch-mob|cheer|panic|murmur', 'Coins falling on table': 'coins', 'Thunder rumble distant': 'thunder',
  'Horse whinny': 'horse-neigh', 'Glass bottle smash': 'glass-shatter', 'Old man laughing': 'laugh', 'Witch cackle': 'evil-laugh', 'Baby dragon chirp': 'dragon', 'Campfire crackling loop': 'campfire', 'Arrow hits shield': 'arrow|shield-block',
  'Rope snapping': 'rope-creak|plank-snap|rope-swing', 'Ghost wail': 'ghost', 'Rusty gate opening': 'iron-gate', 'Rats squeaking': 'rat', 'Blacksmith hammering': 'anvil', 'Healing spell': 'heal', 'Magic missile': 'arcane-blast|spell-cast', 'Eldritch blast': 'arcane-blast',
  'Stone door sliding open': 'secret-wall|door-opens', 'Chest unlock': 'chest|padlock', 'Tavern brawl': 'punch|crowd-gasp|crashing-dishes|cheer', 'Heavy rain on roof': 'rain', 'Whale song': 'whale', 'Footsteps on snow': 'steps-in-snow', 'Boots marching': 'marching|army-march',
  'Bear growl': 'bear', 'Sniper shot': 'rifle', 'AK47 burst': 'machine-gun', 'Spaceship engine': 'ship-fly-by|reactor-hum|engine-start', 'Lightsaber ignite': 'energy-sword', 'Wrong answer buzzer': 'buzzer|error', 'Applause small audience': 'applause', 'Teapot whistling': 'kettle',
  'Page flip': 'page-turn', 'Dice roll on wood': 'dice', 'Nat 20': 'twenty-sided-die|critical-hit', 'Death scream male': 'scream|death-rattle', 'Vampire bite': 'vampire', 'Skeleton rattling': 'skeleton|bone-rattle', 'Water dripping cave': 'drip', 'Ship horn': 'ship-bell|fog-horn', 'Cannon fire broadside': 'cannon',
  'Mechanical lock turning': 'padlock|key|lockpick', 'Bowstring twang': 'bow-draw', 'Slime squelch': 'slime', 'Dwarf shouting': 'shout|battle-cry', 'Orc war cry': 'orc|battle-cry', 'Tree creaking and falling': 'tree-fall', 'Sword hits armor': 'sword|shield-block|plate-armour|armour-break', 'Elevator ding': 'lift|bell', 'Police siren far': 'police-siren',
  'amb_owl_night_03': 'owl', 'PotionPickup': 'potion-drink|pick-up', 'UI_Click_Soft': 'click', 'freesound_12345_metal-pipe-falling': 'crashing-dishes|drop|pick-up|impact', 'whoosh-fast-transition-6432': 'whoosh', 'fx-monster-footsteps-heavy': 'mech-step|giant|monster-swarm|steps-on-stone',
}
export const FRESH_PLACES: Labels = {
  'Goblin Cave': 'cave', 'Busy Tavern': 'tavern', 'The Prancing Pony': 'tavern|unwritten', 'Winter Wonderland': 'snowfield', 'Final Battle': 'battle|throne-of-the-boss', 'Ancient Library': 'library', "King's Court": 'castle|noble-quarter|ballroom', 'Under the Sea': 'underwater', 'Sailing at Sunset': 'ship-deck|dusk', 'Cursed Swamp': 'swamp', 'Fey Wild': 'fey-court|enchanted-grove',
  'Mind Flayer Colony': 'deep-dark', 'Thieves Guild': 'stealth|slums', 'Long Rest': 'campfire', 'Sad Piano': 'sorrow', 'Epic Orchestral': 'epic', 'Lo-fi beats': 'pulse|cafe', 'Medieval Town Square': 'market|village|old-city-street', 'Abandoned Mine': 'mine', 'Crystal Caverns': 'crystal-cave', 'Vampire Castle': 'haunted-house|castle', 'Demon Realm': 'hell', 'Rooftop Chase': 'chase', 'Murder Mystery': 'investigation|noir-street', 'Space Battle': 'deep-space|battle',
  'Cyberpunk Alley': 'neon-city', 'Funeral March': 'farewell|sorrow|graveyard', 'Coffee Shop Rain': 'cafe', 'Creepy Dolls House': 'haunted-house|dread', 'Harbor at Dawn': 'harbour',
}
