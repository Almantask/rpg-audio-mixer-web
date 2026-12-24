# Iteration 13 — Illustrations for every sound

Every effect and every soundscape gets a drawing that fits it, in the Living Grimoire ink style, chosen the moment it is added.

| Artifact | Path |
|---|---|
| Effect illustrations | `features/library/illustrate_fx.feature` |
| Soundscape illustrations | `features/library/illustrate_soundscape.feature` |
| Design | `docs/designs/audio-library-design.md` (Illustrations) |

## Where we start

- 25 effect drawings for 13 subjects, and 7 landscapes.
- The matcher tests word beginnings, first match wins. "Crowd Cheer" gets an owl (crow), "Seagulls" gets water (sea), "Warehouse" gets a battle (war), "Restaurant" gets a bonfire (rest). Most other names get the generic note.
- Effect drawings are worked out again on every render from library order, so purging or renaming one sound can change the drawing of another.

## Decisions

1. **Drawn in code, like today.** Four flat ink tones for effects; layered cut-paper scenes with intensity layers for soundscapes. No bitmaps and no image service, so the lit, dimmed and reduced-motion states keep working.
2. **The pick is saved** on the effect or soundscape (`illustrationId`). It only changes when a rename or new tags point to a different subject.
3. **Existing sounds are filled in on load.** The bundled effects and soundscapes keep the drawings they have now.
4. **Drawings load by family, on demand.** The word list stays in the main bundle so a pick is instant.
5. **Everything runs in the browser.** Nothing about a sound leaves the device.

## How the pick works

1. **Clean the name**: accents, camelCase, numbers, file jargon (`sfx`, `wpn`, `loop`, `48k`) and stock-library names.
2. **Read words**: plurals and verb endings, joined words (`warhorn`, `swordfight`), abbreviations, and typos (`draong` is dragon).
3. **Match whole words and phrases** against the catalogue. Longer phrases beat single words. Creatures outrank objects, objects outrank elements, elements outrank bare actions, so "Ice Dragon Roar" is a dragon.
4. **Use the context**: tags, type, description, and for soundscapes the names of their tracks. The name always counts most.
5. **Add an accent** when a leftover word calls for one: an *ice* dragon, a *ghostly* wolf, a forest in *snow*.
6. **Fall back in steps**: subject, then family, then type, then the shape of the sound itself (length, attack, brightness, steadiness), then the note.
7. **Spread the variants**: of several drawings for one subject, take the one used least.

## Done when

- Every catalogue entry below has a drawing or scene, checked on a contact sheet at card size.
- A test checks each drawing: allowed tones only, valid markup, size limit, no duplicates.
- A labelled list of names, written before the word list was tuned, reaches 95% on clean names and 85% on messy file names.
- Bundled sounds keep their drawings. Typecheck, lint, unit tests, build and the affected acceptance tests pass.

## How well the pick does

Names scored once, before the word list had seen them:

| Round | Effects | Soundscapes |
|---|---|---|
| Third and last, written after all tuning | 54 of 60 (90%) | 24 of 30 (80%) |

The word list was then filled in, and all rounds are kept as tests in `catalogue/pick.test.ts` (at least 90–95% each). Those scores are high because the list was tuned on them; expect about 90% and 80% on names it has never seen. A miss still gets a drawing, usually a related one.

## Effect catalogue

669 subjects in 29 families. `*` marks the 13 that already have a drawing.

- **Blades and melee** (24): sword* · dagger · axe · greataxe · mace · war hammer · spear · halberd · staff · flail · scythe · rapier · katana · sickle · club · whip* · chain whip · brass knuckles · throwing knife · shuriken · trident · draw and sheathe · parry · whetstone
- **Ranged and siege** (12): arrow* · bow draw · crossbow · quiver · sling · javelin · blowgun · ballista · catapult · trebuchet · battering ram · boiling oil
- **Guns and explosives** (18): flintlock · musket · revolver · rifle · shotgun · machine gun · reload · shell casings · ricochet · silencer · cannon · mortar · grenade · dynamite · fused bomb · powder keg · land mine · rocket
- **Armour, hits and wounds** (18): shield block · shield bash · plate armour · chainmail · helmet · gauntlet · punch · kick · slap · body fall · bone break · stab · slice · blood splatter · critical hit · miss · armour break · choke
- **Elemental magic** (18): fire bolt · fireball · wall of fire · ice shard · frost nova · chain lightning · water jet · tidal wave spell · wind blast · earth spike · rock throw · lava burst · acid splash · poison cloud · light beam · shadow tendrils · thunderclap · sandstorm spell
- **Spellcraft** (33): spell cast* · charge up · fizzle · counterspell · heal · bless · smite · curse · necromancy · summoning circle · teleport · portal opens · portal closes · ward · dispel · invisibility · illusion · mind control · telekinesis · time stop · slow · haste · polymorph · enchant · rune · scroll cast · spellbook · wand · crystal ball · orb · resurrection · levitation · arcane blast
- **Beasts** (29): dog* · wolf · fox · cat · lion · tiger · bear · horse neigh · horse gallop · donkey · cow · bull · goat · sheep · pig · boar · deer · elk · elephant · camel · monkey · gorilla · rabbit · rat · squirrel · bat · hyena · rhino · hippo
- **Birds** (19): owl* · crow · eagle · falcon · songbird · rooster · hen · duck · goose · swan · seagull · vulture · parrot · pigeon · peacock · turkey · woodpecker · flock takes off · wing flap
- **Crawling and water life** (25): snake · rattlesnake · lizard · crocodile · frog · turtle · spider · scorpion · bee swarm · fly · mosquito · cricket · cicada · beetle · centipede · worm · snail · whale · dolphin · shark · seal · fish · crab · octopus · jellyfish
- **Monsters** (42): dragon* · wyvern · hydra · goblin · kobold · orc · gnoll · lizardfolk · ogre · troll · giant · cyclops · minotaur · centaur · griffin · phoenix · unicorn · pegasus · basilisk · manticore · chimera · cerberus · kraken · sea serpent · giant spider · burrowing worm · slime · mimic · golem · elemental · treant · harpy · gorgon · werewolf · yeti · gargoyle · owlbear · many-eyed orb · tentacled mind-eater · dinosaur · fairy · monster swarm
- **Undead, spirits and fiends** (22): skeleton · zombie · ghoul · ghost · wraith · banshee · lich · vampire · mummy · death knight · skull · grave hand · haunting whisper · possessed doll · demon · devil · imp · hellhound · angel · cultist · reaper · will-o'-wisp
- **Voices and emotions** (28): laugh · evil laugh · giggle · scream · shout · battle cry · grunt · pain · death rattle · sob · baby cry · gasp · sigh · breathing · cough · sneeze · snore · yawn · burp · kiss · whistling · whisper · hum · hush · speech · chant · creature growl · boo
- **Movement** (23): steps on stone · steps on wood · steps on gravel · steps in snow · steps in grass · steps in mud · steps in water · running · sneaking · marching · stairs · jump · landing · climbing · rope swing · dodge roll · crawl · swimming · slide · long fall · cloth rustle · cape swirl · armoured walk
- **Doors, locks and traps** (27): door opens* · door slam · creaking door · knock · iron gate · portcullis · drawbridge · trapdoor · secret wall · padlock · key · lockpick · chain rattle · lever · stone button · pressure plate · gears · clockwork · winch · spike trap · dart trap · blade trap · falling rocks · cage · pit · bear trap · tripwire alarm
- **Home, tavern and food** (25): mug clink · pouring drink · gulp · chewing · cutlery · glass shatter · uncorked bottle · cauldron · kettle · frying pan · chopping · chair scrape · table flip · bed creak · broom · candle · match strike · lantern · clock tick · clock chime · curtain · window · crashing dishes · bath · laundry
- **Treasure and items** (24): coins · coin purse · gold pile · gem · ring · crown · chest · potion drink · potion throw · broken vial · backpack · pouch · scroll unrolls · map · book · page turn · quill · wax seal · letter · amulet · herbs · equip · pick up · drop
- **Craft and labour** (21): anvil · bellows · quench · saw · hammer and nail · chisel · pickaxe · shovel · wood chop · tree fall · loom · needle and thread · pottery wheel · millstone · fishing reel · ladder · rope creak · plough · rolling barrel · crate break · plank snap
- **Weather and wilds** (19): rain · thunder* · lightning strike · wind gust · howling wind · hail · snowfall · tornado · rustling leaves · branch snap · bush rustle · vines · mushroom · flower bloom · sunrise · moon · falling star · meteor · rainbow
- **Fire, water and earth** (27): flame* · campfire · torch · inferno · embers · extinguish · steam hiss · smoke · water* · drip · splash · wave · waterfall · stream · bubbles · whirlpool · ice crack · avalanche · landslide · earthquake · crumbling rock · rolling boulder · pouring sand · mud · lava · geyser · volcano
- **Travel and vehicles** (25): cart · carriage · ship · rowing · sail · anchor · hull creak · airship · balloon · train · steam whistle · car · car horn · engine start · tyre screech · car crash · motorcycle · truck · bicycle · helicopter · aeroplane · jet · submarine · sleigh · lift
- **Instruments** (28): drum · war drum · tambourine · cymbal · lute · harp · violin · cello · guitar · electric guitar · flute · pan pipes · bagpipes · trumpet · french horn · trombone · organ · piano · music box · accordion · hurdy-gurdy · sitar · xylophone · triangle · choir · didgeridoo · singing bowl · kalimba
- **Bells, horns and alarms** (17): bell* · church bell · hand bell · doorbell · ship bell · gong · wind chimes · war horn · hunting horn · fog horn · town crier · siren · alarm clock · buzzer · referee whistle · fanfare · countdown
- **Crowds and ceremony** (19): applause · cheer · murmur · panic · crowd gasp · torch mob · market barker · prayer · wedding · funeral · coronation · toast · gavel · town guard · army march · cavalry charge · guillotine · parade · fireworks
- **Table and interface** (24): dice · twenty-sided die · card shuffle · miniature · click · hover · confirm · cancel · error · notification · level up · quest start · quest complete · achievement · save · menu · timer · initiative · turn start · game over · power-up · pop · swipe · typing
- **Dread** (14): jump scare · heartbeat · scratching · knife scrape · opening eye · passing shadow · bone rattle · gore · tentacle · madness · tension sting · flatline · chainsaw · mirror crack
- **Modern world** (26): phone ring · phone buzz · hang up · camera shutter · printer · radio tuning · television · light switch · power down · generator · drill · vacuum · microwave · toilet flush · shower · zip · crumpled paper · cash register · police siren · ambulance · fire engine · handcuffs · basketball · football · bowling · boxing bell
- **Science fiction** (23): laser · plasma rifle · energy sword · energy shield · ship fly-by · warp jump · docking · airlock · robot voice · robot servo · drone · scanner · computer beep · hologram · teleporter · cryo pod · alien voice · alien creature · mech step · reactor hum · self-destruct · radar ping · hacking
- **Comic** (13): boing · slide whistle · rubber duck · fart · record scratch · sad trombone · rimshot · cartoon run · splat · drum roll · ta-da · clown horn · cuckoo clock
- **Pure sound shapes** (26): note* · impact · deep boom · whoosh · swish · riser · faller · sub drop · low drone · rumble · hiss · tick · crackle · glitch · noise burst · pure tone · sweep · reversed · echo · pulse · scrape · squeak · thud · crunch · rattle · static

**Accents:** fire · ice · lightning · poison · holy · shadow · ghostly · arcane · wet · bloody · swarm · broken

## Soundscape catalogue

150 places in 17 families. `*` marks the 7 that already have a scene.

- **Wilds** (11): forest* · enchanted grove · dark forest · autumn wood · jungle · swamp · meadow · farmland · rolling hills · mountain pass · canyon
- **Water** (10): river · waterfall · lake · beach · open sea · stormy sea · harbour · underwater · sunken city · island
- **Cold** (5): snowfield · blizzard · ice cave · frozen lake · northern lights
- **Heat and waste** (7): desert · oasis · savannah · badlands · volcano · lava field · wasteland
- **Weather and hours** (7): rainy town* · thunderstorm · high wind · fog · starry night · dawn · dusk
- **Settlements** (10): village · market · old city street · slums · castle · noble quarter · elven city · dwarven hall · campfire* · war camp
- **Interiors** (14): tavern · inn room · kitchen · library · wizard's study · alchemist · forge · workshop · shop · ballroom · theatre · bathhouse · prison · manor
- **Underground** (9): cave · crystal cave · mine · sewer · dungeon · catacombs · deep dark · spider nest · dragon lair
- **Sacred and dead** (9): temple · cathedral · monastery · forest shrine · ruins · graveyard · pyramid tomb · haunted house · silent battlefield
- **Magic and planes** (10): arcane gate* · ritual circle · fey court · shadow realm · hell · heaven · astral void · elemental chaos · dream · clockwork plane
- **Conflict** (9): battle* · throne of the boss* · siege · naval battle · arena · duel · chase · ambush · stealth
- **Travel** (6): open road · caravan · ship deck · airship · train · riding
- **Moods** (13): heroic · triumph · sorrow · romance · tension · dread · wonder · peace · comedy · epic · investigation · festival · farewell
- **Modern** (14): city by day · night club · office · hospital · school · subway · highway · café · airport · suburb · factory · laboratory · military base · casino
- **Science fiction** (7): deep space · space station · starship bridge · alien planet · neon city · ruined future · robot factory
- **Other genres** (5): pirate cove · frontier town · noir street · temple garden in blossom · circus
- **Sound beds** (4): unwritten* · white noise · deep drone · pulse

**Atmospheres:** rain · snow · storm · fog · night · fire · haunted · magic
