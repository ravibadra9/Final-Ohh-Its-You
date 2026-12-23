# Visual rules

**New films use Look 2. Read `docs/look2.md` first: flat white characters with a heavy navy line, in front of textured, sunlit, well-filled sets without lines. Its checklist applies to every part.**

## What beats the competitor

TOI holds the camera still, reuses 5 or 6 angles and cuts to change place. We do this instead:

- **Travel through the cutaway house.** The camera slides through brick walls and years pass. Save it for time or place jumps.
- **Match cut on a face.** Same face, same spot in frame, new room and new age.
- **Rack focus** to move the joke from front to back.
- **Whip pan** with real shutter blur when the script says "you look at...".
- **Colour per place.** Nursery soft mint and peach, kitchen yellow and teal, standoff burnt orange with cinema bars, garden golden hour.

## Shot discipline

- Median shot 1.0 to 1.4 s. Emotional shots 3 s or more. No static shot over 2 s.
- Hold the camera still when a joke lands. Let the subject leave the frame instead of chasing it.
- Start action before the cut, finish it after.
- Every shot needs one thing the eye goes to first. If the still needs explaining, restage it.
- Frame one of the film must be sharp and already moving.

## Acting

- Default face is bored (`lid:.4`). Big eyes are the joke, so spend them rarely.
- Order: eyes, then head, then body, then hands.
- The engine adds breathing, sway and blinks to everyone. You still have to give each shot one real action.
- Hands must hold things. Sticks: `reach(..., {ry:-Math.PI/2, c:.92})` and place the prop at hand point `(.02,-.112,.045)`. Bowls: two open palms under the object.
- People age. Dad has four looks: `c.dadAge(0..3)`.
- Babies face the camera, never lying sideways.

## Rooms

No empty walls. Every prop should hint at the family: height chart, drawings with a thumb over them, keys, a growing stack of notebooks.

## Engine cheat sheet

- Units are metres. Rooms sit at `RX[0]` nursery, `RX[1]` kitchen, `RX[2]` breakfast room, garden at `GX`. Camera looks from +z.
- Cast: `dad mum y3 y7 y11 y15 baby`. Make new people with `person({top,hair,k,...})`, exposed as `c.person`.
- New people for a part: `c.addPerson({...}, handSize)`. They get breathing, blinks and feet like the rest. Hats, moustaches and glasses are meshes added to `p.head.children[0]`. Examples in episode 02.
- New sets: build them in a file inside the part, far away on x (episode 02 uses 100, 170, 230), and show one at a time.
- Face: `open lid lx ly bh ba bl br mouth('flat','smile','frown','wavy','tiny','open') mo mw white sweat`.
- `look(px,py,pz, tx,ty,tz, fov, roll, focusDistance)`; `light(KIT(K,{ap,mx}))` where `ap` is blur strength.
- `setMB(4)` turns on shutter blur for that shot. `fin.uniforms.bars.value=.105` gives cinema bars.
- `writing(t,'text','small title',start,end)` is the notebook close-up. A pencil stroke after a test is this episode's sound mark.
- Lips: copy `lips()` from the template. It follows the loudness of the recorded line.
- Close-ups burn out easily in the kitchen: use `h:1.5,s:2.2`.
- New shapes: `mesh(nets(sdf,...))` for soft forms, `box` and `cyl` for the rest. Outlines are automatic.

## Thumbnails that people click (checked 23 Dec 2026)

- Eight thumbnails of what-if and romance videos that beat their own channels: one big moment, two faces that almost touch, a clear emotion (blush, shock), at most one to three words, dark simple background with glowing light. Three small panels are weaker.
- The girlfriend video went live with a blue-hoodie hero, a bed and girls who are not in the film: 3.3% clicks from 900 impressions, average view 0:56. Too little data to prove the cause, but a thumbnail must show our own characters.
- vidIQ gave that same picture 97 of 100, so its score does not predict clicks.
- The user likes the glossy close-up style (`episodes/02-new-girlfriend-every-morning/thumbnail-ctr/gpt-variations.json`). Keep it innocent: adults, fully dressed, heads and shoulders only, no bed, no school clothes.
- For the superpower video the user found five dark rooms with a frightened Dad boring ("mja ni aaya"). Give every picture of a set another colour, another place and one absurd thing to look at. The power must be visible.
