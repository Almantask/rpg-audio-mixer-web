/** Every soundscape place and the words that call for it. Same format as `fxWords`. */
export const PLACE_WORDS = {
  wilds: `
forest: forest, wood, grove, woodland, tree, nature, bird~, ranger, druid, birdsong, green
enchanted-grove: enchanted|magic|magical|fairy|elven forest|grove|wood|glade, glade, fairy, sprite, unicorn, dryad, enchanted
dark-forest: dark|haunted|spooky|creepy|evil|cursed|scary|black|twisted forest|wood|grove, mirkwood, wolf, werewolf, barovia, wolves
autumn-wood: autumn, fall leaf|leaves, autumn wood|forest, october, harvest~
jungle: jungle, rainforest, tropical, tropic, amazon, chult, monkey, parrot, vine
swamp: swamp, marsh, bog, bayou, mire, fen, wetland, frog, toad, hag
meadow: meadow, field, garden, spring, pasture, flower, prairie, grassland, park, butterfly, picnic
farmland: farm, farmland, barn, farmer, countryside, windmill, mill, wheat, ranch, chicken, cow, sheep, shire, hobbit
rolling-hills: hill, moor, highland, moorland, heath, downs, plateau, plain, steppe
mountain-pass: mountain, mountain pass, peak, alps, summit, cliff, ridge, mountaineer, climb, himalaya, everest, eagle
canyon: canyon, gorge, ravine, gulch, chasm, valley, mesa`,

  water: `
river: river, stream, brook, creek, bridge, riverbank, ford, rowing, canoe, water, rapids, boat river
waterfall: waterfall, cascade, falls water
lake: lake, pond, lagoon, lakeside, fishing, loch, reservoir
beach: beach, shore, coast, seaside, surf, sand beach, wave beach, tropical beach, seagull, shoreline, coastal
open-sea: sea, ocean, wave, sail, high seas, maritime, sea wave, whale, ocean wave, nautical
stormy-sea: stormy|storm|rough|raging sea|ocean|sail, storm at sea, sea storm, maelstrom, kraken, shipwreck, tidal wave, hurricane sea
harbour: harbour, harbor, port, dock, wharf, pier, quay, marina, shipyard, lighthouse, dockside, waterdeep
underwater: underwater, deep sea|ocean, undersea, submarine, aquatic, reef, coral, diving, scuba, mermaid, merfolk, abyssal sea, aquarium, under sea|water|ocean|wave, beneath|below sea|wave|ocean, ocean floor, sea floor|bed
sunken-city: sunken city|temple|ruin|ship, atlantis, drowned city, underwater city|ruin|temple, sunken
island: island, isle, desert island, archipelago, castaway, atoll, treasure island`,

  cold: `
snowfield: snow, snowfield, snowy, winter, tundra, arctic, ice, frost, cold, polar, antarctic, icewind, christmas, frozen, icy, siberia, glacier, frostfell
blizzard: blizzard, snowstorm, snow|ice|winter storm, whiteout, howl|howling snow|winter|ice, frozen storm
ice-cave: ice|frozen|frost cave|cavern|dungeon|palace|castle, ice tomb
frozen-lake: frozen|ice|icy lake|river|sea|pond, ice skating, ice fishing
northern-lights: northern light, aurora, borealis, polar night, aurora borealis`,

  heat: `
desert: desert, dune, sand, sahara, arabian, sandstorm, arid, egyptian, bedouin, scorpion, arabia, dune sea, athas
oasis: oasis, palm, waterhole
savannah: savannah, savanna, safari, serengeti, africa, african, lion, elephant
badlands: badlands, bad land, dry land, rocky, crag, outback, scrubland, barren
volcano: volcano, volcanic, eruption, mount doom, crater
lava-field: lava, magma, lava field|lake|river|cave, molten, fire cave, fire land, fire
wasteland: wasteland, waste, blight, blighted land, dead land, ash land, desolation, mordor, ash, scorched`,

  hours: `
rainy-town: rain, rainy, rainfall, drizzle, rain town|city|village|street|window|roof|light|heavy|ambience, downpour, rainy day|night, weather, umbrella, wet
thunderstorm: thunderstorm, thunder, storm, lightning, tempest, stormy, storm night, electrical storm, monsoon, hurricane
high-wind: wind, windy, gale, breeze, wind howl, gust, tornado, windswept
fog: fog, mist, misty, foggy, haze, smoke, eerie mist, silent hill
starry-night: night, starry night, star, midnight, evening, moon, moonlight, cricket, night ambience, night sky, nocturnal, moonlit, nocturne, campfire night, stargazing
dawn: dawn, sunrise, morning, daybreak, early, first light, rooster
dusk: dusk, sunset, twilight, sundown, golden hour, nightfall`,

  settlements: `
village: village, town, hamlet, settlement, townsfolk, village green, small town, villager, phandalin, homestead
market: market, bazaar, marketplace, merchant, trade, stall, village|town|city market|square, vendor, souk, town square, plaza, square
old-city-street: city, street, medieval|fantasy|old|ancient city|town|street, city street|ambience, urban~, capital, downtown medieval, baldur, metropolis, kingdom, crowd, crowded
slums: slum, ghetto, shanty, poor quarter|district, rookery, beggar, back|dark|shady alley, alley, seedy, thieves, thieves guild, underworld, black market
castle: castle, fortress, keep, stronghold, citadel, tower, palace, court, royal court, fort, throne room, king, queen, royal, courtyard, council, knight, camelot
noble-quarter: noble quarter|district, noble, nobility, aristocrat, high society, upper class, estate, gala, embassy, rich
elven-city: elven city|town|kingdom|realm|village|music, elf, elven, elves, rivendell, lothlorien, evermeet, high elf, wood elf
dwarven-hall: dwarven hall|city|kingdom|hold|stronghold|music, dwarf, dwarven, dwarves, moria, erebor, under mountain, mountain hall
campfire: campfire, bonfire, camp, camping, camp fire, fire crackle, long|short rest, rest, tent, fire camp|night, fire pit, log fire
war-camp: war|army|military|orc|soldier camp, encampment, barrack, orc village, orc, goblin camp, goblin, outpost, garrison, army`,

  interiors: `
tavern: tavern, inn, pub, bar, hearth, fireplace, alehouse, restaurant, taproom, beer hall, tavern music|brawl|ambience, bard, drinking, mead hall, warm hearth, cozy, cosy, lute, prancing pony, feast, dining
inn-room: inn|bed|guest|hotel|quiet room, bedroom, sleep, sleeping, hotel, lullaby, chamber, bed, dormitory
kitchen: kitchen, cook, cooking, bakery, baker, chef, galley kitchen, scullery
library: library, archive, book, study hall, scriptorium, candlekeep, bookshop, bookstore, reading, scholar, museum
wizards-study: wizard|mage|sorcerer|arcane|magic tower|study|laboratory|school|college|room|academy|shop|lab, wizard, mage, sorcerer, tower wizard, hogwarts, observatory, magic school, academy, enchanter
alchemist: alchemist, alchemy, potion, potion shop, apothecary, cauldron, herbalist, witch, witch hut, brewing, brewery
forge: forge, blacksmith, smithy, smith, anvil, foundry, dwarven forge, furnace, smelter, armory, armoury
workshop: workshop, carpenter, tinker, artificer, inventor, craft, crafting, clockmaker, toymaker, garage, artisan, sawmill
shop: shop, store, general store, shopkeeper, emporium, curio, boutique, supermarket, mall, buy, pawnshop
ballroom: ballroom, ball, royal ball, masquerade, waltz, dance, dancing, minuet, soiree, banquet, ball dance, classical, vienna
theatre: theatre, theater, opera, stage, performance, concert, playhouse, cinema, show, orchestra, recital, audience
bathhouse: bathhouse, bath, spa, hot spring, sauna, thermal, onsen
prison: prison, escape|break prison|jail, jail, cell, dungeon cell, gaol, cage, captive, interrogation, torture, torture chamber, prisoner, captivity, asylum
manor: manor, mansion, old house, hall, villa, house, home, great hall, cottage, victorian, estate house, attic, parlor`,

  underground: `
cave: cave, cavern, grotto, underground, cave drip, tunnel, stalactite, bat, subterranean, den, burrow
crystal-cave: crystal cave|cavern|mine|grotto, crystal, geode, gem cave, glowing cave
mine: mine, mineshaft, miner, mining, mine cart, quarry, coal, abandoned mine
sewer: sewer, sewage, drain, drainage, rat, undercity, sludge, catacomb sewer
dungeon: dungeon, dungeon crawl|ambience|exploration, corridor, labyrinth, maze, vault, underground prison, trap, undermountain, explore, exploration, dark corridor, delve
catacombs: catacomb, crypt, ossuary, tomb, burial, mausoleum, undead, skeleton, bone, necropolis, zombie, crypt keeper, necromancer
deep-dark: underdark, deep dark, menzoberranzan, drow, drow|duergar city|town, dark elf, deep underground, mushroom, mushroom cave, fungus, fungal, duergar, myconid, darkness, svirfneblin, mind flayer, illithid, flayer, beholder
spider-nest: spider, spider nest|cave|lair|web, web, hive, insect nest, nest, lolth, insect, bug
dragon-lair: dragon, dragon lair|cave|hoard|den, dragon lair fight, hoard, lair, treasure, treasure room, treasury, monster lair, wyrm`,

  sacred: `
temple: temple, altar, holy, sanctuary, god, goddess, oracle, pantheon, greek, roman, sacred, divine, paladin, deity, olympus
cathedral: cathedral, church, chapel, mass, organ, choir, basilica, gothic, priest, cleric, abbey church, hymn
monastery: monastery, monk, abbey, cloister, convent, gregorian, chant, chanting, tibetan, meditation, shaolin, pagoda mountain, nun
forest-shrine: shrine, forest shrine|temple, wayside shrine, standing stone, stonehenge, menhir, druid circle, stone circle, idol, pagan
ruins: ruin, ancient ruin|temple|city, ancient, lost city|temple|civilization, abandoned city|temple|castle, crumbling, archaeology, forgotten, mayan, aztec, relic
graveyard: graveyard, cemetery, grave, tombstone, burial ground, gravestone, ghoul, grave digger, funeral ground, boneyard
pyramid-tomb: pyramid, pharaoh, egypt, ancient egypt, sphinx, mummy, sarcophagus, tomb desert, nile
haunted-house: haunted house|mansion|manor|castle|hotel|ship|attic|asylum, haunted, ghost, haunting, poltergeist, death house, seance, spook, abandoned house|mansion, ghostly, ravenloft, vampire, dracula, strahd, creepy|spooky|scary|haunt|doll house, creepy|haunt doll house
silent-battlefield: silent|empty|abandoned|old|after battlefield|battle, aftermath, after battle, fallen, war memorial, remembrance, battlefield`,

  magic: `
arcane-gate: mystery, magic, arcane, portal, gate, mysterious, magical, rune, mystic, spell, mystical, gateway, enigma, puzzle, riddle, secret, arcana, sorcery, unknown
ritual-circle: ritual, cult, cultist, summoning, ritual circle, occult, ceremony dark, dark ritual, sacrifice, coven, pentagram, blood moon, satanic, warlock
fey-court: fey, feywild, fae, seelie, unseelie, fey court, faerie, fey realm, pixie, titania, oberon, archfey, fey forest
shadow-realm: shadowfell, shadow, shadow realm|plane|world, umbral, realm of darkness, void shadow, nightmare realm, upside down, underworld shadow, dark realm|dimension|world
hell: hell, inferno, avernus, nine hells, devil, demon, abyss, demonic, infernal, underworld, hades, pandemonium, purgatory, baator, satan
heaven: heaven, celestial, angel, angelic, paradise, elysium, mount celestia, cloud, sky, valhalla, afterlife, divine realm, heavenly, god realm
astral-void: astral, astral plane|sea|void, void, limbo, ethereal, cosmos, ethereal plane, cosmic, eldritch, cthulhu, lovecraft, far realm, spelljammer, infinity, multiverse
elemental-chaos: elemental, elemental chaos|plane, plane of fire|water|earth|air, primordial, element, maelstrom chaos, chaos
dream: dream, dreamscape, dreamy, nightmare~, sleepwalk, surreal, lucid dream, hallucination, trance, illusion, memory, flashback, vision
clockwork-plane: clockwork, clockwork city|plane, mechanus, steampunk, gear, clock, automaton, clock tower, machine, mechanical, modron`,

  conflict: `
battle: battle, combat, fight, war, skirmish, clash, warfare, battle music|theme, action, melee, epic battle|combat, fighting, attack, charge, encounter, random encounter, warrior, viking, barbarian, war drum, orc battle
throne-of-the-boss: boss, throne, tyrant, villain, boss fight|battle|theme|music, final battle|boss|fight, dark lord, overlord, evil king|queen, bbeg, emperor, nemesis, archenemy, lich, evil, antagonist, sauron
siege: siege, castle siege, city|castle under attack, catapult, defend castle|city, assault, helm deep, invasion, last stand, wall defend, bombardment
naval-battle: naval, naval|sea|ship battle|combat|fight|war, broadside, cannon, pirate battle|fight, armada
arena: arena, gladiator, coliseum, colosseum, tournament, joust, fighting pit, stadium, sport, pit fight, amphitheatre
duel: duel, showdown, standoff, one on one, face off, mano, rival, honor, sword duel, samurai
chase: chase, pursuit, run, escape, hunt, flee, race, fast, speed, running, getaway, hunted, rooftop chase, horse chase, urgent, urgency
ambush: ambush, bandit, bandit attack, surprise attack, highwayman, robber, raid, raider, thug, outlaw forest
stealth: stealth, sneak, sneaking, heist, infiltration, spy, thief, rogue, assassin, infiltrate, burglary, ninja, espionage, shadowy`,

  travel: `
open-road: road, travel, journey~, path, trail, walk, walking, wander, traveling, hike, trek, open road, overworld, wilderness, crossroad, highway medieval, wandering, adventure, trekking
caravan: caravan, wagon, desert caravan|travel|trek, wagon train, cart, silk road, nomad, camel, gypsy, vistani, stagecoach
ship-deck: ship, pirate ship, ship deck, boat, sailing ship, galleon, below deck, sailor, deck, voyage, sail ship, sea shanty, shanty, crow nest, vessel, frigate, sail, sail away, sail ship|boat, at sea, under sail
airship: airship, zeppelin, skyship, sky ship, flying ship, blimp, flight, flying, sky city, floating city
train: train, railway, railroad, locomotive, steam train, orient express, station platform, train ride|journey|station, lightning rail
riding: riding, horse, ride, horseback, gallop, horse ride|riding, cavalry, rider, rohan, mounted`,

  moods: `
heroic: heroic, hero, courage, brave, noble hero, theme hero, rally, inspiring, inspirational, bravery, champion, hope, hopeful, uplifting, motivational, determination, triumphant hero, patriotic
triumph: triumph, victory, win, victorious, triumphant, celebration, success, fanfare, winning, glory, coronation, conquer
sorrow: sorrow, sad, sadness, grief, melancholy, tragic, mourning, death, funeral, lament, loss, tragedy, cry, emotional, lonely, loneliness, somber, sombre, melancholic, requiem, despair, regret, depressing, heartbreak
romance: romance, love, romantic, wedding, love theme, tender, passion, valentine, intimate, kiss, heart, affection
tension: tension, tense, suspense, suspenseful, unease, anxious, nervous, anticipation, pressure, danger, stakes, negotiation, dangerous, countdown, uneasy, intense, thriller, conspiracy, intrigue
dread: dread, horror, fear, creepy, scary, terror, spooky, ominous, eerie, sinister, halloween, horrific, macabre, terrifying, disturbing, menace, doom, blood, monster, dark ambient, unsettling, panic, dark
wonder: wonder, awe, discovery, magical wonder, majestic, awe inspiring, breathtaking, curiosity, enchanting, whimsical, whimsy, amazement, revelation, sparkle
peace: peace, peaceful, calm, relax, relaxing, tranquil, serene, soothing, gentle, chill, ambient, quiet, zen, soft, ambience, safe, healing, serenity, comfort, happy, lofi, study
comedy: comedy, funny, comic, silly, goofy, humor, humour, quirky, hijinks, jolly, playful, cartoon, mischievous, mischief, fun, prank, shenanigans
epic: epic, cinematic, trailer, epic music, grand, orchestral, legendary, apocalyptic epic, soundtrack, ost, climax, powerful, legend, theme, main theme, intro, campaign intro, title, opening, overture
investigation: investigation, investigate, detective, clue, crime scene, mystery case, sleuth, murder mystery, murder, sherlock, search, evidence, whodunit, interrogate
festival: festival, fair, celebration party, party, carnival parade, harvest festival, feast day, village festival|party|dance, folk, folk dance, jig, irish, celtic, birthday, fireworks, revel, revelry
farewell: farewell, goodbye, ending, end credits, epilogue, credits, outro, parting, final chapter, nostalgia, nostalgic, homecoming, finale, reunion, rest in peace`,

  modern: `
city-by-day: modern city, modern city|street, traffic, city traffic, downtown, new york, urban, modern, skyline, skyscraper, london, tokyo, contemporary, chicago
night-club: night club, nightclub, club, disco, rave, techno, dance club, edm, dj, party club, electronic, house music, dubstep, bar modern
office: office, typing, corporate, business, keyboard, cubicle, meeting, workplace, boardroom, call center
hospital: hospital, clinic, infirmary, doctor, medical, emergency room, surgery, ward hospital, healer hall, morgue
school: school, classroom, university, college, playground, school hall|yard, student, lecture, campus, kindergarten
subway: subway, metro, underground train, subway station|train, tube station, underground station
highway: highway, freeway, motorway, car, drive, driving, road trip, car ride|interior, truck, route, autobahn, race car, racing
cafe: cafe, coffee, coffee shop, tea house, coffeehouse, jazz cafe|bar|club, diner, jazz, bistro, tea room, bakery cafe
airport: airport, airplane, plane, terminal airport, airplane cabin, jet, boarding, aircraft, aeroplane
suburb: suburb, neighborhood, neighbourhood, suburban, backyard, residential, lawn, small town america, trailer park
factory: factory, industrial, warehouse, assembly line, power plant, industry, plant machine, construction site, construction, refinery, conveyor, docks warehouse
laboratory: laboratory, lab, science, experiment, scientist, research, mad scientist, frankenstein, test chamber, secret lab
military-base: military base, military, army base, bunker, command center, war room, trench, soldier, tactical, special ops, helicopter, wwii, world war, spec ops
casino: casino, gambling, poker, slot machine, las vegas, vegas, gambling den, roulette, card game, blackjack`,

  scifi: `
deep-space: space, deep space, outer space, galaxy, star field, nebula, interstellar, universe, orbit, planet, asteroid, zero gravity, black hole, cosmos space, milky way, space battle|fight|combat|dogfight
space-station: space station, station, orbital, orbital station, airlock, docking bay, spaceport, babylon, iss, moon base, space colony
starship-bridge: starship, spaceship, bridge ship|starship, starship|spaceship bridge|interior|engine, enterprise, star trek, command bridge, cockpit, space ship, star war, engine room, millennium falcon
alien-planet: alien planet|world|jungle, alien, xeno, extraterrestrial, exoplanet, mars, alien landscape, ufo, area fifty, dune planet
neon-city: cyberpunk, neon city, cyberpunk city, neon, blade runner, synthwave, future city, futuristic, futuristic city, cyber, night city, hologram, shadowrun, dystopia, dystopian, sci fi city, sci fi, hacker, retrowave, cyberpunk|neon|cyber|futuristic street|alley|bar|market|slum|district|club
ruined-future: post apocalypse, apocalypse, post apocalyptic, fallout, nuclear, zombie apocalypse|city, ruined city, radiation, wasteland city, mad max, nuclear winter, apocalyptic, last of us, vault dweller
robot-factory: robot, robot factory, android, mech, droid, robotic, machine city, ai core, automaton factory, server room, data center, computer, matrix`,

  genres: `
pirate-cove: pirate, pirate cove|island|bay|tavern|town|port, cove, buccaneer, smuggler, tortuga, caribbean, treasure map, corsair
frontier-town: western, wild west, saloon, cowboy, frontier, frontier town, old west, gunslinger, sheriff, high noon, tumbleweed, deadwood, texas, spaghetti western, country music, banjo
noir-street: noir, film noir, detective noir, gumshoe, noir city|street|jazz, private eye, gangster, mafia, prohibition, speakeasy, nineteen twenties, gotham, saxophone
temple-garden-in-blossom: japanese, japan, samurai, cherry blossom, sakura, zen garden, geisha, shogun, kyoto, asian, chinese, china, oriental, koto, blossom, pagoda, feudal, korea, kara tur, bamboo, bamboo forest
circus: circus, carnival, big top, clown, fairground, amusement park, freak show, carousel, ringmaster, fun fair, witchlight, theme park, sideshow`,

  beds: `
unwritten: unwritten, untitled, new soundscape, custom
white-noise: white|pink|brown noise, noise, static, noise bed, fan noise, tinnitus, tv static
deep-drone: drone, deep drone, dark drone, low drone, hum, rumble, sub bass, room tone, atmosphere, atmospheric, bass
pulse: pulse, heartbeat, beat, rhythm, percussion, tribal drum, drum, drumming, tribal, loop beat, shaman, metronome`,
} as const

export type PlaceFamily = keyof typeof PLACE_WORDS
