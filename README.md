# Dead Vacancy

A 2D round-based zombie survival game for phones, set in a roadside motel. Plain HTML, canvas and JavaScript: no build step, no dependencies. All art and sound is original and generated in code. The menu plays "No Vacancy", an original slow guitar piece (Settings, Menu music). Sounds are modelled from pressure waves, struck resonances and a simulated throat, computed once at startup, then played with distance, direction and room echo.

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

**On screen:** the next story step appears for a few seconds when it changes and at the start of each round. Arrows at the edge point to bosses, spitters and the last zombies of a round. A damaged window always comes before a switch or shop that is further away. Your guns are pictured in the top corner.

`manifest.webmanifest`, `sw.js` and the icons let it install to the home screen and work offline when hosted on any HTTPS site, such as GitHub Pages.

## Install on an iPhone

1. In the repository's Settings, open Pages, choose "Deploy from a branch", pick the branch and the `/ (root)` folder, and save.
2. After a minute or two, open the address shown there in Safari.
3. Tap Share, then "Add to Home Screen".
4. Open the game once from the home screen while online. After that it also starts offline.

Progress is stored on the device, separately for each place the game runs. Use the backup code to move levels, skills and mastery.

## Levels and skills

Kills, rounds, the Night Manager and the story give XP that stays between runs. Each level gives a skill point to spend on a skill tree with three branches (Survivor, Fighter, Handyman) on the Skill tree page. From 8 points in a branch you also choose one of two paths there. After a run, the level bar fills up and shows what each new level unlocked, then the same for every gun you used. Kills with a gun raise its weapon mastery rank, which adds damage, ammo and attachments. The Level, Skill tree and Weapon mastery pages open from the main menu only. There are 50 levels and 30 mastery ranks. Levels also unlock six guns, five perks, a poison effect and, at level 50, a new contract that starts you over with a lasting bonus. A backup code moves progress to another browser. See LEVELING.md.

## Second map: Last Stop

An abandoned subway station from 1974. It opens after any motel ending, or while the developer menu is switched on. Swipe left or right on the main menu to choose the map. Each map has its own best score; levels, skills and mastery count on both.

- The 12:12 crosses the track regularly. The edge flashes and a horn sounds about three seconds before. It kills every zombie on the track and nearly every player.
- The Conductor comes every tenth round. He marks a spot: stand on it before the time runs out, or he takes one of your perks. While he is alive, passing trains drop off more zombies.
- The power switch is on platform 2 and the forge stands in the workshop, without a portal.
- The flooded tunnel slows everyone down.
- Switching on the power starts the station's story, with a final fight and two endings; see STORY.md.

## Developer menu

Open Settings and switch on Developer menu. A Dev button then appears under the pause button. It has cheats, points, round skipping, weapons, perks, map and story tools. Runs that use any of its tools do not count as a best and earn no XP or gun ranks; the level display then says "No XP". The switch "Earn XP in test runs" changes that and keeps your real progress aside for "Bring back my real progress".

## Spoiler: the secret

Three porcelain dolls are hidden in room corners, in three different rooms each run. Take all three with the power on, and a portal opens on the lobby floor. It leads to Room 13 and the forge, which has two upgrades per gun. Level 2 costs 5,000 points and gives more ammo and damage. Level 3 costs 7,500 and adds fire, frost or shock. Swapping the effect costs 2,500. You get 30 seconds there; then the portal recharges for 60.

After your first portal trip the lobby phone starts to ring. That begins the rest of the story, which has three endings; see STORY.md.
