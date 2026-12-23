# Dead Vacancy

A 2D round-based zombie survival game for phones, set in a roadside motel. Plain HTML, canvas and JavaScript: no build step, no dependencies. All art and sound is original and generated in code.

Everything is in `index.html`. To run it locally: `python3 -m http.server`, then open http://localhost:8000.

| Action | Phone | Keyboard |
| --- | --- | --- |
| Move | Drag on the left half | WASD or arrows |
| Aim and fire | Drag on the right half (auto-fire otherwise) | Hold the mouse button |
| Buy, open, repair | Orange button when near something | E (hold to repair) |
| Knife | Knife button | Space or V |
| Reload, swap, grenade | Round buttons; tap the ammo counter to swap | R, Q, G |
| Pause | Pause button | P |

Earn points from hits, kills and window repairs. Spend them on doors, wall guns, the mystery crate, perks and the forge. The power switch is in the boiler room. Hounds come every sixth round, starting with round 5. The run is saved at the start of each round.

`manifest.webmanifest`, `sw.js` and the icons let it install to the home screen and work offline when hosted on any HTTPS site, such as GitHub Pages.
