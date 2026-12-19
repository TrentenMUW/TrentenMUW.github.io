# Build Log: TCSS 490 Artifact 1

## Oct 11, 2026: Planning and drafts (Claude, web chat / Cowork)
- Asked Claude to read the assignment page and list the required tasks.
- Asked for a plan: GitHub Pages hosting on my account, plain HTML/CSS/JS, UW purple/gold, clean and minimal.
- Claude produced two layout drafts (Grid and Timeline). I picked Draft A (Grid).
- Claude wrote this handoff doc for Claude Code.

## Oct 11, 2026: Build and deploy (Claude Code)
- Asked Claude Code to read the assignment, handoff doc and draft → it summarized them and listed what it still needed from me (tagline, About, reflection, ideas).
- Asked it to start building → the original project folder was under `C:\Program Files` and not writable, so it built the repo in `C:\Users\trent\TrentenMUW.github.io` instead. `gh` (GitHub CLI) wasn't installed, so it installed it with winget.
- Scaffolded `index.html`, `styles.css`, `artifacts.js`, `script.js`, `README.md`, `.nojekyll` from Draft A, dropping Draft B and the draft switcher. Card content lives only in `artifacts.js`; `script.js` escapes all text before rendering.
- Changed from the draft: the grid uses `minmax(min(300px,100%),1fr)` so cards can't overflow at 375px, and planned cards show a link/reflection as soon as those fields are filled in (not only when status is "complete").
- Had me sign in to the GitHub CLI (`gh auth login`, browser login as TrentenMUW) → it created the public repo `TrentenMUW.github.io`, pushed, and confirmed Pages was already enabled. Site went live at https://trentenmuw.github.io within about a minute.
- Checked the live page: all 5 cards render, no console errors, no horizontal scroll at phone width, and light and dark mode both look right.
- I chose to deploy with the placeholder text (tagline, About, card 1 reflection, ideas for cards 2–5) for now and fill it in later.
- Gave Claude my tagline, About text, card 1 reflection, and one rough paragraph of ideas per card for Artifacts 2–5 → it tidied the wording (typos, splitting each paragraph into 2–3 idea bullets) and gave cards 2–5 working titles from my notes. No `TODO(Trenten)` placeholders remain.

## Oct 19, 2026: Artifact 2 card (Claude Code, from the Continuum session)
- Asked Claude Code to update the Artifact 2 card now that Continuum is finished, leaving placeholder text for my reflection → it edited only `artifacts.js` (card `id: 2`): title "Continuum", status "complete", link https://trentenmuw.github.io/continuum/, a drafted factual description, `ideas: []`, and `reflection: "TODO(Trenten): …"`.
- My earlier working title ("Strictly speaking, am I still on track?") and its three idea bullets were replaced per the Continuum handoff; they remain in git history.
- I chose to push it with the `TODO(Trenten)` reflection placeholder for now and fill it in later.
- Gave Claude my Artifact 2 reflection and asked for minimal changes → it entered it verbatim in card 2. No `TODO(Trenten)` placeholders remain.
- Asked Claude to update the footer date → "Last updated" now reads Oct 19, 2026.

## Nov 1, 2026: Swap Artifacts 3 and 4, start Scrawdle card (Claude Code)
- Decided to swap my Artifact 3 and 4 plans → "Tracking People in Power" moved to card 3. The "AI Capabilities News Feed" ideas were removed (still in git history).
- Card 4 is now "Scrawdle", my team's daily drawing game, still in progress. It links to https://scrawdle.vercel.app and has my reflection entered verbatim. Footer date updated to Nov 1, 2026.

## Nov 7, 2026: Tagline update (Claude Code)
- Asked Claude to change the tagline → it now reads "working on artifact 5". Footer date updated to Nov 7, 2026.

## Nov 9, 2026: Mark Artifact 4 (Scrawdle) complete (Claude Code)
- Asked Claude to show Scrawdle as complete, like the other finished cards → status set to "complete" so it renders as a full-width feature card. Claude drafted a short "What it is" description from my reflection; the reflection itself is unchanged. Footer date updated to Nov 9, 2026.

## Nov 17, 2026: Artifact 5 is now TERRA (Claude Code)
- Gave Claude our Artifact 5 brainstorm doc (GlobeProject) and the project link → card 5 now points to TERRA (https://globe-project-sigma.vercel.app/), with a short description and four idea bullets summarized from the doc. It's still "planned", with no reflection yet. The Decomp/Recomp ideas were removed (still in git history). Footer date updated to Nov 17, 2026.

## Nov 24, 2026: TERRA reflection (Claude Code)
- Last week's feedback asked for a few sentences on what I worked on and which part is mine, since card 5 only listed ideas. I told Claude what I contributed (features from earth.nullschool.net, plus ideas pulled from Decision Desk HQ and Google's map services) → it drafted a short reflection from that and added it to card 5. Card 5 stays "planned". Footer date updated to Nov 24, 2026.
- Gave Claude specifics on what I took from each site (nullschool's 3D approach for wind direction and country borders; Decision Desk HQ's highlighting and info panel) → it rewrote the reflection with those details and corrected the site name to Decision Desk HQ.
- Asked Claude to widen the TERRA card to match the completed cards while keeping the "not complete" look → planned cards that have a reflection now span the full grid width with the same two-column layout ("What it is" + ideas on the left, Reflection on the right), but keep the plain background and gold Planned badge. Changed `script.js` and `styles.css`; no card data changed.
- Asked Claude for questions to expand the TERRA reflection and answered five of them (how the nullschool code was adapted, how the highlighting works, why Google's approach only partly applied, learning 3D, and the trouble with older data) → it worked my answers into the reflection, keeping my wording.

## Nov 29, 2026: TERRA progress update with screenshots (Claude Code)
- Gave Claude the GlobeProject progress folder (a summary of the day's PRs plus 14 screenshots) and asked for a card 5 update using the pictures → it added a dated "Progress" list (three.js port, live weather page, NOAA NCEI events in review, next steps) and a 6-image "Current state" gallery to card 5. The images are copied into `images/terra/`.
- To support that, `script.js` now renders two optional card fields, `progress` and `gallery`, and `safeUrl` allows relative image paths. Gallery styles are in `styles.css`, and README explains the new fields. My reflection is unchanged. Footer date updated to Nov 29, 2026.
- Asked Claude to help write a second TERRA reflection about my pace of learning and feeling like I'm barely scratching the surface of AI (and whether there's a term for it) → it suggested "capability overhang" and drafted the reflection from my words. I kept its last sentence about the term.
- Asked for the new reflection to go below the first one, labeled clearly as the reflection, with the progress list labeled as just an update → card 5's `reflection` is now two dated entries ("Reflection · Nov 24" and "Reflection · Nov 29"), and the progress list's label changed from "Progress" to "Update · Nov 29". `script.js` supports both plain and dated reflections; README updated.

## Dec 6, 2026: TERRA Dec 6 update (Claude Code)
- Asked Claude to check the GlobeProject progress folder for new updates → the summary had a new Dec 6 section (AI chat grounded in NOAA records, accuracy check, real wind, phone layouts, calmer UI with no sample data, and the Titanic voyage in review) plus 17 new screenshots. Claude added a dated "Update · Dec 6" above the Nov 29 one, with 6 new screenshots in `images/terra/dec6-*`.
- Each update now has its own screenshots: card 5's `progress` became a list of updates, newest first, and the Nov 29 pictures moved under the Nov 29 update. Thumbnails now show the whole picture instead of cropping, so the tall phone screenshots fit. README updated; my reflections are unchanged. Footer date updated to Dec 6, 2026.
- Told Claude which Dec 6 work was mine (the accuracy check, real wind, and some UI updates) → the accuracy-check and real-wind items now start with "My work:" in first person, and the calmer-Explore item ends with "I worked on some of these UI updates."

## Dec 13, 2026: TERRA Dec 13 update (Claude Code)
- Asked Claude to check the progress document for updates → it had a new Dec 13 section (my partner's Flights page, trade routes and RANDOM DATE button; Flights fixes, trade routes on the timeline, small-screen fixes, a NOAA data refresh, the Endurance voyage, and voyage questions answered from data, still in review) plus 4 new screenshots. Claude added an "Update · Dec 13" above Dec 6, with the screenshots in `images/terra/dec13-*`. Footer date updated to Dec 13, 2026.
- Answered Claude's reflection questions (my work this week, letting go of historical flights and shipping, building on someone else's code, what I learned, and wanting TERRA to be a tool for wonder) → it added a "Reflection · Dec 13" below the earlier two, keeping my wording. It also marked my Dec 13 work in the update with "My work:": the NOAA refresh (split out of the small-screen item), the Endurance voyage, and the voyage chat.

## Dec 16, 2026: TERRA final update (Claude Code)
- Asked Claude to make a final update to the Artifact 5 card with my demo video → it copied `terra-demo.mp4` (74 MB) into `videos/`, added a "Demo · Dec 16" video player above the updates (a new optional `video` card field, documented in the README), and marked TERRA complete so it shows as a purple full-width card like the other finished artifacts. Footer date updated to Dec 16, 2026.

## Dec 18, 2026: Mark Artifact 3 (Power Atlas) complete (Claude Code)
- Told Claude Artifact 3 is finished → card 3 is renamed from "Tracking People in Power" to "Power Atlas", marked complete, and links to https://trentenmuw.github.io/PowerAtlas/. Claude drafted the "What it is" description from the PowerAtlas repo (README and data manifest), including a note that the current data is a test release still awaiting human review. The old idea bullets were removed (still in git history). The reflection is left blank for me to write. Footer date updated to Dec 18, 2026.
- Asked Claude to update the stale tagline → it now reads "all five artifacts complete".
- Answered Claude's five reflection questions (how prickly the topic got, AI-collected data vs. real human review, how fast the checking work grows, carrying over lessons from Continuum and TERRA, and whether I'd use it) → Claude joined my answers into the card 3 reflection, keeping my wording.
