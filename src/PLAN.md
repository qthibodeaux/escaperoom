# Dr. Jessica Birthday Escape Room — Implementation Plan (REVISED)

## Overview

Rebuild the React website with:
- **Hamburger menu** with full-screen overlay (progress, rooms, profile, navigation)
- **Patient Profile** that populates field-by-field as puzzles are solved
- **Room 1** locked chain: Sharon → dominoes → yearbook → Lenchi → balloons → Room 2
- **Room 2** locked chain: Joann → UNO → Amanda/Ray → Nathan/Sam → blue shirt → word hunt → Room 3
- **Room 3** locked chain: Tyler/James → Elizabeth → dice → Jonathan → physical letter → "I am awake" → finale
- All video slots mapped to actual people

---

## Part 1: Global Architecture

### 1.1 Hamburger Menu
- Full-screen overlay, top-right hamburger icon
- Sections: Current Room | Chapters | Patient Profile | Reset
- Chapters show solved puzzles with revealed names, unsolved as "Memory X — Locked"

### 1.2 Patient Profile
- Full-screen page, scrollable, organized by chapter
- Locked fields: `— — —` in muted gray
- Unlocked fields: actual value with soft lavender glow + "New" badge
- **TRAITS section:** Organized | Loyal | Ride-or-die | Extraordinary | Irreplaceable | STEP ON IT

### 1.3 Navigation Flow
After every correct code:
1. Clue reveal card appears
2. "View Profile" button appears below clue
3. Tapping it opens Profile with newly unlocked fields highlighted
4. "Continue" returns to next puzzle

---

## Part 2: Room 1 — The Past

| Step | Puzzle | Code | Video | Profile Fields Unlocked |
|------|--------|------|-------|------------------------|
| 1 | **Sharon's Testimony** | `214` | Sharon video plays after code | HOMETOWN: Dallas, AREA CODE: 2-1-4 |
| 2 | **Domino Diagnosis** | `3421` | No video | APARTMENT: 3-4-2-1 |
| 3 | **Skyline Yearbook** | `TBD` | No video — yearbook has hidden code | HIGH SCHOOL: Skyline |
| 4 | **Lenchi's Hype** | `TBD` | **Lenchi video plays** — "STEP ON IT" | CREW: Soul Steppers, CALLOUT: STEP ON IT |
| 5 | **Balloon Stomp** | `1208` | No video | COLLEGE: UTD |
| 6 | **Room 1 Complete** | — | Transition to Room 2 | — |

### Chain Logic
1. Website opens → "A Dream of Memories" intro → tap to begin
2. **Sharon video** embedded on page → she watches → extracts `214` → enters code → profile unlocks HOMETOWN + AREA CODE → clue: "Find the dominoes"
3. **Dominoes** (physical) → arranges to total `3421` → enters code → profile unlocks APARTMENT → clue: "Find the book from your high school days"
4. **Skyline yearbook** (physical) → hidden code inside → enters code → profile unlocks HIGH SCHOOL → **Lenchi video plays**
5. **Lenchi video** → "STEP ON IT" → she stomps balloons → finds code `1208` → enters code → profile unlocks COLLEGE + CREW + CALLOUT → Room 1 complete → transition to Room 2

### Video Slots
```js
room1Sharon: "[Sharon's bedside testimony — code 214]",
room1Lenchi: "[Lenchi 'STEP ON IT' hype video]",
```

---

## Part 3: Room 2 — The Present

| Step | Puzzle | Code | Video | Profile Fields Unlocked |
|------|--------|------|-------|------------------------|
| 1 | **Joann's Statement** | `23` | **Joann video plays** | MOTHER-IN-LAW: Joann, YEARS TOGETHER: 23 |
| 2 | **UNO Prescription** | `52` | No video | KIDS: Tyler & James |
| 3 | **Breaking News** | `0416` | **Amanda/Ray video plays** | INSIDE JOKE: I Brought Pizza |
| 4 | **I Brought Pizza** | `TBD` | **Nathan/Sam video plays** | — |
| 5 | **Blue Shirt** | `WHOOSH` | No video | INSIDE JOKE: Blue Shirt |
| 6 | **Word Hunt** | `CITATION` | No video | FIRST HOME: 8-6-1-0 Citation |
| 7 | **Room 2 Complete** | — | Transition to Room 3 | — |

### Chain Logic
1. Room 2 opens → button "Unlock Memory of the Present" → **Joann video plays**
2. **Joann video** → code `23` (years together) → enters code → profile unlocks MOTHER-IN-LAW + YEARS TOGETHER → clue: "Your prescription is ready. Count the red cards."
3. **UNO cards** (physical) → count red cards → red sum + 23 = `52` → enters code → profile unlocks KIDS → clue: "Breaking news incoming"
4. **Amanda/Ray news** (video plays) → ticker code `0416` (Q's birthday) → enters code → profile unlocks INSIDE JOKE: I Brought Pizza → **Nathan/Sam video plays**
5. **Nathan/Sam video** → "I BROUGHT PIZZA" → clue: pizza is for dinner → points to blue shirt puzzle
6. **Blue shirt evidence board** (physical) → UV ink reveals keyword → enters `WHOOSH` → profile unlocks INSIDE JOKE: Blue Shirt → clue: "Find the hidden word"
7. **Word hunt** (physical) → finds `CITATION` → enters code → profile unlocks FIRST HOME → Room 2 complete → transition to Room 3

### Video Slots
```js
room2Joann: "[Joann's formal character witness — code 23]",
room2News: "[Amanda & Ray breaking news broadcast — ticker 0416]",
room2Pizza: "[Nathan & Sam 'I BROUGHT PIZZA']",
```

---

## Part 4: Room 3 — The Future

| Step | Puzzle | Code | Video | Profile Fields Unlocked |
|------|--------|------|-------|------------------------|
| 1 | **Tyler & James** | `39` | No video — live presentation | — |
| 2 | **Elizabeth's Paris** | `15` | **Elizabeth video plays** | ANNIVERSARY: 15, ADVENTURE: Paris |
| 3 | **Dice Puzzle** | `30` | No video | — |
| 4 | **Jonathan's Birthday** | `17` | **Jonathan video plays** | BIRTHDAY: 17 |
| 5 | **Physical Letter** | — | No video — Q's letter | DREAM: Principal |
| 6 | **I Am Awake** | — | Tap button → finale | TRAITS: [all] |
| 7 | **Finale** | — | Group Happy Birthday video | — |

### Chain Logic
1. Room 3 opens → **Tyler & James present live** → envelopes: Tyler=3, James=9 → code `39` → enters code → clue: "Your best friend has a memory to share"
2. **Elizabeth video** (plays) → code `15` (anniversary year) → enters code → profile unlocks ANNIVERSARY + ADVENTURE → clue: "Roll the dice"
3. **Dice** (physical, D&D dice from Nathan) → values + 15 = `30` → enters code → clue: "Your brother has one more thing to say"
4. **Jonathan video** (plays) → code `17` (her birthday) → enters code → profile unlocks BIRTHDAY → clue: "A letter is waiting for you"
5. **Physical letter from Q** → she reads it → returns to website → "I am awake" button appears → taps it → profile unlocks DREAM + TRAITS → finale
6. **Finale** → group Happy Birthday video plays → celebration screen → keepsake box direction

### Video Slots
```js
room3Elizabeth: "[Elizabeth & Drew Paris debrief — code 15]",
room3Jonathan: "[Jonathan's birthday message — code 17]",
finalGroupVideo: "[Group Happy Birthday video]",
```

---

## Part 5: Patient Profile Fields

### PAST (Room 1)
- HOMETOWN: Dallas
- AREA CODE: 2-1-4
- HIGH SCHOOL: Skyline
- COLLEGE: UTD
- APARTMENT: 3-4-2-1
- CREW: Soul Steppers
- CALLOUT: STEP ON IT

### PRESENT (Room 2)
- MOTHER-IN-LAW: Joann
- YEARS TOGETHER: 23
- FIRST HOME: 8-6-1-0 Citation
- KIDS: Tyler & James
- INSIDE JOKE: Blue Shirt
- INSIDE JOKE: I Brought Pizza

### FUTURE (Room 3)
- ANNIVERSARY: 15
- DREAM: Principal
- ADVENTURE: Paris
- BIRTHDAY: 17

### TRAITS (Unlock at finale)
- Organized (from Jonathan)
- Loyal (from Jonathan)
- Ride-or-die (from Jonathan)
- Extraordinary (from Joann)
- Irreplaceable (from Joann)
- STEP ON IT (from Lenchi)

---

## Part 6: File Changes

### New Files
- `src/components/MenuOverlay.jsx + .css`
- `src/components/PatientProfile.jsx + .css`
- `src/components/MenuButton.jsx + .css`

### Modified Files
- `src/data/gameData.js` — full puzzle chains, profile field mappings, video slots
- `src/hooks/useGameState.js` — profileFields, menu state, navigation
- `src/App.js` — menu overlay, profile page, menu button
- `src/App.css` — menu button positioning
- `src/pages/RoomPage.jsx` — bridge screens, "View Profile" button, video triggers
- `src/pages/RoomPage.css` — profile button styling
- `src/components/ClueReveal.jsx` — add "View Profile" button
- `src/components/ClueReveal.css` — profile button styling

---

## Part 7: Implementation Order

1. Menu system (hamburger + overlay)
2. Patient Profile (page + field unlocking)
3. Wire "View Profile" into puzzle solve flow
4. Rebuild Room 1 with actual chain
5. Build Room 2 with actual chain
6. Build Room 3 with actual chain
7. Map all video slots
8. Test full flow end-to-end

---

## Open Questions

1. **Room 1 yearbook code:** What code is hidden in the Skyline yearbook?
2. **Room 2 Nathan/Sam → blue shirt:** What clue bridges the pizza video to the blue shirt board?
3. **Room 2 blue shirt → word hunt:** What clue bridges WHOOSH to the CITATION word hunt?
4. **Room 3 dice values:** What are the actual D&D dice values? (Need to know to confirm 15+15=30)
5. **Q's physical letter:** What does it say? Should the website show anything while she reads it?
6. **Final group video:** Who films it and what's the script?
