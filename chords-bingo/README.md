# Chord Bingo

Chord bingo for a primary-school class (about age 8), in two pages:

- **`print.html`** — print player cards (one big chord name per cell) and
  cut-out caller tiles.
- **`index.html`** — the publishable caller page. Open it on a screen,
  click a chord to hear it on a piano-style synth (or press **Play call
  sequence**), and call it out loud.

Both pages share `chords.js` and `bingo.css`, so the chord sets cannot
drift apart. Use the same chord set on both pages.

Names only, on purpose: the class listens to a chord and covers its name —
the same skill as number bingo, and it photocopies cleanly in black and
white at any print size.

## Print

1. Open `print.html` in a browser.
2. Pick settings (defaults: 8 cards, 3 × 3 grid, first chords, free space,
   2 cards per A4 page). For a whole class, set **Cards to print** to your
   class size (up to 30) and shuffle until you have enough variety.
3. Use **Print player cards**, **Print caller tiles**, or **Print everything**
   (or your browser's print dialog / Save as PDF).
4. Tick **Background graphics** in the print dialog so the coloured card
   headers print. The cells themselves are plain black text, so a
   black-and-white photocopy of a printed sheet still works.

## Play

1. Print the player cards on `print.html`, using the chord set you will
   call with.
2. Run the calls one of two ways:
   - **On screen:** open `index.html` (the caller page), pick the same
     chord set, and click each chord — or press **Play call sequence** —
     to hear it, then call its name out loud.
   - **With tiles:** cut out the caller tiles (dashed lines), put them in
     a bag or hat, draw one at a time, and play that chord on a piano,
     guitar or ukulele.
3. Players find the matching name on their card and cover it with a coin,
   counter or button.
4. First player to complete a row, column or diagonal shouts **BINGO!**

## Settings

- **Cards to print** — 1 to 30. Aim for roughly one unique card per child.
- **Grid** — 3 × 3 for this age group (default), 4 × 4 for older kids.
- **Chords**
  - *First chords* (8, default): C, F, G, D, Am, Em, Dm, A.
  - *White-key chords*: C, Dm, Em, F, G, Am — only chords built from white
    piano keys.
  - *Mixed — major, minor, 7 & sus4*: first chords plus C7, D7, E7, G7,
    Csus4, Dsus4, Gsus4, Asus4 (16 chords). A 7 chord adds the flattened
    seventh (bluesy tension, wants to resolve); a sus4 swaps the third for
    the fourth (open, unresolved). Good next step after first chords.
  - *7ths & sus4 only*: just those 8 extended chords, for a focused
    listening round.
  - *All major & minor chords*: every major/minor triad from C to B
    (names use sharps, e.g. F#m). If the grid needs more chords than the set
    holds, the set fills up from this full list; the line under the controls
    shows the chords in the game.
- **Free space** — middle cell is a free star, already covered.
- **Print size** — 4, 2 or 1 cards per A4 page. Chord names stay readable
  even at 4 per page, unlike picture diagrams.
- **Shuffle new cards** (print page) — re-rolls every card and the tile order.
- **Shuffle call order** (caller page) — re-rolls the order chords are called in.

On the caller page, clicking any chord or tile plays its real pitches
together on a piano-style synth (bright attack that mellows as the
harmonics decay, like a real piano), so the game works with no instrument
in the room.
