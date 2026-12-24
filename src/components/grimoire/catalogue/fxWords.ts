/**
 * Every effect subject and the words that call for it, by family.
 * One line per subject: `id: term, term, ...`. A term is a word or a phrase; `a|b` offers a
 * choice inside a phrase; a trailing `~` marks a hint that is weaker than a name for the thing.
 */
export const FX_WORDS = {
  blades: `
sword: sword, longsword, greatsword, broadsword, shortsword, blade, claymore, excalibur, saber, sabre, falchion, cutlass, scimitar, zweihander, steel~, weapon~
dagger: dagger, dirk, stiletto, knife, shiv, backstab
axe: axe, hatchet, handaxe, tomahawk, chop~
greataxe: greataxe, battleaxe, great|battle|war|double axe, cleave
mace: mace, morningstar, morning star, bludgeon
war-hammer: warhammer, war|battle|thor hammer, maul, mjolnir, sledgehammer
spear: spear, lance, pike, skewer, impale
halberd: halberd, glaive, polearm, poleaxe, bardiche
staff: staff, quarterstaff, bo staff, walking stick, cane
flail: flail, ball and chain, spiked ball, nunchuck, nunchaku
scythe: scythe, reap~
rapier: rapier, foil, fencing, epee, estoc
katana: katana, samurai, wakizashi, nodachi, ninja~
sickle: sickle, kama, harvest blade
club: club, cudgel, baton, baseball bat, truncheon, bat hit
whip: whip, lash, bullwhip, whipcrack
chain-whip: chain whip, kusarigama, meteor hammer, chain weapon
brass-knuckles: brass knuckle, knuckle duster, knuckleduster
throwing-knife: throwing|throw|thrown knife|dagger|axe, kunai, knife throw
shuriken: shuriken, ninja|throwing star, chakram
trident: trident, pitchfork, harpoon, poseidon~, neptune~
draw-and-sheathe: draw|unsheathe|sheathe|sheath|pull|holster sword|blade|weapon|katana|dagger|knife|steel, unsheathe, sheathe, sheath, scabbard
parry: parry, clash, riposte, swordfight, duel, sword|blade|weapon|steel|metal clash|fight|clang|clank|block|parry, melee, deflect, swordplay, skirmish~, fight~, combat~, battle~
whetstone: whetstone, sharpen, grindstone, hone, grind sword|blade|axe, sharpen sword|blade|axe|knife`,

  ranged: `
arrow: arrow, volley, fletching, arrow hit|shot|fly|whoosh, archer, archery
bow-draw: bow, longbow, shortbow, bow draw|release|shot|string|pull, bowstring, draw|pull bow
crossbow: crossbow, arbalest, crossbow|xbow bolt|reload|fire, xbow
quiver: quiver, quiver rummage
sling: sling, slingshot, sling stone
javelin: javelin, spear throw, throwing spear
blowgun: blowgun, blowpipe, blow dart, dart shot
ballista: ballista, scorpion bolt, siege crossbow
catapult: catapult, mangonel, onager, siege engine, siege~
trebuchet: trebuchet, counterweight
battering-ram: battering ram, ram gate|door, door breach
boiling-oil: boiling|hot oil, pour tar, murder hole`,

  guns: `
flintlock: flintlock, pirate pistol, blunderbuss, wheellock, dueling pistol
musket: musket, arquebus, musketeer, matchlock
revolver: revolver, pistol, gunshot, gun, handgun, shot~, gunfire, gun shot|fire, six shooter, colt, bang~, firearm
rifle: rifle, sniper, carbine, winchester
shotgun: shotgun, pump action, double barrel, sawn off
machine-gun: machine|tommy|gatling gun, minigun, smg, uzi, automatic fire, burst fire, turret, submachine, ak, kalashnikov, assault rifle, rifle burst
reload: reload, gun|pistol|rifle|shotgun|magazine reload|cock|load, magazine, ammo, cock gun, load gun
shell-casings: shell|bullet casing, casing, bullet shell|drop, brass casing
ricochet: ricochet, bullet, bullet whiz|fly|pass|by|impact|hit
silencer: silencer, suppressor, silenced|suppressed gun|pistol|shot
cannon: cannon, cannonball, cannon fire|shot|blast, artillery, broadside
mortar: mortar, howitzer, shelling, bombard, mortar shell
grenade: grenade, frag, grenade pin, molotov
dynamite: dynamite, tnt, stick of dynamite, blasting
fused-bomb: bomb, explosion, explode, bomb fuse, fuse, detonate, detonation, kaboom, explosive, blast~, blow up
powder-keg: powder keg, gunpowder, powder barrel, explosive barrel, keg explode
land-mine: landmine, land mine, claymore mine, proximity mine
rocket: rocket, missile, rpg launcher, bazooka, rocket launcher, torpedo`,

  hits: `
shield-block: shield block|hit|impact|deflect, shield, buckler, block~, defend
shield-bash: shield bash|slam|charge
plate-armour: armour, armor, plate armour|armor|mail, breastplate, cuirass, armor|armour clank|equip|movement
chainmail: chainmail, chain|ring mail, mail armor|armour, hauberk
helmet: helmet, helm, visor
gauntlet: gauntlet, bracer, vambrace, metal glove
punch: punch, fist, jab, uppercut, haymaker, knuckle~, brawl, fistfight, punch impact|hit, beat up, box~
kick: kick, roundhouse, stomp, boot kick
slap: slap, smack, spank, face slap
body-fall: body fall|drop|thud|hit|collapse, fall body, bodyfall, collapse~, knock down|out, knockdown, faint
bone-break: bone break|crack|snap|crunch, broken bone, fracture, neck snap|break|crack, joint crack
stab: stab, stabbing, stab wound, pierce, assassinate
slice: slice, slash, sword|blade|knife slash|slice|cut|swing, cut~, gash, sever, decapitate, dismember
blood-splatter: blood, blood splatter|splat|drip|spray|spurt|squirt, bleed, bloody~, bleeding
critical-hit: critical hit|strike, crit, finishing blow, headshot, killing blow, fatality
miss: miss, dodge~, attack miss, whiff, near miss, evade
armour-break: armour|armor|shield break|shatter|pierce|crack, sunder
choke: choke, strangle, suffocate, gag, garrote, choking`,

  elements: `
fire-bolt: fire bolt|arrow|dart|ray|missile, firebolt, flame bolt|dart, scorching ray, produce flame
fireball: fireball, fire ball|blast|explosion, flame strike|burst, flamestrike, pyroblast
wall-of-fire: wall fire|flame, fire wall, firewall, ring of fire, flamethrower
ice-shard: ice shard|spike|bolt|lance|knife|spear|arrow, icicle, frostbolt, frost bolt|ray, ray of frost, ice spell|magic
frost-nova: frost nova, freeze, frost, freezing, ice nova|blast|burst, cone of cold, flash freeze
chain-lightning: chain lightning, lightning spell|magic|beam|web, tesla, electric arc, call lightning
water-jet: water jet|spell|magic|blast|bolt, hydro, squirt~, hydropump
tidal-wave-spell: tidal|water wave spell|summon, tsunami, tidal wave, flood
wind-blast: wind blast|spell|magic|blade|slash, gust of wind, air blast|spell|magic, aero, air burst
earth-spike: earth spike|spell|magic, stone|rock spike, spike growth, earth wall
rock-throw: rock|stone|boulder throw|hurl, throw rock|stone|boulder, stone toss
lava-burst: lava|magma burst|blast|spell|eruption
acid-splash: acid, acid splash|spray|arrow|burn, corrosive, corrode, dissolve
poison-cloud: poison, poison cloud|gas|spray, toxic, venom~, gas cloud, stinking cloud, cloudkill, gas~
light-beam: light|sun|holy beam|ray, sunbeam, moonbeam, radiant, daylight spell, light spell|magic, lumos, light~
shadow-tendrils: shadow tendril|spell|magic|bolt, dark magic|spell, eldritch, darkness, void bolt, tendril
thunderclap: thunderclap, thunder clap|wave|spell, thunderwave, shatter spell, sonic boom, shockwave
sandstorm-spell: sandstorm, sand storm|spell|blast, dust storm|devil`,

  spells: `
spell-cast: spell, magic, magical, cast, spell cast|casting, arcane, sorcery, cantrip, wizardry, enchanted~, mystic, sparkle, mage, wizard, sorcerer, warlock, witch~, glitter
charge-up: charge up, charging, power|energy|spell|magic charge, buildup, build up, channel energy, chargeup
fizzle: fizzle, spell fail|fizzle, magic fail, dud, wild magic
counterspell: counterspell, counter spell|magic, spell interrupt|break
heal: heal, heal|healing cast|spell|magic, healing, cure, restoration, regenerate, regeneration, lay on hands, healing word|spell, mend, hp up, restore health
bless: bless, blessing, buff, divine favor, guidance, holy~, divine~, sacred~, inspiration
smite: smite, turn undead, divine smite|strike, holy strike|blast|smite, judgement, wrath
curse: curse, hex, debuff, jinx, doom, bane, cursed~, evil eye, vicious mockery
necromancy: necromancy, necromancer, raise|animate|summon dead|undead|skeleton|zombie, life drain, drain life, vampiric touch
summoning-circle: summon, summoning, conjure, invoke, magic|ritual|summoning circle, pentagram, ritual, invocation
teleport: teleport, teleportation, blink, misty step, dimension door, warp~, poof, apparate, disappear
portal-opens: portal, portal open|opening|loop, gateway, rift, stargate, wormhole, open gate portal
portal-closes: portal close|closing|collapse|shut, close portal, seal rift
ward: ward, magic|arcane|energy|force barrier, barrier, protection spell, mage armor|armour, magic|spell|arcane shield, sanctuary, abjuration, bubble shield
dispel: dispel, dispel magic, antimagic, remove curse, purge, cleanse, purify, nullify
invisibility: invisibility, invisible, vanish, cloak spell, fade away
illusion: illusion, mirage, mirror image, hallucination, phantasm, disguise, trick~
mind-control: mind control|blast|read, hypnosis, hypnotize, charm, charm person, psychic, telepathy, dominate, suggestion, mesmerize, psionic
telekinesis: telekinesis, mage hand, force push|pull|grab, levitate object, telekinetic
time-stop: time stop|freeze|warp|magic, stop time, chronomancy, rewind, time travel
slow: slow, slow motion|down|time, slowmo, bullet time, sluggish
haste: haste, speed up|boost|buff, sprint boost, quicken, fast~, speed~, acceleration
polymorph: polymorph, transform, transformation, transmute, wild shape, wildshape, shapeshift, morph, metamorphosis, frog prince
enchant: enchant, enchanting, enchantment, imbue, magic|enchant weapon|item|sword, item upgrade, infuse
rune: rune, glyph, sigil, runestone, inscription, runic
scroll-cast: scroll cast|spell|magic, read|cast|use scroll, magic|spell scroll
spellbook: spellbook, spell book, grimoire, tome, necronomicon, magic book
wand: wand, magic wand, wand wave|cast|flick, swish and flick
crystal-ball: crystal ball, fortune teller, divination, scrying, scry, prophecy, seer, oracle, tarot~, premonition
orb: orb, magic orb|sphere, sphere, energy ball|orb, glowing orb
resurrection: resurrection, resurrect, revive, revivify, respawn, rebirth, raise ally, back to life
levitation: levitation, levitate, fly spell, feather fall, float, hover~, flight, flying~
arcane-blast: arcane blast|bolt|missile|explosion, magic missile|bolt|blast|explosion|hit|impact|attack, spell hit|impact|attack, eldritch blast, energy blast|bolt, mana burst, manabolt`,

  beasts: `
dog: dog, bark, hound, puppy, mutt, mastiff, woof, whine~, hunting dog, bloodhound, canine
wolf: wolf, wolves, howl~, wolfpack, dire|dire wolf, direwolf, wolf pack|howl|growl, coyote, jackal, worg
fox: fox, vixen, fox scream|bark
cat: cat, meow, purr, kitten, kitty, feline, cat hiss|purr
lion: lion, lioness, lion roar, mane
tiger: tiger, panther, leopard, jaguar, cheetah, lynx, cougar, puma, big cat, sabertooth
bear: bear, grizzly, cub, bear growl|roar, polar bear, panda
horse-neigh: horse, neigh, whinny, stallion, mare, pony, horse snort|neigh|whinny, steed, foal
horse-gallop: gallop, hoof, hooves, horse gallop|trot|run|canter|hoof|ride|walk, canter, trot, stampede, clip clop
donkey: donkey, mule, bray, heehaw, hee haw
cow: cow, moo, cattle, calf, cow bell, cowbell, herd~, ox, livestock
bull: bull, bull snort|charge, bison, buffalo, matador
goat: goat, bleat, billy goat, faun~
sheep: sheep, lamb, baa, ram, flock of sheep, wool
pig: pig, oink, hog, swine, piglet, squeal~, pig squeal
boar: boar, wild boar|pig, warthog, tusk
deer: deer, doe, fawn, stag, buck, reindeer, antelope, gazelle
elk: elk, moose, elk bugle, caribou
elephant: elephant, mammoth, mastodon, elephant trumpet, oliphaunt
camel: camel, dromedary, llama, alpaca
monkey: monkey, chimp, chimpanzee, baboon, howler, lemur, ape
gorilla: gorilla, king kong, silverback, chest beat, orangutan
rabbit: rabbit, bunny, hare
rat: rat, mouse, mice, rodent, vermin, squeak~, rat swarm|squeak, ferret, weasel
squirrel: squirrel, chipmunk, beaver, hedgehog, badger, raccoon, otter
bat: bat, bat swarm|screech|wing|flutter, bat colony
hyena: hyena, hyena laugh
rhino: rhino, rhinoceros, triceratops
hippo: hippo, hippopotamus`,

  birds: `
owl: owl, hoot, owl hoot, barn owl, tawny
crow: crow, raven, caw, rook, jackdaw, magpie, corvid, murder of crows
eagle: eagle, hawk, eagle|hawk screech|cry, bird of prey, osprey, kite~, buzzard
falcon: falcon, falconer, falconry, kestrel, peregrine
songbird: bird, songbird, chirp, birdsong, bird song|chirp|sing|tweet|call, tweet, nightingale, robin, sparrow, finch, canary, lark, wren, blackbird, cuckoo bird
rooster: rooster, cockerel, cock crow, cock a doodle doo, cockadoodledoo, rooster crow
hen: hen, chicken, cluck, chick, poultry, coop
duck: duck, quack, mallard, duckling
goose: goose, geese, honk~, gander
swan: swan, heron, crane bird, stork, flamingo
seagull: seagull, gull, albatross, tern
vulture: vulture, condor, carrion bird
parrot: parrot, macaw, cockatoo, squawk, polly
pigeon: pigeon, dove, coo
peacock: peacock, pheasant
turkey: turkey, gobble, turkey gobble
woodpecker: woodpecker, pecking, peck
flock-takes-off: flock, flock of bird, bird fly|flock|takeoff|scatter|flush, startled bird
wing-flap: wing flap|beat|flutter, wing, flap, flutter, bird|angel wing, flapping`,

  critters: `
snake: snake, serpent, cobra, viper, python, snake hiss, anaconda, hiss~
rattlesnake: rattlesnake, rattle snake, snake rattle, rattler
lizard: lizard, gecko, iguana, chameleon, salamander, newt, komodo, reptile
crocodile: crocodile, alligator, croc, gator
frog: frog, toad, croak, ribbit, bullfrog, tadpole
turtle: turtle, tortoise, terrapin
spider: spider, tarantula, spider crawl|skitter|web, cobweb, arachnid, skitter
scorpion: scorpion, stinger
bee-swarm: bee, wasp, hornet, bee swarm|buzz|hive, beehive, hive, bumblebee, insect swarm, locust, swarm of insect
fly: fly, housefly, fly buzz, flies buzz, gnat, buzz~, dragonfly, horsefly
mosquito: mosquito, stirge
cricket: cricket, grasshopper, cricket chirp|night, chirping cricket
cicada: cicada, cicada buzz|summer
beetle: beetle, scarab, cockroach, ladybug, insect, bug~, ant
centipede: centipede, millipede, creepy crawly
worm: worm, maggot, leech, larva, earthworm, grub
snail: snail, slug, slither~
whale: whale, whale song|call, orca, humpback, narwhal, walrus
dolphin: dolphin, porpoise, dolphin click
shark: shark, megalodon, jaws, great white
seal: seal bark, sea lion, seal animal, seal pup
fish: fish, fish splash|flop|jump, trout, salmon, piranha, eel, koi
crab: crab, lobster, crayfish, crustacean, claw click
octopus: octopus, squid, cephalopod, octopus ink
jellyfish: jellyfish, medusa jelly, coral, anemone`,

  monsters: `
dragon: dragon, drake, wyrm, dragon roar|breath|growl|fire|wing|fly, smaug, dragonborn, hatchling
wyvern: wyvern, pterodactyl, pteranodon, roc
hydra: hydra, many headed, multi headed
goblin: goblin, gremlin, hobgoblin, bugbear, redcap, goblin laugh|chatter
kobold: kobold, tucker
orc: orc, uruk, half orc, warcry orc, horde
gnoll: gnoll, beastman, beastmen, ratman, ratfolk
lizardfolk: lizardfolk, lizardman, lizardmen, yuan ti, snake people, naga, kuo toa
ogre: ogre, oni, brute
troll: troll, troll roar
giant: giant, titan, colossus, giant step|footstep|walk|roar, goliath, jotun, frost|fire|stone|hill giant, monster|giant|beast|creature|troll|ogre|heavy footstep|step|stomp|walk
cyclops: cyclops, one eyed
minotaur: minotaur, bull man, labyrinth~
centaur: centaur, satyr
griffin: griffin, gryphon, griffon, hippogriff, sphinx
phoenix: phoenix, firebird, fire bird
unicorn: unicorn, kirin
pegasus: pegasus, winged|flying horse
basilisk: basilisk, cockatrice, petrify, petrification
manticore: manticore
chimera: chimera, chimaera
cerberus: cerberus, three|multi headed dog
kraken: kraken, leviathan, giant octopus|squid, sea monster
sea-serpent: sea serpent|dragon|snake, loch ness, nessie, water dragon
giant-spider: giant spider, shelob, spider queen|monster|boss, drider, ettercap, phase spider
burrowing-worm: purple worm, sand|giant worm, sandworm, burrow, burrowing, bulette
slime: slime, ooze, gelatinous cube, blob, jelly, goo, pudding, squelch, slimy
mimic: mimic, chest monster
golem: golem, stone|clay|iron golem, construct, living statue, statue move
elemental: elemental, fire|water|air|earth elemental, djinn, genie, efreeti
treant: treant, ent, tree man|monster|walk, dryad, living tree
harpy: harpy, siren song, harpies, siren call
gorgon: gorgon, medusa
werewolf: werewolf, lycanthrope, werewolf howl|transform|growl, wolfman, lycan, werebear, wererat
yeti: yeti, sasquatch, bigfoot, abominable snowman, wendigo
gargoyle: gargoyle, stone demon
owlbear: owlbear, owl bear
many-eyed-orb: beholder, eye tyrant, floating|many eye, spectator, gazer
tentacled-mind-eater: mind flayer, illithid, cthulhu, eldritch horror, old one, aboleth, elder brain
dinosaur: dinosaur, rex, raptor, velociraptor, trex, tyrannosaurus, dino, jurassic
fairy: fairy, pixie, sprite, faerie, fae, fey, tinkerbell, fairy dust|wing|laugh, nymph
monster-swarm: swarm, monster horde|swarm|pack, horde of monster`,

  undead: `
skeleton: skeleton, skeleton rattle|walk|warrior|archer, undead~, bonewalker, skeletal
zombie: zombie, walking dead, zombie moan|groan|growl|bite|horde, undead moan, rotting
ghoul: ghoul, ghast, wight, corpse eater
ghost: ghost, spirit, phantom, spectre, specter, poltergeist, haunt, wail~, ghost moan|wail, apparition, ghostly~, spectral~
wraith: wraith, nazgul, ringwraith, shade, shadow demon
banshee: banshee, banshee scream|wail
lich: lich, demilich, acererak, lich king
vampire: vampire, dracula, nosferatu, strahd, vampire bite|hiss, bloodsucker
mummy: mummy, pharaoh, sarcophagus open
death-knight: death|dark|black knight, headless horseman, dullahan, revenant
skull: skull, skull crack|crush, cranium
grave-hand: grave rise|hand|burst|dig, rise from grave, hand from grave, undead rising
haunting-whisper: haunting|ghostly|ghost|creepy|eerie|spooky|demonic|dark whisper, haunting, dissonant whisper, voices in head
possessed-doll: doll, possessed doll, puppet, creepy doll, marionette, chucky, annabelle, ventriloquist, dummy~
demon: demon, demonic, balor, fiend, demon growl|voice|roar|laugh, daemon, possessed, succubus, incubus
devil: devil, satan, lucifer, asmodeus, mephisto, diablo, pit fiend, tiefling
imp: imp, quasit, homunculus, imp laugh
hellhound: hellhound, hell hound, demon dog, barghest, shadow hound
angel: angel, angelic, seraph, cherub, angel choir, archangel, celestial, valkyrie, deva, halo
cultist: cultist, cult, cult chant, acolyte, dark priest
reaper: reaper, grim reaper, soul reaper, soul, soul steal
will-o-wisp: will wisp, wisp, willowisp, spirit light, ghost light, firefly`,

  voices: `
laugh: laugh, laughter, chuckle, haha, crowd|man|woman|audience laugh, guffaw, ha ha
evil-laugh: evil|villain|maniacal|witch|sinister|demonic|mad|creepy laugh|laughter, cackle, mwahaha, muahaha, witch cackle, maniacal
giggle: giggle, child|children|kid|girl laugh|giggle, tee hee, snicker, children play
scream: scream, shriek, screech~, woman|man|female|male scream, wilhelm, terror scream, howie
shout: shout, yell, holler, man|woman shout, call out, hey, order~, argue, argument
battle-cry: battle|war cry, warcry, war shout, barbarian rage, rage, roar human, for glory, warrior shout, berserk, barbarian
grunt: grunt, effort, strain, ugh, exertion, attack grunt, heave
pain: pain, hurt, ouch, groan, injured, wounded, ow, agony, moan, male|female|man|woman pain|hurt, wound
death-rattle: death~, death|dying rattle|gasp|groan|cry|breath, dying, last breath, player|man|woman|enemy death|die, die, death scream
sob: sob, cry, weep, tears, sniffle, crying~, man|woman cry, whimper, sad cry
baby-cry: baby, baby cry|laugh|babble, infant, newborn, toddler
gasp: gasp, surprise, shock~, inhale, startled
sigh: sigh, relief, exhale, phew
breathing: breath, breathing, breathe, heavy|deep breath, pant, wheeze, out of breath, darth
cough: cough, clear throat, throat clear, sick, plague~
sneeze: sneeze, achoo, sniff, blow nose
snore: snore, sleep, snoring, asleep, long rest, nap
yawn: yawn, tired, sleepy
burp: burp, belch, hiccup, vomit, puke, retch, barf, stomach growl|rumble
kiss: kiss, smooch, smack lip, make out
whistling: whistling, human|man|finger|lip whistle, wolf whistle, whistle~, whistle tune|melody
whisper: whisper, murmur voice, whispering, secret~, mutter
hum: hum, humming, human hum, lullaby, hum tune|melody
hush: hush, shush, shh, shhh, quiet, silence, be quiet
speech: speech, voice, talk, narrator, narration, speak, dialog, dialogue, conversation, greeting, hello, announcer, vocal~, chatter
chant: chant, monk|gregorian|tribal|throat chant|sing, gregorian, throat singing, incantation, mantra, monk
creature-growl: growl, snarl, creature, monster, beast, roar, monster|creature|beast|animal growl|roar|snarl|scream|attack|breath, abomination
boo: boo, crowd boo, jeer, heckle`,

  movement: `
steps-on-stone: footstep, step, walk, footstep|step|walk|boot stone|dungeon|tile|concrete|marble|cave|cobblestone|pavement|hall|rock, pace, footfall
steps-on-wood: footstep|step|walk|boot wood|wooden|plank|floorboard|floor|deck|creak, floorboard creak, creaky floor
steps-on-gravel: footstep|step|walk|boot gravel|pebble|dirt|sand|road, gravel
steps-in-snow: footstep|step|walk|boot|crunch snow|ice, snow crunch|step
steps-in-grass: footstep|step|walk|boot|run grass|leaf|leaves|forest|field|bush, grass
steps-in-mud: footstep|step|walk|boot mud|swamp|squelch|marsh|bog
steps-in-water: footstep|step|walk|wade|boot water|puddle|wet|stream, wade
running: run, sprint, running footstep, jog, footstep|step run|fast, dash~, run away, flee
sneaking: sneak, tiptoe, stealth, creep, quiet step|footstep, stalk, prowl, thief|rogue step
marching: march, marching footstep|step|boot, parade step, military|soldier step|boot
stairs: stair, staircase, step|walk|run stair|upstairs|downstairs, upstairs, downstairs, spiral stair
jump: jump, leap, hop, vault, double jump, somersault
landing: land, landing, jump land, touchdown, land thud
climbing: climb, scramble, rock climb, climb wall|rope|ladder, grapple
rope-swing: rope swing, grappling hook, swing rope, zipline, vine swing, grapple hook
dodge-roll: dodge, roll dodge, dodge|combat|ground roll, tumble, acrobatics
crawl: crawl, crawling, drag body, squeeze through
swimming: swim, paddle~, swim stroke, tread water, dive~
slide: slide, skid, slip, slide down, sled
long-fall: fall, falling, long fall, plummet, freefall, fall scream|cliff, pit fall
cloth-rustle: cloth, cloth rustle|movement|move, fabric, foley~, clothing, clothes, undress, dress
cape-swirl: cape, cloak, cape|cloak swirl|swish|whoosh|flap, robe
armoured-walk: armour|armor|armored|armoured walk|step|footstep|run|move, knight walk|step, knight, clank~, paladin`,

  doors: `
door-opens: door, door open|unlock|handle|knob, open door, doorway, gate~
door-slam: door slam|close|shut|bang|slammed, slam door, shut|close door, slam
creaking-door: creak door, creaky|squeaky|old|rusty|haunted door, door creak|squeak, creak, creaking, hinge, door hinge
knock: knock, knock door|wood, door knock|pound, pound door, knocker, rap door
iron-gate: iron|metal|cemetery|garden gate, gate open|close|creak, gate, metal door, jail|prison|cell door
portcullis: portcullis, castle gate, raise|lower gate, gate raise|lower|drop
drawbridge: drawbridge, draw bridge, lower bridge, bridge lower|raise
trapdoor: trapdoor, trap door, hatch, cellar door
secret-wall: secret|hidden|stone door|passage|wall, stone slide|slab|drag|grind|move|scrape, sliding stone, stone door slide|open|move|close|grind, hidden room, tomb open
padlock: lock, padlock, lock click|close|door, bolt door, deadbolt, latch, shackle, door lock, lock turn, mechanical lock, turn lock
key: key, key turn|lock|ring|jingle|drop, unlock, keychain, keyring, turn key
lockpick: lockpick, lock pick, pick lock, lockpicking, thieves tool, pick a lock, safe crack
chain-rattle: chain, chain rattle|drag|clank|move|jingle, rusty chain, chained, shackle rattle
lever: lever, switch, pull lever, lever pull, toggle, crank
stone-button: stone button, wall button, push stone, puzzle, puzzle solve, mechanism~
pressure-plate: pressure plate, trap trigger|activate, trigger plate, floor plate|tile
gears: gear, cog, cogwheel, machinery, gear turn|grind, mechanism, mechanical, machine, steampunk
clockwork: clockwork, wind up, automaton, windup toy, music mechanism, spring wound
winch: winch, pulley, capstan, windlass, winch rope, hoist, crane
spike-trap: spike trap, spike, trap spike, floor spike, stake trap
dart-trap: dart trap, poison dart, arrow|dart trap, dart
blade-trap: blade|axe|pendulum|saw trap, swinging blade|axe, pendulum
falling-rocks: falling|fall rock|ceiling|boulder, ceiling collapse, cave in, rock trap, boulder trap
cage: cage, cage door|drop|rattle, jail, imprison, cell~
pit: pit, pit trap, abyss, chasm, hole
bear-trap: bear trap, snare, trap snap, jaw trap, trap, foothold, trap spring|close|set
tripwire-alarm: tripwire, trip wire, alarm trap, wire snap, trap alarm`,

  home: `
mug-clink: mug, tankard, cheers, clink, mug|beer|glass|tankard|cup clink|cheers|toast, beer, ale, mead, tavern~
pouring-drink: pour, pour drink|water|wine|beer|ale|liquid|tea, wine, pouring liquid, goblet, whiskey, rum
gulp: gulp, swallow, sip, slurp, drink, glug, chug
chewing: chew, eat, munch, bite, crunch food, eating, apple bite, food, meal, feast, gnaw, chomp
cutlery: cutlery, fork, spoon, plate, silverware, dish, dining, dinner, knife and fork, utensil
glass-shatter: glass, glass shatter|break|smash|crash, shatter, window break|smash, break|smash glass|window|bottle, bottle break|smash
uncorked-bottle: cork, uncork, bottle open|pop, champagne, open bottle, cork pop, bottle
cauldron: cauldron, brew, bubbling|boiling|witch pot|cauldron|brew, boil, potion brew|bubble, alchemy, stew, soup, simmer
kettle: kettle, teapot, tea kettle, tea, kettle whistle|boil, coffee, teapot|kettle|tea whistling, whistling teapot|kettle
frying-pan: frying|fry|frypan pan, sizzle, fry, bacon, cook, skillet, grill, frypan, cooking
chopping: chop vegetable|food|board|meat, cutting board, cleaver, butcher, chop chop
chair-scrape: chair, stool, chair scrape|drag|creak|move|slide, drag furniture, furniture, bench
table-flip: table, table flip|break|crash|slam, flip table, table bang
bed-creak: bed, bed creak|spring|squeak, mattress, hammock, pillow
broom: broom, sweep floor, sweeping, brush~, mop, broomstick, witch broom
candle: candle, candle blow|light|out, blow out candle, candelabra, chandelier, wax~
match-strike: match, match strike|light, lighter, strike match, flint, tinderbox, flint and steel, zippo
lantern: lantern, lamp, oil lamp, lantern squeak|swing|light, lamplight
clock-tick: clock, tick tock, clock tick, pocket watch, stopwatch, ticking clock, tick~, wristwatch
clock-chime: grandfather clock, clock chime|strike|bell|tower|midnight, chime of midnight, midnight, big ben
curtain: curtain, drape, curtain open|close|pull, blind, theatre curtain
window: window, window open|close|shutter, shutter, sash
crashing-dishes: dish crash|break, plate break|smash|crash, pot and pan, pan clatter, crockery, clatter, pottery|vase|ceramic|pot break|smash, vase
bath: bath, bathtub, tub, faucet, tap, wash, wash hand, sink, scrub
laundry: laundry, washboard, wring, washing line, wet cloth`,

  treasure: `
coins: coin, coin drop|flip|toss|jingle|fall, gold, money, gold coin, silver, coin toss, currency, loot~, pay, copper, payment
coin-purse: coin|money|gold purse|pouch|bag|sack, purse, wallet, moneybag, bribe
gold-pile: treasure, gold pile|hoard|treasure, hoard, pile gold|coin, treasure pile|hoard, riches, loot, jackpot
gem: gem, jewel, diamond, ruby, emerald, gemstone, crystal, sapphire, shard, crystal shimmer
ring: ring, magic ring, one ring, ring drop, engagement ring
crown: crown, tiara, king, queen, royal, scepter, throne, prince, princess
chest: chest, chest open|close|unlock|creak, treasure chest, open|close chest, coffer, strongbox, box open, lid, trunk, box
potion-drink: potion, drink|use|sip|quaff potion|elixir, potion drink|gulp, elixir, health|mana|healing potion, antidote, flask~
potion-throw: potion|flask|vial throw, throw potion|flask|vial, alchemist fire, holy water, splash potion
broken-vial: vial|potion|flask break|smash|shatter, broken vial|potion|flask|bottle, potion bottle break|smash|shatter, vial, test tube, beaker
backpack: backpack, bag, rucksack, bag open|rummage|zip, inventory, knapsack, satchel, luggage, bag of holding
pouch: pouch, component pouch, leather pouch|bag, belt pouch, sack
scroll-unrolls: scroll, scroll unroll|open|roll|unfurl, parchment, unroll, unfurl, papyrus
map: map, map open|unfold, treasure|world map, atlas, navigation, compass
book: book, book open|close|drop|shut|slam, open|close book, journal, diary, library~, tome open
page-turn: page, page turn|flip, turn page, flip page, leaf through, paper turn|flip, book page
quill: quill, write, quill write|scratch, pen, writing, ink, signature, pencil, scribble, handwriting, scribe
wax-seal: wax seal, seal letter|stamp, stamp, seal, signet, sealing wax, rubber stamp
letter: letter, envelope, mail, letter open, note paper, message, postcard, paper, telegram
amulet: amulet, necklace, pendant, locket, talisman, jewelry, jewellery, medallion, holy symbol, charm bracelet
herbs: herb, plant pick, herbalism, pick herb|plant|flower, harvest, forage, gather, root, bouquet, seed
equip: equip, equip item|weapon|gear|armor|armour, gear up, unequip, wear, belt, buckle, strap, leather
pick-up: pickup, pick up, item get|pickup|collect, collect, treasure|item|loot pickup, grab, acquire, obtain, take item
drop: drop, drop item, item drop, object drop, place item, put down, drop object, discard, metal|steel|iron pipe, pipe fall|drop, object fall`,

  craft: `
anvil: anvil, blacksmith, blacksmith hammer, forge, smith, anvil hit|strike|hammer, hammer anvil|metal, forging, smithing, metalwork, craft~
bellows: bellow, forge bellow, furnace, smelter, blast furnace, smelt
quench: quench, quench steel|metal|blade, hot metal water, metal cool, cool metal, temper steel
saw: saw, sawing, hacksaw, handsaw, saw wood, circular saw, lumber mill, sawmill
hammer-and-nail: hammer, nail, hammer nail|wood, hammering, carpenter, carpentry, construction, build, repair, tool, workshop
chisel: chisel, sculpt, carve, stonemason, stone carve|chisel, sculptor, whittle, carving, engrave
pickaxe: pickaxe, pick axe, mining, mine, miner, pickaxe hit|rock, dig rock, ore, quarry
shovel: shovel, dig, spade, bury, dig grave|dirt|hole, digging, burial, excavate
wood-chop: wood chop|chopping, chop|split|cut wood|log|tree|firewood, lumberjack, woodcutter, firewood, axe tree|wood, log split
tree-fall: tree fall|crash|falling, timber, fall tree, felled tree, falling tree, tree down
loom: loom, weave, weaving, spinning wheel, spindle, yarn, tailor
needle-and-thread: needle, sew, thread, stitch, suture, scissors, snip, sewing machine
pottery-wheel: pottery, pottery wheel, clay, potter, kiln
millstone: mill, millstone, windmill, watermill, water wheel, grain, flour, grind, mortar and pestle, pestle
fishing-reel: fishing, fishing reel|rod|cast|line, fish catch, angler, reel, catch fish
ladder: ladder, ladder climb, rung, scaffold
rope-creak: rope, rope creak|tighten|pull|snap|tie, knot, noose, tie up, tightrope, stretch~
plough: plough, plow, till, farm tool, hoe, rake, farming
rolling-barrel: barrel, barrel roll|open|break, keg, cask, roll barrel
crate-break: crate, crate break|open|smash, wood break|smash|crash|crack|impact|hit, break crate|box|barrel, smash wood|box, splinter, box break|smash
plank-snap: plank, plank snap|break, board snap|creak, wood snap|creak, wooden, wood, timber creak`,

  weather: `
rain: rain, rain loop|roof|window|tent|light|heavy, rainfall, drizzle, downpour, raindrop, shower rain, umbrella, monsoon
thunder: thunder, thunder rumble|crack|roll, thunderstorm, storm, distant thunder, stormy
lightning-strike: lightning, lightning strike|bolt|hit, electric shock, electricity, electric, shock, zap, spark, electrocute, shocking grasp, thunderbolt, static shock
wind-gust: wind, gust, breeze, windy, wind loop|blow, draft, blow
howling-wind: howl wind, howling, gale, wind howl|whistle|moan, eerie wind, cold wind, wind mountain
hail: hail, hailstone, sleet, hailstorm
snowfall: snow, snowfall, snowflake, winter, snow fall, christmas, cold, chill
tornado: tornado, twister, cyclone, hurricane, whirlwind, vortex
rustling-leaves: leaf, leaves, leaf rustle, rustle leaf|leaves, foliage, rustle, tree~, tree rustle|wind, autumn
branch-snap: branch, twig, branch|twig|stick snap|break|crack, stick, snap~
bush-rustle: bush, bush rustle, shrub, undergrowth, hedge, thicket, bush move
vines: vine, entangle, vine grow|creep|whip, plant grow, root grow, ivy, thorn, thorn whip, plant~
mushroom: mushroom, fungus, spore, toadstool, myconid, fungi
flower-bloom: flower, bloom, blossom, rose, flower open|bloom|grow, petal, druidcraft, spring~, grow
sunrise: sun, sunrise, sunlight, dawn, morning, daybreak, sunset, day~
moon: moon, moonlight, full moon, lunar, night, eclipse
falling-star: falling|shooting star, star, wish, twinkle, starlight, stardust
meteor: meteor, meteor swarm|shower|strike|impact, comet, asteroid, meteorite
rainbow: rainbow, double rainbow, prism, prismatic, colour spray, color spray`,

  nature: `
flame: fire, flame, burn, blaze, burning, fire loop|crackle|whoosh|ignite|breath, ignite, flammable, fiery
campfire: campfire, camp fire, bonfire, fireplace, hearth, fire crackle, fire pit, log fire, camp~
torch: torch, torch light|ignite|burn|swing, light torch, sconce, torchlight
inferno: inferno, house|forest|big|massive|huge|large|raging fire, wildfire, fire raging, arson, conflagration, fire burning building
embers: ember, ash, cinder, coal, smolder, smoulder
extinguish: extinguish, fire extinguish|out|extinguisher, put out fire, douse, snuff
steam-hiss: steam, steam hiss|vent|release|burst, vapor, vapour, pressure release, valve, pipe
smoke: smoke, smoke bomb|puff, fog, mist, smoke grenade, pipe smoke, puff
water: water, liquid, water move|loop|sound, aqua, fountain
drip: drip, drop water, water drip|drop, leak, leaky, dripping, droplet, cave drip
splash: splash, water splash, plop, plunge, dive, fall water, big splash, jump water, cannonball splash
wave: wave, wave crash|beach|ocean|sea|shore, ocean, sea, surf, beach, shore, tide, coast, seaside
waterfall: waterfall, water fall, cascade, rapids
stream: stream, river, brook, creek, babbling brook, river flow, flowing water, water flow|stream|run
bubbles: bubble, underwater bubble, underwater, bubble pop|underwater, gurgle, scuba, diving, fizz, soda
whirlpool: whirlpool, maelstrom, drain, water swirl, drain water
ice-crack: ice, ice crack|break|shatter, crack|break|cracking ice, icy, glacier, thin ice, ice cube
avalanche: avalanche, snow slide|collapse, snowslide
landslide: landslide, rockslide, rock slide|fall|tumble|avalanche, rockfall, mudslide, collapse building|wall|cave, rubble, debris
earthquake: earthquake, quake, tremor, ground shake|crack|rumble|split, earth shake|shaking, seismic, fissure
crumbling-rock: rock, stone, rock crumble|break|crack|hit|impact|smash, crumble, stone crumble|break|crack|impact, gravel fall, pebble, brick, wall break
rolling-boulder: boulder, boulder roll, rolling stone|rock, rock roll
pouring-sand: sand, sand pour|fall|slide, hourglass, quicksand, dust, dune
mud: mud, mud squelch|splash, swamp, bog, marsh, quagmire, muck
lava: lava, magma, lava flow|bubble, molten
geyser: geyser, hot spring, water burst|spout, blowhole
volcano: volcano, eruption, volcanic, erupt, volcano erupt`,

  travel: `
cart: cart, wagon, horse|ox|wooden cart|wagon, cart wheel, wagon wheel, wheel, wheelbarrow, chariot, minecart, mine cart, caravan
carriage: carriage, horse carriage, coach, stagecoach, hansom
ship: ship, boat, sailing ship, galleon, ship sail|sea, vessel, pirate, pirate ship, frigate, sailor
rowing: row, rowing, rowboat, oar, row boat, paddle, canoe, kayak, gondola, raft
sail: sail, sail flap, canvas, mast, flag flap, flag, banner, sail unfurl, tent flap, tent
anchor: anchor, anchor drop|raise|chain, moor, weigh anchor
hull-creak: hull, ship|boat creak wood|plank|timber, ship|boat|hull creak|wood|hull|groan, creak ship|hull, below deck, rigging
airship: airship, zeppelin, sky ship, skyship, blimp, spelljammer
balloon: balloon, hot air balloon, balloon pop|inflate|deflate, burner
train: train, locomotive, train pass|track|move|chug, railway, railroad, steam train|engine, tram, rail
steam-whistle: steam|train|factory|boat whistle, train horn
car: car, car pass|drive|door|by, vehicle, automobile, drive, traffic, taxi
car-horn: car|truck|vehicle horn|honk, honk, traffic horn, horn honk
engine-start: engine, engine start|idle|rev, start engine|car, car start, ignition, motor, rev
tyre-screech: tyre|tire screech|squeal|skid, brake, car skid|brake|drift, screech tyre|tire, drift, handbrake
car-crash: car crash|accident|wreck, vehicle crash, crash, collision, wreck, accident
motorcycle: motorcycle, motorbike, harley, moped, scooter, dirt bike, chopper bike
truck: truck, lorry, bus, tractor, van, bulldozer, digger, tank, garbage truck
bicycle: bicycle, bike, bicycle bell, bike bell, cycling, pedal, cycle
helicopter: helicopter, chopper, heli, rotor
aeroplane: airplane, aeroplane, plane, propeller, biplane, propeller plane, plane pass|land|takeoff
jet: jet, fighter jet, jet flyby|engine|pass, airliner, airplane jet, flyover, takeoff
submarine: submarine, sub dive, periscope, dive klaxon
sleigh: sleigh, sled, sleigh bell, jingle bell, dog sled, santa, ski, skate, sledge
lift: elevator, lift, elevator ding|door|move, escalator, cable car, platform move`,

  instruments: `
drum: drum, snare, drum hit|beat|loop, percussion, bongo, tom, bass drum, djembe, conga, kick drum, tabla, taiko~
war-drum: war|battle|tribal|orc|taiko drum, drums of war, taiko, timpani
tambourine: tambourine, tamborine, jingle, timbrel
cymbal: cymbal, cymbal crash|swell|roll, hi hat, hihat, crash cymbal
lute: lute, lute strum|melody, mandolin, bard, banjo, ukulele, bouzouki, oud, balalaika
harp: harp, harp gliss|glissando|strum, lyre, dulcimer, zither, koto
violin: violin, fiddle, viola, string, violin screech|stab, pizzicato, strings
cello: cello, double bass, contrabass, viol, upright bass
guitar: guitar, acoustic guitar, guitar strum|chord|pluck, strum, chord
electric-guitar: electric|metal|rock guitar, guitar riff|distortion|solo, riff, heavy metal, rock music, power chord, bass guitar
flute: flute, recorder, piccolo, flute melody, tin whistle, penny whistle, fife, clarinet, oboe, ocarina, bassoon, saxophone
pan-pipes: pan pipe|flute, panpipe, zampona, syrinx
bagpipes: bagpipe, bag pipe, celtic pipe, scottish, highland
trumpet: trumpet, bugle, cornet, brass, trumpet call, brass stab|hit
french-horn: french horn, tuba, brass horn, euphonium
trombone: trombone, trombone slide
organ: organ, pipe|church organ, organ chord, harpsichord, harmonium
piano: piano, piano chord|note|key|melody, keyboard music, grand piano, honky tonk, synth, synthesizer
music-box: music box, creepy music box, jewelry box, wind up music, carousel
accordion: accordion, concertina, squeezebox, polka, harmonica
hurdy-gurdy: hurdy gurdy, drone music, nyckelharpa
sitar: sitar, indian music, sarod, shamisen, erhu
xylophone: xylophone, marimba, glockenspiel, vibraphone, celesta
triangle: triangle, triangle ding|ting
choir: choir, choral, choir ah|sing, chorus, sing, hymn, singer, opera, song, soprano, singing
didgeridoo: didgeridoo, didge, jaw harp, jews harp
singing-bowl: singing|tibetan bowl, meditation, zen, tibetan
kalimba: kalimba, thumb piano, mbira, rain stick, shaker, maraca`,

  signals: `
bell: bell, ding, dinner bell, bell ring|ding|toll, service bell, tinkle, bell tree
church-bell: church|cathedral|tower|temple|funeral bell, bell toll|tower, toll, tolling, bell far
hand-bell: hand|small|little bell, handbell, school bell, servant bell, cat bell
doorbell: doorbell, door bell|chime|buzzer, ding dong
ship-bell: ship|boat bell, buoy, nautical bell, bell buoy
gong: gong, gong hit|strike, tam tam
wind-chimes: wind chime, chime, bell chime, chime wind, windchime
war-horn: war|battle|orc|viking horn, warhorn, horn of war, horn blow, horn, gjallarhorn, horn call, blow horn, horn of gondor
hunting-horn: hunting horn, hunt, tally ho, fox hunt, post horn
fog-horn: foghorn, fog|ship|boat|ferry|tug horn, ship blast, lighthouse
town-crier: town crier, crier, hear ye, oyez, proclamation, herald, announcement
siren: siren, air raid, air raid siren, alarm, alert, tornado siren, klaxon, red alert, warning, evacuation
alarm-clock: alarm clock, wake up, clock alarm, digital alarm
buzzer: buzzer, buzz wrong, game show, wrong buzzer, buzzer wrong, quiz
referee-whistle: referee|police|coach|sport|train conductor whistle, whistle blow, referee, whistle
fanfare: fanfare, trumpet|royal|brass|victory fanfare, victory, royal entrance, triumphant, medieval fanfare, triumph
countdown: countdown, count down, three two one, final countdown, count`,

  crowds: `
applause: applause, clap, clapping, standing ovation, ovation, audience clap, slow clap, audience
cheer: cheer, crowd cheer|roar|celebrate, hooray, hurrah, huzzah, yay, celebrate, celebration, crowd~, stadium
murmur: crowd murmur|talk|chatter|ambience|walla, tavern crowd|chatter|ambience, crowd, walla, murmur, people talk, inn chatter, bar crowd, busy room, tavern, inn, pub, restaurant
panic: panic, crowd panic|scream|run, riot, chaos, screaming crowd, stampede people, evacuate, people scream
crowd-gasp: crowd|audience gasp|shock|ooh|surprise, ooh, aww, collective gasp
torch-mob: angry mob|crowd|villager, mob, pitchfork mob, lynch, protest, revolt, uprising, villager
market-barker: market, vendor, merchant, barker, market crowd|vendor|stall, hawker, shopkeeper, bazaar, trader, sell, peddler
prayer: prayer, pray, amen, preacher, sermon, cleric, church, priest, worship, mass~, nun
wedding: wedding, wedding march|bell, marriage, bride
funeral: funeral, funeral march, coffin, casket, mourning, coffin lid|close|open, eulogy
coronation: coronation, long live king|queen, crowning, crown king
toast: toast, raise glass, speech toast
gavel: gavel, judge, court, order in court, auction, verdict, sold, trial
town-guard: guard, halt, city|town guard, watchman, who goes there, sentry, guard shout|alert, patrol, soldier
army-march: army, army march|walk, troop, soldier march|walk, legion, military march, battalion, marching army
cavalry-charge: cavalry, cavalry charge|horn, charge, horse charge, knight charge, joust, charge horn
guillotine: guillotine, execution, beheading, executioner, hang~, gallows, hanging
parade: parade, marching band, carnival, circus, festival, fair
fireworks: firework, fireworks, firecracker, sparkler, new year, crackers, fireworks finale`,

  table: `
dice: dice, die, dice roll|throw|shake, roll dice|die, dice tray, yahtzee, roll~
twenty-sided-die: dtwenty, natural twenty, nat twenty, critical roll, twenty sided, polyhedral
card-shuffle: card, card shuffle|deal|flip|draw, shuffle, deck of cards, deck of many things, poker, tarot, deal card, casino
miniature: miniature, mini, figurine, chess, board game, game piece, chess move, pawn, token, meeple
click: click, button, button click|press, ui click, mouse click, press button, interface, ui, tap~, select, touch
hover: hover, ui hover, rollover, mouse over, highlight
confirm: confirm, accept, ok, yes, correct, success~, submit, positive, approve, right answer
cancel: cancel, back, decline, close ui|window|menu, deny, no, dismiss, exit, reject
error: error, error beep|buzz, wrong, invalid, fail, incorrect, negative, access denied, failure, mistake
notification: notification, notify, alert ding|chime, message tone|alert, reminder, ping~, email, inbox
level-up: level up, levelup, rank up, promotion, experience, xp, upgrade, level~, gain level
quest-start: quest start|accept|new|begin, quest, new quest|mission, adventure, mission start, mission
quest-complete: quest|mission|objective|level|stage complete|finish|clear, objective, mission accomplished, complete, victory jingle, win, you win, winner
achievement: achievement, trophy, achievement unlock, reward, award, medal, bonus, prize
save: save, save game, checkpoint, game save, autosave
menu: menu, menu open|close|select, pause menu, settings, open menu, options, pause
timer: timer, time up, timer end|tick, egg timer, time out, hourglass timer
initiative: initiative, roll initiative, combat start, encounter, battle start, fight start, encounter start, start combat
turn-start: turn start, your turn, next turn, new turn, end turn, round start, new round, next round, turn~
game-over: game over, defeat, lose, you lose|died, party wipe, tpk, loser, gameover, lose life
power-up: powerup, power up, buff pickup, boost, stat up, arcade, retro, chiptune, extra life
pop: pop, bubble wrap, plop pop, balloon burst, popcorn
swipe: swipe, ui swipe|slide|whoosh, screen transition, transition, scroll ui
typing: type, typing, keyboard type, typewriter, keyboard, text scroll|type, computer keyboard`,

  dread: `
jump-scare: jump scare, jumpscare, scare, scary, horror hit|stinger|sting|stab, horror, spooky, fright, stinger, creepy, terror, halloween, boo scare
heartbeat: heartbeat, heart beat, heart, pulse heart, heart pound, beating heart
scratching: scratch, scratch door|wall|claw, claw, nail on chalkboard, chalkboard, claw scratch|scrape, talon
knife-scrape: knife scrape|drag, metal scrape|drag|screech, scrape metal, blade scrape|drag
opening-eye: eye, eye open|blink, blink eye, watch~, spy, eyeball, true sight
passing-shadow: shadow, shadow pass, lurk, lurking, dark presence, presence, ominous, dark~
bone-rattle: bone, bone rattle|shake|drop, bone clatter, rattle bone, bones
gore: gore, flesh, flesh rip|tear|eat, gory, gut, intestine, brain, meat, autopsy, flesh wound, mutilate, organ rip
tentacle: tentacle, tentacle slither|squirm|grab, slither, writhe, squirm
madness: madness, insanity, insane, crazy, sanity, asylum, delirium, nightmare, confusion, dizzy
tension-sting: tension, suspense, dramatic, drama, dun dun dun, tension riser|sting, revelation, plot twist, thriller, mystery, sting
flatline: flatline, ekg, ecg, heart monitor, defibrillator, hospital monitor, life support
chainsaw: chainsaw, chain saw, texas
mirror-crack: mirror, mirror crack|break|shatter, broken mirror, bloody mary, reflection`,

  modern: `
phone-ring: phone, telephone, phone ring|call|pick|dial, ringtone, old phone, rotary, cell phone, dial tone
phone-buzz: phone|mobile vibrate|buzz|vibration, vibrate, text message, sms, smartphone, vibration, mobile
hang-up: hang up, phone hang|down|slam, busy tone, end call, disconnect
camera-shutter: camera, camera shutter|click|flash, photo, photograph, polaroid, shutter click, snapshot
printer: printer, print, fax, scanner paper, copier, dot matrix, photocopier
radio-tuning: radio, radio tune|static|tuning, walkie talkie, tuning radio, am radio, broadcast, morse, morse code
television: television, tv, tv static|on|off, remote control, news intro
light-switch: light switch|on|off, lamp switch, fluorescent, light bulb, bulb, neon hum
power-down: power down|off|outage|cut, shutdown, shut down, blackout, turn off, battery
generator: generator, power on, power plant, transformer, electrical hum, machine hum, fuse box, electric hum
drill: drill, power drill, dentist, jackhammer, power tool, screwdriver, wrench, ratchet
vacuum: vacuum, vacuum cleaner, hoover, hair dryer, blender, fan, air conditioner, lawnmower
microwave: microwave, microwave beep|ding, oven, fridge, refrigerator, dishwasher, washing machine
toilet-flush: toilet, flush, toilet flush, urinate, pee, plunger, bathroom
shower: shower, shower run|water, sprinkler, hose
zip: zip, zipper, zip up, velcro, duct tape, tape rip
crumpled-paper: crumple, paper crumple|rip|tear, tear|rip paper, rip, tear cloth, plastic bag, wrapping paper, cardboard
cash-register: cash register, cha ching, kaching, ka ching, purchase, shop, buy, register, atm, slot machine, vending machine
police-siren: police, police siren|car, cop car, cop, squad car
ambulance: ambulance, ambulance siren, paramedic, stretcher, hospital
fire-engine: fire engine|truck|alarm|brigade|department, firefighter, smoke alarm|detector
handcuffs: handcuff, cuff, arrest, manacle
basketball: basketball, dribble, ball bounce, basketball bounce|hoop, tennis, tennis ball, bounce~, volleyball, ping pong
football: football, soccer, goal, kick ball, ball kick, rugby, golf, baseball, hockey
bowling: bowling, bowling strike|pin|ball, billiard, pool ball, snooker, skittle
boxing-bell: boxing|box bell, boxing ring, round bell, boxing match, wrestling`,

  scifi: `
laser: laser, laser blast|shot|gun|beam|fire, blaster, ray gun, phaser, pew pew, pew, raygun, blaster fire, lazer, sci fi gun|weapon|shot
plasma-rifle: plasma, plasma rifle|gun|cannon|shot, railgun, rail gun, energy weapon|gun|cannon, bfg, ion cannon
energy-sword: lightsaber, light saber, energy|laser|plasma sword|blade|saber, light sword, jedi, sith
energy-shield: energy shield, force field, forcefield, deflector, shield up|down|recharge|hum, sci fi shield, shield recharge
ship-fly-by: spaceship, space ship, spacecraft, starship, ship|spaceship|starship fly|flyby|land|landing|takeoff|pass, ufo, flying saucer, flyby~, tie fighter, starfighter, space
warp-jump: warp, warp jump|drive|speed, hyperspace, hyperdrive, lightspeed, light speed, jump drive
docking: dock, docking, docking clamp, space station, clamp
airlock: airlock, air lock, sci fi|scifi|spaceship|automatic|futuristic door, decompression, sliding door, blast door
robot-voice: robot, robot voice|talk|beep, android, vocoder, robotic, droid, ai voice, computer voice, cyborg, artoo
robot-servo: servo, robot move|arm|servo|walk, robotic arm, hydraulic, actuator, pneumatic
drone: drone fly|flying|buzz|flyby|propeller, quadcopter, flying drone, spy drone
scanner: scanner, scan, scan beep, bio scan, medical scan, barcode, tricorder, metal detector
computer-beep: computer, computer beep|process|start, beep, beeping, data, terminal, digital, blip, bleep, processing, boot up, calculate, console, sci fi beep|ui|interface
hologram: hologram, holographic, projector, holo, projection
teleporter: teleporter, transporter, beam up, beam me up, teleport pad, sci fi teleport
cryo-pod: cryo, cryo pod, stasis, pod open, cryogenic, freeze pod
alien-voice: alien voice|talk|speech|language, alien, extraterrestrial, martian, et phone
alien-creature: xenomorph, alien creature|scream|growl|attack, facehugger, predator, alien monster, space bug
mech-step: mech, mech step|walk, mecha, giant robot, robot step|stomp, walker step, atat, gundam, exosuit, transformer robot
reactor-hum: reactor, reactor hum|core, warp core, engine room, engine hum, ship hum, nuclear, power core, core
self-destruct: self destruct, meltdown, core breach, critical failure, self destruction, destruct sequence
radar-ping: radar, sonar, sonar ping, radar ping, geiger, geiger counter, radiation, ping
hacking: hack, hacking, decrypt, computer hack, access granted, password, code~, cyber, cyberspace, matrix, virus`,

  comic: `
boing: boing, spring bounce, bounce, bouncy, trampoline, jack in box, spring boing, coil
slide-whistle: slide whistle, swanee, cartoon fall|slip, whistle fall|drop|up|down
rubber-duck: rubber duck|chicken, squeaky toy, squeeze toy, dog toy, duck toy
fart: fart, whoopee, whoopee cushion, raspberry, flatulence, passing gas
record-scratch: record scratch, vinyl, vinyl scratch, dj, turntable, gramophone, phonograph, scratch record, needle scratch
sad-trombone: sad trombone, wah wah, womp womp, fail trombone, wah wah wah, fail horn
rimshot: rimshot, rim shot, ba dum tss, badum, joke, punchline, comedy
cartoon-run: cartoon run|walk|footstep|feet, cartoon, zoom, scooby, yakety, scamper, silly, goofy, funny
splat: splat, pie face, tomato, egg, egg crack, squish, splatter~, pie, food fight, squash
drum-roll: drum roll, drumroll, suspense drum, snare roll
ta-da: tada, ta da, voila, surprise reveal, magic trick, presto, magician
clown-horn: clown, clown horn, bike horn, honk honk, bulb horn, clown nose, aooga
cuckoo-clock: cuckoo, cuckoo clock`,

  shapes: `
note: note, music, melody, jingle music, tune, sound, theme
impact: impact, hit, strike, impact hit, smash, bash, blow hit, attack, trailer hit, slam hit, cinematic hit, heavy hit, damage
deep-boom: boom, deep|cinematic|bass|trailer|low boom, braam, bwaa, bass drop, inception
whoosh: whoosh, woosh, fast whoosh, fly by, swoosh, air whoosh, passby, whizz, whiz, throw
swish: swish, swing, weapon|sword|stick|staff swing|swish, light swish, whip air
riser: riser, rise, uplifter, tension rise, build riser, crescendo, ascend, up~
faller: downer, faller, down lifter, downlifter, descend, wind down, down~, fall tone, descent
sub-drop: sub drop, bass, sub bass, sub, wobble, bass hit, low hit
low-drone: drone, dark|low|ambient|deep|space drone, ambient, ambience, atmosphere, pad, eerie, soundscape, room tone, dark ambient, eerie drone, hum low, ambiance
rumble: rumble, rumbling, low|deep rumble, subwoofer, shake~, vibrate ground
hiss: hiss, air release, gas leak, leak air, spray, aerosol, tyre leak
tick: tick, ticking, metronome, tock, tap, woodblock, clave, finger snap, snap finger, snap
crackle: crackle, crackling, vinyl crackle, crack, crisp, sparks crackle
glitch: glitch, glitchy, digital glitch, data corrupt, corrupted, stutter, malfunction, bitcrush, distort, distortion, bug sound
noise-burst: noise, white|pink|brown noise, noise burst, blast noise, noisy
pure-tone: tone, sine, test tone, bleep censor, censor, ring tone, tinnitus, ear ring, synth tone, frequency, high pitch
sweep: sweep, filter sweep, sweep up, laser sweep, synth sweep, sweeper
reversed: reverse, reversed, backward, reverse cymbal, suck back, reverse whoosh, backwards
echo: echo, reverb, delay, echoing, distant~, echo chamber, reverberate, canyon echo
pulse: pulse, throb, pulsing, energy pulse, pulsate, beat, rhythm, loop~, oscillate
scrape: scrape, drag, friction, rub, sandpaper, grate, grinding, scraping, heavy drag
squeak: squeak, squeaky, creaky~, rusty, squeal, screech, squeaky wheel, rust
thud: thud, thump, bump, heavy drop, dull thud, bang, dunk, stamp foot, thunk, knock over
crunch: crunch, crush, crunchy, crinkle, compress, trample
rattle: rattle, shake, clink metal, clatter small, jiggle, clang, metal, metal hit|impact|clang, metallic, clank, can, tin
static: static, tv snow, interference, radio interference, electric static, signal lost, no signal`,
} as const

export type FxFamily = keyof typeof FX_WORDS
