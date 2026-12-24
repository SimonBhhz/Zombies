# Levelling plan: "The staff file"

Progress that stays between runs. Steps 1 to 3 (levels, skills and weapon mastery) are in the game; the rest is planned. Numbers are starting values to tune after playing.

## Ground rules

- You always gain something, even from a bad run.
- Every gun and perk in the game today stays available from the start. Levels only add to them.
- Permanent bonuses stay small (about 25% at most), so rounds remain dangerous.
- Forge levels 1 to 3 still reset each run. The permanent gun levels are called **mastery** to keep the two apart.

## 1. Character level (1 to 30)

| You do this | XP |
| --- | --- |
| Kill a zombie | 10 |
| Finish a round | 50 |
| Beat the Night Manager | 500 |
| Finish a story act (first time) | 750 |
| Reach an ending (first time each) | 2,500 |

The manager's shift gives 50% more XP. XP counts at once and is saved after every round, on death, in the menu and when the app goes to the background. Runs that use developer tools earn none.

Level 2 costs 500 XP, and each level after that costs 250 more than the last.

| Reach level | Total XP | About this many runs to round 10 |
| --- | --- | --- |
| 5 | 3,500 | 1 |
| 10 | 13,500 | 4 |
| 20 | 52,250 | 16 |
| 30 | 116,000 | 35 |

Story XP makes the early levels faster than this.

## 2. Skills

One point per level, 29 in total, and 44 ranks to choose from, so you cannot have everything. Points can be reset for free in the menu.

The skills form a tree. Your level is the trunk, and each category is a branch. The first skill of a branch is always open, 2 points in it open the two forks, and 6 points in the branch open its special skill.

| Branch | Skill | Per rank | Ranks |
| --- | --- | --- | --- |
| Survivor | Thick skin | 5 more health | 5 |
| Survivor | Quick recovery | Healing starts 0.2 seconds sooner | 5 |
| Survivor | Bandages | Heal 10% faster | 4 |
| Survivor | Last chance (needs 6 points in Survivor) | Survive one deadly hit per run | 1 |
| Fighter | Steady hands | 2% more gun damage | 5 |
| Fighter | Fast fingers | 3% faster reload | 5 |
| Fighter | Sharp knife | 15% more knife damage | 4 |
| Fighter | Deep pockets (needs 6 points in Fighter) | Carry two more grenades | 1 |
| Handyman | Good boots | 1% faster | 5 |
| Handyman | Carpenter | Repair 10% faster | 4 |
| Handyman | Regular guest | Start with 100 more points | 4 |
| Handyman | Haggler (needs 6 points in Handyman) | Doors cost 20% less | 1 |

## 3. Weapon mastery (rank 1 to 10 for each gun)

Kills with a gun raise its rank. Kills needed in total: 25, 75, 150, 250, 400, 600, 850, 1,150, 1,500.

| Rank | Reward for that gun |
| --- | --- |
| 2, 4, 6, 8 | 3% more damage each |
| 3 | 10% more spare ammo |
| 5 | Choose one attachment: bigger magazine, longer range or faster reload |
| 7 | Choose which effect forge level 3 gives, on the mastery page |
| 9 | A second attachment |
| 10 | Gold finish, and the first forge upgrade costs 1,000 less |

## 4. Unlocks

New guns join the mystery crate. New perks join the machines.

| Level | Unlock | What it does |
| --- | --- | --- |
| 3 | Gun: Nail gun | Pins a zombie in place for a second |
| 5 | Perk: Room Key | Hold a third gun until you go down |
| 7 | Starter choice | Begin a run with any gun at mastery 5, with half its ammo |
| 9 | Gun: Crossbow | Silent, and the bolt explodes after a moment |
| 11 | Perk: Static | Reloading shocks zombies next to you |
| 13 | Gun: Twin pistols | Two targets at once |
| 15 | Perk: Tip Jar | 10% more points from kills |
| 17 | Forge effect: Poison | Damage that spreads when a zombie dies |
| 20 | Gun: Fire hose | Pushes a crowd back |
| 23 | Perk: Quiet Hours | Standing still for 2 seconds makes zombies slower to find you |
| 26 | Gun: The Bell | A second wonder weapon that rings in a wide wave |
| 30 | New contract | See below |

**Perk loadout:** there are five machines on the map, so once you own more than five perks you choose which ones appear. Second Breath always stays in the lobby.

**New contract:** at level 30 you may start again at level 1. You keep mastery, story endings and one unlocked gun or perk, and get a new coat colour and 10% more XP. Up to five times.

## 5. Screens

- **Main menu:** Play, plus one page each for Level, Skill tree and Weapon mastery. These cannot be opened during a run.
- **Settings:** switches and controls, from the main menu or the pause menu.
- **Pause menu:** Resume, Settings and Back to menu.
- **During a run:** a small line when you level up or a gun ranks up. Nothing pauses the action.
- **After a run:** XP earned, line by line, with the bar filling up.
- **Developer menu:** add levels for testing, then bring the real level back with one tap.

## 6. Saving

- Saved on the phone, separately from the current run, so dying or starting over never touches it.
- The browser can clear that storage, and it does not follow you to another device or web address. The staff file therefore gets a backup code to copy and paste back.
- The save carries a version number, so later updates can convert old progress.
- First launch gives credit for your existing best round and endings.

## 7. Keeping it fair

- The best score shows the character level it was reached at.
- A "Fresh start" switch turns all permanent bonuses off for a run and gives 25% more XP.
- Night Manager health does not rise with your level. If strong characters beat him too fast, tune the skills, not the boss.

## 8. Build order

1. Done. **Foundation:** XP, levels, saving, backup code, XP bar and after-run summary.
2. Done. **Skills:** the skill page and its bonuses.
3. Done. **Mastery:** kill counting per gun, ranks and attachments.
4. **Unlocks, first half:** two guns, two perks, the perk loadout and starter choice.
5. **Unlocks, second half:** the other guns and perks, poison, new contract.

Each step is playable by itself. Test the balance after steps 2 and 3, before adding more.
