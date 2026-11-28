# Requirements log

A chronological, numbered record of every actual request made in this
project's chat history — reconstructed by reading all of your messages in
this session's transcript (not from my own memory or summaries), so this
is the source of truth for "what did I ask for," not a paraphrase of one.
Pure acknowledgments and small talk ("sounds cool ty", "shipped in
main?", "what is a bundler") are left out on purpose to keep this a
signal, not a chat log — everything else is here, including things that
were later reversed, reverted, or never actually finished. Like
`CLAUDE.md`, this file isn't linked from `index.html`/`style.css`/`js/*`
and `.nojekyll` keeps GitHub Pages from turning it into a page either, so
it's repo-only, same as that file.

Each item is tagged with how it actually landed:

- **✅ Done** — built and still standing in the app today (or, for a
  question, actually answered).
- **🌀 Reverted** — built, then undone or replaced by a later request,
  through no objection to the idea itself.
- **❌ Rejected** — tried, and explicitly disliked/abandoned.
- **❔ Forgotten** — asked for, discussed, and never actually done.

If the thing you remembered asking for and not getting is one of the two
❔ items below, that's probably it.

## Sept 14 — first pass: naming, gestures, filters, theme

1. ✅ *(04:02)* Rename the app from "Recall" to "Anki", including the
   browser tab title.
2. ✅ *(04:02)* Stop double-tap from triggering browser zoom —
   specifically double-tap, not pinch-zoom.
3. ✅ *(04:02)* Disable text selection on the page.
4. ✅ *(04:02)* Rework the filters: "weak first" → **Weaker** (every card
   below "Got it", weakest first), "strong" → **Strongest** (only "Got
   it"/"Almost", strongest first), **Active** → only active cards,
   **Non-active** → only inactive cards, **Original** → sorted by id.
5. ✅ *(04:02)* Add an "up" arrow on the deck screen that appears once you
   scroll down, to jump back to the top.
6. ✅ *(04:02)* Add a confirmation warning before "Unselect all" actually
   unselects everything.
7. ✅ *(04:17)* Bug: the up-arrow wasn't showing on desktop.
8. ✅ *(04:17)* Bug: the "Weaker" tab was actually showing non-graded
   cards.
9. ✅ *(04:17)* Add a separate filter tab specifically for non-graded
   cards.
10. ✅ *(04:17)* Drop the word "first" from filter labels — just "Weaker"
    / "Strongest".
11. ✅ *(04:39)* Show a card count next to each filter label (e.g.
    "Weaker (42)"). Also clarified #2: lock double-tap zoom specifically,
    not pinch-zoom.
12. ✅ *(04:45)* Plan a way to share the app with other people: keep the
    built-in decks as they are, but add an "upload deck" button so anyone
    can upload their own CSV in the same format, stored entirely in
    localStorage.
13. ✅ *(04:53)* Let someone delete an uploaded deck, with a warning
    first.
14. 🌀 *(05:28)* Add a "Play these" button to study only the cards
    matching the currently selected filter (e.g. just "Weakest"), instead
    of always drawing from the whole deck. *(Shipped, then explicitly
    removed at #52 once the count grid became filter-aware and made a
    dedicated button redundant.)*
15. ✅ *(05:38)* Bug: the up-arrow still wasn't showing (recurrence of
    #7).
16. ✅ *(05:48)* Bug: the layout resizes awkwardly when the current
    filter matches zero cards.
17. ✅ *(05:53)* Move the up-arrow to the middle of the screen and make it
    bigger. On a custom deck, remove the "Yours"/"active" text labels
    next to the card count (numbers only), and even when every card is
    active, keep showing "10/10" instead of switching to plain "10
    cards".
18. ✅ *(13:43)* Fix the sort-toggle button looking disabled when set to
    "Original" even though it's active. Make the "Play these" button
    stand out with a stronger background.
19. ✅ *(13:49)* Plan a way to add/remove individual cards, but only on
    user-uploaded decks, never the built-in ones.
20. ✅ *(14:24)* Asked for more improvement ideas ("what else can we
    do").
21. ✅ *(17:16)* Cards switched off ("non-active") shouldn't be drawn into
    the play pool of any *other* filter — fine to still see them (dimmed)
    in the list, just not to actually study them.
22. ✅ *(17:16)* The theme reads too much like "Matrix" (near-black,
    saturated green) — wants it to feel more "mint," described as cuter.
23. ❌ *(17:35)* Correction: wants a **pink** direction, not the mint one
    (typo — "link" meant "pink").
24. ❌ *(17:39)* On top of the pink theme, wants a small decorative touch
    — a splash, hearts, stars, or flowers.
25. ❌ *(17:41–17:43)* Rejected the decorative attempt outright — the star
    looked like a stray character next to the title, and the message
    that went with it read as childish/ugly.
26. 🌀 *(17:45)* Reverted the whole theme change — disliked the new
    palette too, wanted the previous one back. *(Net effect of #22–26:
    the pink direction was tried and fully abandoned. Don't reintroduce a
    pink accent without being asked again.)*
27. ✅ *(19:04)* Asked for spaced repetition to be explained before
    adopting it — specifically questioned why it'd beat manually picking
    "weakest" and occasionally randoming through everything active.
28. ✅ *(19:08)* Wants uneven repetition under manual control: some cards
    should come up a lot, others rarely, based on personal mastery —
    worried a real spaced-repetition algorithm would space a card too far
    out after just one good answer. *(Satisfied by the Weakest/Strongest
    filters + per-card score, manually driven rather than automatic.)*
29. ✅ *(19:12)* Floated turning that into a separate study mode alongside
    "choose a pool + choose a count." Built on Oct 3 as a new "Due"
    filter — a simplified SM-2 that derives each card's schedule from
    its existing grade history (no new storage), with Hard/Missed
    resetting the pass streak so one good answer right after a rough
    patch can't push the card far out again. See the "Spaced
    repetition" section in `CLAUDE.md` for the full mechanics.
30. ✅ *(19:16)* Wants historical per-card attempt tracking, plus a small
    calendar showing how many cards were studied each day (a "racha" /
    streak) — the original ask behind what later became the activity
    heatmap.
31. ✅ *(19:17)* Said to just go ahead and ship whatever, but it has to
    live on the home screen.
32. 🌀 *(20:11)* Rejected/reverted whatever had just been pushed at that
    point.
33. ✅ *(Sept 15, 00:40)* Repeated #21 (non-active cards must not enter
    another filter's play pool) — it had been implemented once, but got
    reverted when the theme change shipped, so redo it.
34. ✅ *(00:43)* Bug: the "Play these" count wasn't decreasing when a card
    got unchecked, and playing "Non-graded" still pulled in a non-active
    card.
35. ✅ *(03:36)* Cards graded before ending a session early should still
    count toward the score — they weren't.
36. ✅ *(03:36)* The Undo button's arrow icon looks wrong — should be
    horizontal, not vertical.
37. ✅ *(03:39)* Flagged what looked like a grading bug (newly-missed
    cards showing yellow instead of red) and asked for it to be
    analyzed. *(Investigated and explained as the rolling-average design
    working as intended, not a bug.)*

## Sept 15 — multiple choice mode, code organization

38. ✅ *(14:03)* Wants to introduce another kind of exercise beyond
    flashcards.
39. ✅ *(14:04)* Specifically wants a multiple-choice mode where the
    wrong answers are kanji that actually look alike (shared
    radical/shape), not random ones.
40. ✅ *(14:15)* Flagged a worry that hand-picked distractor pools would
    cap every session at 10 questions.
41. ✅ *(14:26)* Confirmed multiple choice must not affect existing
    scoring, and reported lag when picking an answer.
42. ✅ *(14:33)* Reiterated: multiple choice must stay fully separate from
    scoring, and asked why lag had been introduced — didn't want it.
43. ✅ *(14:45)* Delete "Deck 2" from the app entirely.
44. ✅ *(14:49)* Disliked the new "continue" button popping into the
    layout after answering in multiple choice (it shifted the page) —
    wants tap-anywhere-to-continue instead.
45. ✅ *(17:50)* Felt the codebase was too cramped in one file and asked
    for it to be split up in a way that's actually navigable — couldn't
    find the multiple-choice logic.
46. ✅ *(18:07)* Asked for an audit of whether the code is clean,
    scalable, efficient, and human-readable, with some general JS best
    practices to weigh (batching DOM reads/writes, cleaning up event
    listeners, a simple state-object pattern, localStorage-based
    persistence).
47. ✅ *(18:39)* Suggested that when a confusable-kanji group has more
    than 4 members, the multiple-choice distractor pool for that
    question should be drawn randomly from the whole group, not a fixed
    subset — and supplied a 23-group confusable-kanji list to use as the
    starting data.
48. ✅ *(20:24)* Add 気 and 長 as a confusable pair.
49. ✅ *(Sept 16, 03:49)* Same 気/長 pair from #48 — elaborated the reason
    (both have an "X"-like crossing stroke and several top strokes).

## Sept 16 — per-filter counts, confusable-kanji tooling, MC polish, README

50. ✅ *(03:52)* Wants the 10/25/50/100/All count buttons to apply to
    whichever filter is currently selected, not always the whole deck —
    and to gray out any count bigger than what that filter actually has.
51. ✅ *(03:52)* Wants the confusable-kanji list moved into its own file
    (so it's easy to edit/import), and a way to study just the confusable
    kanji in both flashcards and multiple choice.
52. ✅ *(04:20)* Confirmed removing the now-redundant "Play these" button
    (superseded by #50), and flagged a bug: "Non-active" cards should be
    playable when that filter is selected.
53. ✅ *(04:29)* Clarified the real bug was in "Non-graded", not
    "Non-active" — when only non-active cards match, every count should
    show grayed out rather than swapping to a text message ("every card
    here has been studied").
54. ✅ *(04:34)* Reported the grayed-out numbers still weren't showing for
    that same case.
55. ✅ *(04:37)* In multiple choice, the prompt should show only the
    meaning, not the bracketed on/kun readings after it (e.g. "Water",
    not "Water [kun: みず, on: すい]").
56. ✅ *(04:41)* Asked whether the confusable-kanji distractors would
    still work under the new per-filter count system.
57. ✅ *(04:45)* In multiple choice: don't require a second tap to advance
    after a correct answer — auto-advance, keep the green/red flash, and
    make the green a true green rather than mint-tinted. Keep
    tap-to-continue only for wrong answers, highlighting the correct
    option green and the picked one red.
58. ✅ *(04:53)* Bug: after a correct answer, the option in that same grid
    position stayed green forever on the next question. Also: replace
    the two results-screen buttons ("Study again" / "Choose another
    deck") with a single button that goes back to the deck.
59. ✅ *(05:07)* Asked for an internal README explaining the whole project
    technically for a future Claude session, deliberately kept off the
    published site, containing the phrase "ai slop" somewhere.
60. ❔ *(14:03)* Asked why every reply showed a "+295" diff — question
    about `CLAUDE.md` being re-injected into context every turn. I
    offered to rename it to something that isn't Claude Code's
    auto-loaded convention, to stop the repeated injection; never
    confirmed or acted on.

## Sept 17–18 — CSV import, activity heatmap, home-screen cleanup

61. ✅ *(Sept 17, 04:21)* When uploading a CSV with only front/back
    columns, asked whether the app can fill in the rest itself.
62. ✅ *(04:23)* Pushed back on `id: null` being fine for those
    auto-filled cards, and asked for exact-duplicate rows to just be
    dropped on import.
63. ✅ *(04:40)* Asked for ideas for other Japanese-learning app features,
    given the app already has flashcards and multiple choice.
64. 🌀 *(Sept 18, 06:58)* Asked me to keep asking questions until I
    understood, then requested an activity heatmap: colored by how many
    cards were played that day (a heavy day should look visibly stronger
    than a light one), placed on the home screen below the deck list,
    spanning more than just the current month. *(Built as a GitHub-style
    horizontal scroll, then reworked into a monthly calendar at #65.)*
65. ✅ *(13:34)* Revised the heatmap: show one month at a time, swipe
    sideways to change months (blocking future months), rows as weeks
    and columns as days, day-of-week headers Monday-Sunday (M T W T F S
    S).
66. ✅ *(13:42)* Corrected the previous fix: blocking navigation into a
    future *month* didn't mean hiding the remaining days of the
    *current* month too — the full month should still render, and the
    calendar has to be the very last element on the home screen, below
    the upload-deck button.
67. ✅ *(13:45)* Remove the "Deck list." tagline text, and add a small,
    subdued gray divider line between the deck list and the upload-CSV
    button.
68. ✅ *(13:47)* Remove the "Flashcard activity" label above the calendar
    too.
69. ✅ *(18:31)* Clarified they meant only the label text, not the
    calendar itself, after thinking it had been deleted (it hadn't).

## Sept 22 — this document

70. ✅ *(05:17)* Create this requirements document, in order, covering
    everything asked across the whole chat — flagged that something
    asked for earlier never got done, but said it isn't urgent.
71. ✅ *(later same day)* Add a status marker to every item above — ✅
    Done, 🌀 Reverted, ❌ Rejected, or ❔ Forgotten.

## Oct 3 — the spaced-repetition mode (item #29, finally)

72. ✅ *(morning)* Asked me to actually build the spaced-repetition mode
    from #28/#29: investigate how spaced repetition works, implement
    it, and explain both the calculation and whatever changed in the
    deck's data format (CSV/JSON). See the "Spaced repetition" section
    in `CLAUDE.md` for the mechanics — short answer on the data-format
    half: nothing changed, no new column, no new storage key, it's all
    derived from grade history that was already being saved.
73. ✅ *(afternoon)* 8 filters had gotten too many to cycle through one
    tap at a time — asked for ideas on rebuilding it to be user/UI
    friendly, then (after a live mockup) pushed back that a plain
    dropdown would be boring/hard to tap. Built as a bottom-sheet tile
    grid instead (grouped, live counts per tile) — see "The filter
    sheet" section in `CLAUDE.md`.
74. ✅ *(same day)* Two fixes to the new filter sheet: the trigger
    button looked bigger than "Unselect all" next to it (now share one
    CSS rule for sizing, confirmed pixel-identical), and swiping down
    to dismiss without picking a filter fell through to the browser's
    own pull-to-refresh instead of closing the sheet (now a real
    drag-to-dismiss gesture, with body-scroll locked while the sheet
    is open so that can't happen).

## Oct 6 — skipped cards were throwing off the filter numbers

75. ✅ *(morning)* Three related fixes, all about non-active (skipped)
    cards and the filter sheet: (1) a filter's displayed count —
    trigger label and sheet tile alike — was the raw number of
    matching cards, including skipped ones, which could badly disagree
    with what "All" actually gave you (e.g. "Due (37)" when only 4
    were active); now it's the playable count everywhere, consistently.
    (2) Fine to keep showing skipped cards in the list, but now they
    sort to the end instead of being interleaved at their normal
    filter position. (3) Unchecking a card in the list leaves it right
    where it is (no immediate jump to the bottom), but the numbers
    update live, and the next time that filter is (re-)picked from the
    sheet it re-sorts, pushing the newly-skipped card down with the
    rest. See the "Play pool vs. list membership" section in
    `CLAUDE.md` for the mechanics.
76. ✅ *(later)* Asked how "Original" works and whether it's now a
    duplicate of "Active," since the two showed the same card after
    #75's playable-count fix (both excluded skipped cards). Clarified
    it isn't a duplicate, order aside — but then asked the sharper
    follow-up: shouldn't "Original" just show and play literally
    everything, skip toggle included? Agreed and implemented: Original
    is now a second deliberate exception alongside Non-active in
    `playableCardsForMode()` — its count, list, and play pool all
    include every card in the deck regardless of active state, so
    picking Original and tapping "All" genuinely studies the whole
    deck. Toggling a card's checkbox while viewing Original still
    updates the stored flag (every other filter still respects it),
    just doesn't change Original's own pool, which was never filtered
    by it to begin with.

## Oct 8 — authentic kanji font in flashcards

77. ✅ Asked for the kanji on flashcards to look bigger and use an
    authentic Japanese brush-style font, naming Yuji Syuku (or Yuji
    Mai / Yuji Boku as alternatives). Implemented with Yuji Syuku,
    loaded from Google Fonts in `index.html`'s `<head>` — the first
    external network dependency this app has had, everything else is
    same-origin. New `--font-kanji` token in `style.css`, applied to
    `.card-front .card-text` (the big front-facing kanji, scoped to
    the front only so the English meaning on the back keeps using
    `--font-display`) and `.card-front-recap` (the smaller kanji
    recap shown above the meaning on the back, for visual
    consistency). Front-face font-size went from 1.6rem to 4.5rem;
    the back recap went from 1.05rem to 1.3rem since the brush face
    reads thinner than the old serif at the same size. Multiple
    choice is untouched — the user's ask was specifically about
    flashcards.

## Nov 6 — the ELISA game link

78. ✅ Uploaded a standalone HTML file (a probability/statistics quiz
    game themed around dental word problems, built by the user's
    uncle for their cousin Elisa), asked for it to be added to the
    app with a button somewhere labeled "ELISA" that opens it.
    Implemented as a fully separate static page, deliberately
    outside the 14-file shared-scope JS app — see "The ELISA game
    link" in `CLAUDE.md`.
79. ✅ *(next day)* Uploaded a much bigger second version of the same
    file (1301 lines vs. the original 540) and asked to update it.
    Swapped `games/elisa.html` for the new version, byte-for-byte,
    same filename — no changes needed anywhere else (button markup,
    `06-deck-list.js` wiring, cache-buster all untouched, since
    nothing about the integration point changed). The new version
    expands from two topics (Uniform/Normal) to eight — adds
    Probabilidades básicas (incl. Bayes), Binomial, Poisson,
    Exponencial, Regresión lineal, and Descriptiva — plus a topic
    picker screen, a formula-cheat-sheet review step before each
    round, and a timed two-part exam-simulation mode. Verified safe
    the same way as the original (no external network calls, no
    eval of untrusted input, same localStorage-only pattern) and
    tested end-to-end with Playwright before shipping.

## Nov 19 — a second standalone page: Tibia

80. ✅ Uploaded another standalone HTML file ("Tibia Timers" — a
    respawn/cooldown timer tool themed for the game Tibia, chimes via
    Web Audio API, custom icon upload, localStorage-persisted timer
    list) and asked for a "Tibia" button linking to it, same as
    ELISA. Implemented identically: `games/tibia.html` (byte-for-byte
    as given), a button reusing `.deck-upload-btn`, wired in
    `06-deck-list.js` with a plain navigation, placed between ELISA
    and the heatmap so the heatmap keeps its last-element status.
    Confirmed safe (only external call is the same Google-Fonts
    pattern already established for Yuji Syuku) and tested end-to-end
    with Playwright — added a timer, started it, confirmed it rang.

## Nov 26 — site restructure + a 4th page: Mana Regen

81. ✅ With a 4th functionality coming (Tibia mana regen calculator),
    asked for a restructure: a home screen with ONLY 4 buttons (Anki,
    ELISA, Tibia Timers, Mana Regen), the game buttons removed from
    inside the Anki app itself, a "Home" link added there instead
    (explicitly: not easy to misclick on a phone), and a mana-regen
    calculator with checkboxes for every applicable buff (items,
    daily rewards/resting area, promotion, vocation), excluding
    potions/consumables — asked specifically about regen over time,
    not instant restores. Implemented as:
    - `index.html` is now a plain 4-button hub (nothing else on it);
      the old `index.html` (the whole Anki SPA) moved to `anki.html`
      unchanged otherwise.
    - `anki.html`'s deck-select screen lost the ELISA/Tibia buttons
      and gained a small `.back-link`-styled "← Home" link (same
      small, corner, easy-to-ignore-while-scrolling treatment as
      every other back-link in the app, not a big button) — see
      CLAUDE.md for why that satisfies "hard to misclick."
    - `games/mana-regen.html` is new, built from scratch (not
      third-party) using the Tibia Fandom Regeneration page's table,
      which the user pasted directly after two automated fetch
      attempts (tibia.fandom.com and tibia.com) both failed on this
      session's network allowlist. Vocation + promoted dropdown/
      checkbox, resting-area/streak checkbox, Soft Boots checkbox,
      a mutually-exclusive Ring of Healing/Life Ring dropdown (same
      equipment slot, can't wear both), a well-fed checkbox (regen
      is 0 without it), and a time field with quick presets. Verified
      every combination's arithmetic by hand against the tool's own
      output via Playwright before shipping.
82. ✅ *(immediately after)* Said she only wants checkboxes, doesn't
    like dropdowns. Replaced both `<select>` elements (Vocation,
    Ring) with checkbox groups — not `<input type="radio">` either,
    literal `<input type="checkbox">` throughout — made mutually
    exclusive via a small `makeExclusiveGroup()` helper (checking one
    unchecks its siblings; unchecking the only checked box re-checks
    it, so exactly one stays selected). Re-verified the same set of
    hand-computed scenarios against the new checkbox UI.
83. ✅ *(immediately after)* Five more tweaks in one message: drop the
    mana/hour numbers from every label (vocation, ring, soft boots),
    drop the Rookie option entirely, merge vocations that share a
    mana rate into one checkbox each (Paladin/Monk, Sorcerer/Druid),
    "Fed" instead of "Well fed" with its explanation removed, split
    "Resting area + daily streak 6+" into two separate checkboxes
    (doubling now requires both checked), Ring of Healing/Life Ring
    lose their rate suffixes, Soft Boots loses its subtitle. All
    done; caught and fixed one bug along the way (a leftover call to
    the now-deleted `updatePromotedAvailability()`, since Rookie's
    removal meant every vocation group has a valid promoted rate and
    no disabling logic is needed anymore) before re-verifying the
    same hand-computed scenarios against the new layout.
84. ✅ *(immediately after)* Five more changes: remove the closing
    disclaimer ("rates can change, source is Tibia Fandom"); remove
    "None" from the Ring options and let the checkbox be unchecked
    (it no longer forces exactly-one-selected, just at-most-one);
    remove "No difference for Knight" under Promoted; rename "Ring"
    to "Items" and move Soft Boots into it; and show a breakdown
    table at the end listing how much mana each active source
    (vocation, items) contributes, plus a total row. Implemented all
    five, including a new `allowNone` parameter on the checkbox-group
    helper for the Ring change, and re-verified every combination's
    arithmetic (including the per-row breakdown summing to the total
    shown above it) with Playwright.

## Nov 27 — shrinking the Tibia timer cards

85. ✅ Asked for the timer cards in `games/tibia.html` to be smaller so
    ~3 fit on her phone screen at once ("usualmente uso 3") — the
    first user-requested edit to either third-party page (previously
    hands-off except for swapping in a whole new version the uncle
    sent). Measured first: shrinking fonts/padding alone wasn't
    enough (3 idle cards need ~1150px on a 664px viewport). The real
    fix was collapsing each card's setup fields (duration, time-left-
    now override, sound picker) down to just name + countdown while a
    timer is actually running, via a new `.is-running` class toggled
    in `start()`/`stop()` — that alone gets a running card to ~160px,
    comfortably fitting 3 plus the header. General padding/font trims
    on top of that. Stopping a timer fully restores its setup fields,
    nothing lost. Verified with Playwright: 3 added, all started, all
    fit without scrolling; stopped one and confirmed its fields came
    back; let one actually ring while collapsed and confirmed the
    alert still fires correctly.
86. ✅ *(next day)* Liked the collapse, but two follow-up fixes: the
    full-width red Stop button while running looked out of place —
    replaced with a small pill-style "Stop" button next to the "Time
    left" label instead (the big green "Start" button still shows,
    full-width, while idle; only the running state changes). And the
    name shouldn't look like an editable textbox once it's running
    and locked — added it to `lockInputs()` (it wasn't disabled
    before, just visually still a box) and styled `input.name:disabled`
    to drop its border/background, so it reads as plain gold text
    instead. Also asked for UI alternatives/design ideas for the
    cards in general — exploratory, answered in chat, no
    implementation yet pending a chosen direction.
87. ✅ *(same day)* Picked a direction from the offered options: lean
    further into the Tibia theme rather than go minimal/flat or
    restructure into a list. Implemented: a small per-timer icon
    (sword/potion/scroll/shield/food/spell — flat SVGs matching the
    header flask's own visual language) picked from a swatch row,
    shown next to the name at all times including the collapsed
    running state, persisted per timer in `localStorage['tibia-
    timers']`; and a more "carved game-panel" card frame (subtle
    gradient background + an inset highlight border line) instead of
    the previous flat rectangle. Verified the icon picker, its
    persistence across reload, and that 3 running timers (each with a
    different icon) still fit on one screen exactly as before.
88. ✅ *(next day)* Didn't like the card after all: wanted the stop
    control at the top-right corner as a bare ✕ (not a pill that says
    "Stop"), the existing white ✕ delete button gone, and the name
    bigger. Realized these two asks describe the same button: made
    the corner ✕ dual-purpose — deletes the timer while idle
    (unchanged), restyled red and rewired to stop it instead while
    running, same physical spot, no layout shift. Removed the
    `.stopmini` pill next to "Time left" entirely (that slot is just
    the label again now). Name font-size 15px → 20px. Verified:
    corner-✕ still deletes while idle, stops (not deletes) while
    running, and its title attribute swaps between "Remove timer"/
    "Stop" so it's not just a silent color change.
