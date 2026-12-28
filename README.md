# Dead Vacancy

A 2D round-based zombie survival game for phones, set in a roadside motel. Plain HTML, canvas and JavaScript: no build step, no dependencies. All art and sound is original and generated in code. The menu plays "No Vacancy", a slow guitar piece. The boss of each map has a song of his own: "Checkout Time" (Night Manager) and "The 12:12 Does Not Stop" (Conductor and train fight). Settings, Music turns all three off. Sounds are modelled from pressure waves, struck resonances and a simulated throat, computed once at startup, then played with distance, direction and room echo.

Everything is in `index.html`. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

| Action | Phone | Keyboard |
| --- | --- | --- |
| Move | Drag on the left half | WASD or arrows |
| Aim and fire | Drag on the right half (auto-fire otherwise) | Hold the mouse button |
| Buy, open, repair | Orange button when near something | E (hold to repair) |
| Knife | Knife button | Space or V |
| Reload, swap, grenade | Round buttons; tap the ammo counter to swap | R, Q, G |
| Pause | Pause button | P |

Earn points from hits, kills and window repairs. Spend them on doors, wall guns, the mystery crate, and perks. Zombie health rises every round: 150 in round 1, 100 more each round to round 9, then 10% a round. The power switch is in the boiler room. Crawlers join in round 4 and slip through half-boarded windows, sprinters in round 6 run fast until they are out of breath, and spitters in round 8 keep their distance and spit acid that leaves a puddle. Hounds come every sixth round, starting with round 5. Every sixth round from round 8, except boss rounds, has a twist: fog (you see and hit only what is close), a blackout (only your torch) or rush hour (sprinters only). The last zombie of such a round leaves a max ammo. The Night Manager comes every tenth round: he charges, throws keys, chains doors shut, and slips away three times to call more zombies. Beating him drops a free perk. Perk machines, wall guns and dolls move each run; Second Breath and the two starter guns stay in the lobby. The run is saved at the start of each round and whenever you pause, leave or buy something.

**Traps** cost 1,000 points. Zombies they kill pay nothing, and the current also hurts you.

| Map | Trap | Switch |
| --- | --- | --- |
| Motel | Electric doorway to the guest rooms, 20 seconds | Lobby |
| Motel | Electric doorway to the diner, 20 seconds | Storeroom |
| Last Stop | Electric turnstiles, 20 seconds | Ticket hall |
| Last Stop | Signal lever that calls the 12:12 | Platform 1 |

Electric traps need the power and an open doorway.

**Throwables** come from the mystery crate and use the grenade button until they run out. A max ammo refills them and each round adds one.

- Wind-up radio: zombies gather round it for about seven seconds, then it bursts. Bosses ignore it.
- Fire bottle: leaves a patch that burns zombies for eight seconds. It does not hurt you.

**Workbench:** it stands in the garage (motel) and the staff room (Last Stop). Three small parts are hidden in different rooms, in new places each run, mostly behind furniture and in corners. They glint only when you are close. Bring them to the bench to build, in this order:

1. A shield that covers your back until it has taken 400 damage. Repairs cost 500 points.
2. A turret that runs for 45 seconds. Another one costs 1,500. Its kills pay no points.
3. The gun of that map: the vacuum cleaner (motel) pulls a crowd in and grinds it up; the third rail (Last Stop) shoots through everything in line.

**Challenges:** before each run you can pick one of three goals, such as 50 knife kills or round 8 without a perk. It pays 600 to 1,500 XP, half of that when repeated. Ten different ones open the Night porter coat. The Challenges page in the main menu lists all 16.

**On screen:** the next story step appears for a few seconds when it changes and at the start of each round. Arrows at the edge point to bosses, spitters and the last zombies of a round. A damaged window always comes before a switch or shop that is further away. Your guns are pictured in the top corner.

`manifest.webmanifest`, `sw.js` and the icons let it install to the home screen and work offline when hosted on any HTTPS site, such as GitHub Pages.

## Install on an iPhone

1. In the repository's Settings, open Pages, choose "Deploy from a branch", pick the branch and the `/ (root)` folder, and save.
2. After a minute or two, open the address shown there in Safari.
3. Tap Share, then "Add to Home Screen".
4. Open the game once from the home screen while online. After that it also starts offline.

Progress is stored on the device, separately for each place the game runs. Use the backup code to move levels, skills and mastery.

## Levels and skills

Kills, rounds, the Night Manager and the story give XP that stays between runs. Each level gives a skill point to spend on a skill tree with three branches (Survivor, Fighter, Handyman) on the Skill tree page. From 8 points in a branch you also choose one of two paths there. After a run, the level bar fills up and shows what each new level unlocked, then the same for every gun you used. Kills with a gun raise its weapon mastery rank, which adds damage, ammo and attachments. The Level, Skill tree, Weapon mastery and Challenges pages open from the main menu only. There are 50 levels and 30 mastery ranks. Levels also unlock six guns, five perks, a poison effect and, at level 50, a new contract that starts you over with a lasting bonus. A backup code moves progress to another browser. See LEVELING.md.

## Second map: Last Stop

An abandoned subway station from 1974. It opens after any motel ending, or while the developer menu is switched on. Swipe left or right on the main menu to choose the map. Each map has its own best score; levels, skills and mastery count on both.

- The 12:12 crosses the track regularly. The edge flashes and a horn sounds about three seconds before. It kills every zombie on the track and nearly every player.
- The Conductor comes every tenth round. He marks a spot: stand on it before the time runs out, or he takes one of your perks. While he is alive, passing trains drop off more zombies.
- The power switch is on platform 2 and the forge stands in the workshop, without a portal.
- The flooded tunnel slows everyone down.
- Switching on the power starts the station's story, with a final fight and two endings; see STORY.md.

## Open world test: Off Season

- Third choice on the main menu, with its own save. The valley is 420 by 420 tiles with 19 places, and every new world is laid out differently. It has about 200 buildings, from trailers to a school and a chapel, 13 kinds of trees and around 70 kinds of furniture and outdoor things.
- Hold the button to search furniture, cars and log piles. Whatever glows has not been searched yet. You find eight kinds of material, guns, ammo and throwables. Emptied places fill up again after two days. Hold a finger on any item to read what it is.
- The backpack has 12 slots and can be extended to 24. The chest beside your first house holds everything else, without a limit, guns too.
- Tap the backpack to make ammo, grenades, fire bottles or a bigger backpack by hand.
- Zombies wander until they see you or hear a shot. The suburbs are easy; the town, hospital, checkpoint, airfield, fair and power station are not.
- Tap the small map for the large one. If you pass out, you wake up in your bed, or where you started. Your guns and your backpack lie where you fell.
- A day lasts 8 minutes and a night 4; the ring around the small map is the clock. At night three waves, later four, come to wherever you are. In the morning Dot sends a supply crate, marked on the map. Every seventh night is much worse.
- Zombies sometimes drop a bag of materials, and rarely a gun. Walk over it to take it; with both hands full, the button swaps guns.
- Tap the hammer to build. Time stands still while you do. Set up the radio mast first (10 wood, 8 scrap metal), then walls, windows, doors, barricades, barbed wire and a bed around it. Tap a tile to place, drag to look around, tap a piece to repair it, make it metal or take it down.
- The groups at the bottom of build mode: Base, Barricades, Turrets, Electricity. Gun turret, shock turret, lamp, heal station and shock floor need power from a generator, which burns fuel. It runs by itself at night; the button beside it refuels it or switches it. The crossbow turret needs no power.
- Nine perk machines stand in the valley. Start one with electronics and fuel, stay close for 30 seconds, and you get its perk. From then on, a perk machine in your base can brew it. You lose perks when you pass out.
- Dot calls and leads you through the game step by step. Follow the orange arrow. Settings: Dot's story.
- Three benches make guns, fill ammo, improve guns and take them apart: workbench (simple guns, level 2), gun bench (heavy guns, level 3) and power bench (special guns, level 4 with an effect; needs power). Most guns need a blueprint first. Each lies in its own place, the bench tells you where, and blueprints stay known in later worlds.
- The Lantern Motel and Last Stop are places in the valley, without their stories. Each holds a blueprint for a strong gun.
- Twelve stations, six of them underground. Repair the signal once, then ride for one fuel. No trains at night.
- Every seventh night a boss comes: four of them, each with his own tricks and a trophy that helps for good. If you do not beat him, he returns wounded the next night.
- The big map can be dragged and zoomed. Tap a sign to read what it is.
- Twelve secrets are hidden in the valley. The map counts them.
- Things made by hand take two seconds. Tap again to stop.
- Zombies cannot open your doors, but they break walls. Hold the button beside a damaged piece to repair it. With a bed, you wake up at your base.
- The rest of the plan is in OPENWORLD.md.

## Developer menu

Open Settings and switch on Developer menu. A Dev button then appears under the pause button. It has cheats, points, round skipping, weapons, perks, map and story tools. Runs that use any of its tools do not count as a best and earn no XP or gun ranks; the level display then says "No XP". The switch "Earn XP in test runs" changes that and keeps your real progress aside for "Bring back my real progress".

## Spoiler: the secret

Three porcelain dolls are hidden in room corners, in three different rooms each run. Take all three with the power on, and a portal opens on the lobby floor. It leads to Room 13 and the forge, which has two upgrades per gun. Level 2 costs 5,000 points and gives more ammo and damage. Level 3 costs 7,500 and adds fire, frost or shock. Swapping the effect costs 2,500. You get 30 seconds there; then the portal recharges for 60.

After your first portal trip the lobby phone starts to ring. That begins the rest of the story, which has three endings; see STORY.md.
