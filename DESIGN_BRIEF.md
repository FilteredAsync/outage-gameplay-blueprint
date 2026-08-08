# Outage — Canonical Design Brief

Single source of truth for the gameplay blueprint site. Every fragment writer treats the decisions below
as **settled canon**. Do not contradict them, do not "improve" them, do not invent conflicting mechanics.
Genuinely undecided items are listed under **Open** — write those as open questions, not fact.

Competitor facts in §12 come from a 13-agent research pass with adversarial verification (84 claims
survived, 15 were rejected). The full dossier is at `notes/mafia-competitive-briefing.md`. **Anything
marked (unconfirmed) must not be stated as fact on the site.**

---

## 0. What Outage is

A Roblox murder-mystery social deduction game in development across three Studio places: a lobby
(`Outage⚡`), the in-round place (`Game`), and a framework reference place.

Already built (mention only where relevant — this document is about gameplay, not code): Fusion 0.3 UI,
ProfileStore + Replica persistence, red networking, **R6 rigs**, an avatar market and dressing room with
a live catalogue, map voting, and a role-reveal cutscene.

The gameplay is being **completely overhauled** and the roles rebuilt. This document specifies the new design.

---

## 1. The thesis

> **You cannot see, and you cannot be sure who anyone is.**

Every system descends from that sentence. Resolve ambiguity in its favour.

---

## 2. The core inversion

3D social deduction degenerates into a huddle because the crowd is a free surveillance network. In MAFIA
this is not an emergent accident — **their own wiki advises the Town to "stay in big groups… if you are
alone, RUN."** The strategy guide endorses the behaviour players complain about.

Their fix for the resulting stalemate is a punishment: if the Mafia fails to kill for two consecutive
nights, the Mafia member with the fewest kills is automatically eliminated during the day. A stick aimed
at the killer for the town's behaviour.

**Outage inverts this**, in order of importance:

1. **Grouping loses the TOWN the game — not the killer.** The town's objective is restoring power, and
   restoration requires **simultaneous actions in physically separated places**. A huddle fails on its
   own terms and loses to the dark on a timer. Nobody is punished; the town must break itself up
   voluntarily and argue about who goes where. That argument is free social-deduction content.
   **This is the single strongest differentiator in the design — MAFIA's town has no objective at all
   beyond surviving and voting.**
2. **The crowd is the best place to kill.** No nameplates plus a proximity requirement means a crowd in
   the dark is bodies everywhere and nobody certain who is beside them.
3. **The killer manufactures isolation** via sabotage rather than waiting for it.

---

## 3. Phase gating — the spine

Abilities are gated on whether power is **on** or **off**.

- **Dark (outage):** the killer's phase. Knife, sabotage, the evil toolkit. Investigative abilities dead.
- **Light (power on):** the investigators' phase. Forensics, restoration labour, discussion. Offensive
  abilities dead.

Why it matters: **it gives the light phase a job.** MAFIA's day is a 60-second discussion timer where
nothing happens but talking. In Outage the light phase is *work*, the dark phase is *danger*, and the two
sides want opposite things about the lights.

**Two traps that must be designed around:**

- **Everyone needs a job in the dark.** Otherwise the ordinary civilian stands still waiting to be
  stabbed — the worst seat, and the most common one. Civilians get hiding, barricading, holding a light,
  listening, moving between objectives. (MAFIA's Civilian has **literally no ability**; this is their
  clearest content gap and Outage should not reproduce it.)
- **Everyone needs a job in the light.** If only the detective acts in light, acting in light identifies
  the detective. Restoration work supplies cover actions for everyone.

---

## 4. The power system

**Who controls the outage is load-bearing**, and the answer is: partly the killer.

- Outages run on a base cycle, but the killer can **trigger one early** or **hold one open** at a
  traceable cost — so the blackout is itself evidence.
- **Restoration** requires simultaneous inputs at separated stations. This is the mechanism that makes
  huddling lose.
- **Players are scattered to random points across the map when an outage begins.** Without it the huddle
  survives the vote: the town congregates to argue, the lights fall, and the outage opens with everyone
  already in one room. Dispersal breaks the clump for free and punishes nobody. The trade is that position
  does not carry across the boundary, so testimony about where somebody stood belongs to the phase it was
  observed in.
- **Generator charge is a finite match resource**, consumed by restoration, by holding lights on, and by
  calling votes (§9).

Purely scheduled outages are explicitly rejected: they reduce to day/night reskinned and make the killer
a passenger.

**Critical context — darkness is already contested territory in MAFIA, and you must not overclaim
novelty here.** Their Mafia buys the **EMP Device** perk, which kills every flashlight on the map, twice
per night, with a 5s reactivation cooldown; their wiki calls it the most important Mafia perk in the
game. Town counters with a *different purchased perk* (Adapted Eyesight, 2.5s of vision in darkness).
Mafia and Witch have native night vision and see during an EMP.

The Outage difference is one of **centrality, not invention**: in MAFIA darkness is a purchasable, timed,
twice-per-night tactical state layered on a lit game. In Outage darkness is the **default condition of the
world** and the thing both factions organise around. Write it that way — honestly — and never imply they
have no blackout mechanic.

---

## 5. The kill

- A **knife**, requiring **physical approach**. No targeting menu, no ranged resolve.
- A **commitment window** — a short locked animation where the killer is vulnerable and identifiable if lit.
- **Rate limiting is escalating cost, not a flat cooldown.** Target **1–2 kills per outage**.
  A flat 8–10s cooldown is rejected: spread out, the real limiter is travel and search time in the dark
  (10–20s) so it barely binds; in the crowd this design deliberately creates, it is a six-person wipe
  inside a minute. Instead, within one outage:
  - 1st kill — quiet, short recovery
  - 2nd — louder, wider audible radius, longer recovery
  - 3rd — effectively self-announcing

  Tune kills-per-outage and derive the curve, not the reverse.

MAFIA's equivalent is a hard cap plus a hard stop: **only one Mafia kill lands per night** (two
simultaneous attempts and one fails, likely exposing the attacker), and the night clock is cut to 15
seconds the instant an attack connects. Outage's escalating soft limit is the contrast.

---

## 6. Downed, rescue, and the finisher

- A struck victim is **bleeding out on a timer**, not dead.
- The killer chooses: **walk away** (clean, but risks a rescue) or **finish now** (guaranteed, but pays).
- **The bleed-out timer is the single most important number in the game.** Tune it to roughly how long a
  medic takes to cross the map. Too long and walking away is always correct; too short and finishing is
  always pointless. Prototype this first; expect to retune it more than anything else.
- **Downed players retain agency**: crawling, screaming, dropping or aiming a light, marking a surface.
- **The finisher's cost is information, not a stat penalty** — a directional sound, a brief flash, blood
  that persists into the light phase.

MAFIA's version: a fixed **10-second bleedout**, extended to 20s by the Hardened Vitality perk and cut to
6.5s by Survivor's Surge. Their Doctor physically reaches the body and presses a key on it, and wounded
players are highlighted when the Doctor is in range. Two effects (the Bloodlust perk and the Jester's
post-win haunt) **skip the wounded phase entirely**, making the kill instant and unsaveable. Their window
is a fixed constant; Outage's is the primary tuning surface.

---

## 7. Evidence and testimony

> **The killer's dark-phase risk decisions generate the light-phase clues.**

Kills leave *partial* information: a flash lighting a room for a frame, a scream with a direction, a
silhouette, a blood trail, a door left open, an outage that began suspiciously soon after someone walked
off. Direction without identity; presence without action; timing without actor.

**CORRECTION — do not repeat a claim made earlier in development.** MAFIA's Detective is **not** an
alignment oracle. It is a **forensics role**: night vision plus up to three scans per night, where a scan
on a footprint identifies its owner **and draws an arrow to that player's current position**. Footprints
are classed recent versus old; handprints are readable on doors, lockers and closets. A "Detective
Rework" in mid-2026 *added* the scan-to-identify step because the role was too weak without it. Their
Janitor-equivalent perk ("Without a Trace") erases footprints and handprints and makes corpses
unreportable. Corpses persist in the world at the kill site and are reportable.

So evidence-based investigation is **not** a differentiator on its own. The honest differences are:

- Their forensic scan resolves to **certainty plus a live position arrow** — an answer. Outage's evidence
  stays **partial and contestable**, which is what makes testimony (and lying about testimony) the
  social material.
- Their information layer is **purchased**: perks bought with earned currency, rotating daily, stacking.
  Outage keeps information asymmetry **inside roles**, which avoids the balance debt described in §12.
- Outage has no nameplates, so a silhouette is genuinely ambiguous; in MAFIA identification is free.

---

## 8. Identity and light

- **No nameplates.** Identity is inferred from silhouette, clothing, voice/text, and behaviour.
- **The avatar is the identity signal.** The dressing room and catalogue already built stop being
  cosmetic and become the recognition system. "It was someone in the red jacket." Design consequences:
  outfits must be distinguishable in silhouette and in low light, palettes matter mechanically, and two
  players in similar outfits becomes a gameplay event rather than a bug.
- **Light is scarce and directional.** Carrying light means seeing but being visible and identifiable;
  being dark means anonymous but limited. A group needs light to hold together, and light makes them a
  beacon.

### 8a. Visibility — how anyone sees anything (settled)

**Dark must not mean black.** The thesis has two clauses and only the second is load-bearing: if darkness
prevents *navigation* the game does not function, but if it prevents *identification* the game works as
intended. The spec is therefore three radii, not one visibility value:

| Layer | Range | What it gives |
|---|---|---|
| Navigate | always | geometry, walls, doorways, stairs read as shapes; nobody ever gropes blindly |
| Detect | ~20–30 studs | a person is there — a silhouette, a movement |
| Identify | ~5–8 studs, or in light | *who* it is, by outfit and build |

**Detection range being far larger than identification range is the game.** You almost always know someone
is near you; you rarely know who. Numbers above are starting points to tune, not decisions.

**Three light sources, none of which is a player:**

1. **Ambient floor** — emergency lighting, windows, exit signs, screens. Level design's job, not a system.
   It guarantees navigation and creates **pools**: standing in one means you can be identified, standing
   outside means you cannot. The map becomes a risk gradient rather than a uniform void.
2. **Stations light themselves** — anything the town must find in the dark carries a pilot light or hum.
   An objective you cannot locate is tedious, not tense, and a breaker on standby power is free fiction.
3. **Sound as a first-class channel** — footsteps, breathing, doors, station hum, a scream with a
   direction. Audio does half the navigation and most of the threat detection, and should be specified as
   precisely as the radii.

**REVISION — everyone carries a flashlight.** An earlier draft said "not everyone has a flashlight." That
is discarded: it created haves and have-nots by lottery and handed some players a round of being blind.
Everyone has one; the constraint is that **using it marks you**, plus a battery. The trade becomes a live
decision made continuously rather than a roll at match start.

**The battery recharges automatically at each light phase. There is nothing to scavenge.** It is a
per-outage budget, so light is cheap early and scarce late — tension peaks in the last third, exactly when
the town is scrambling to finish restoration. Battery pickups are explicitly rejected as a baseline: they
are a second objective competing with restoration, they are the easier and more selfish one, and they
convert social-deduction time into inventory-management time. (A *rare* oversized-charge pickup is
acceptable as a later addition — a honeypot, never a necessity.)

**Running out is a downgrade, not blindness.** A dead battery drops you to the ambient floor: you still
navigate, you still detect people at range. You lose **identification and reach**. This is what makes
spending the battery a real decision instead of a hoarding problem.

**Do not link flashlight drain to generator charge.** Tempting — the town lighting up out of fear would
literally spend what it needs to win — but players cannot observe an aggregate pool they are all drawing
from, so it punishes them for something invisible. Keep the phase-level link that already exists (holding
lights on during the *light* phase draws charge) and leave individual flashlight use free.

**Vision is near-symmetric; the killer gets no night vision.** MAFIA gives its Mafia and Witch native night
vision and sight through the EMP. Outage rejects that: if the killer identifies freely and nobody else can,
the uncertain-identity thesis binds only the town and the killer plays an easier, different game. The
killer's edge is **initiative and knowledge** — they know who they are and when they will strike.

**The killer does not hunt, they stake out.** The town must reach known, fixed, self-lit stations to end
the outage, so the killer picks one and waits, and the town knows they might be waiting. The restoration
objective solves the killer's targeting problem for free.

**A killer who cannot identify reliably can stab the wrong person** — an ally, or the one player about to
vouch for them. Treat that as a feature: mistakes generate evidence, stories and comedy, and a killer with
night vision never makes them.

**Honest framing versus MAFIA.** They also replace the Roblox avatar — players pick a **disguise**, a
character model bought with soft currency, and v2.1 renders the chosen disguise in the first-person
viewmodel. So "you don't play as your Roblox avatar" is not novel. The differences that *are* real:
their disguises are **shop inventory**, ours are **player-assembled** from an existing catalogue; and
critically **they render nameplates**, so their disguise is flavour while ours is the identification
mechanism. Their muzzle flash is already a positional, occludable world light rather than a broadcast
screen effect, and a Silencer perk removes it and caps gunshot audio at 80 studs — good prior art worth
acknowledging.

---

## 9. Voting and win conditions

Reskinning a click-vote differentiates nothing. Change what the vote *is*.

**Primary — voting costs power.** Calling a vote turns the lights on and draws finite generator charge.
A match contains a limited number of votes, and each is power not spent on winning. "Let's just skip and
see" acquires a price; the town must argue whether an accusation is worth a vote; the resource ties into
restoration.

**Secondary — the vote is an aimed gesture, revealed simultaneously.** The character raises an arm and
points, tracking the mouse. A portrait row carries every living player, **rendered in their assembled
outfit rather than a headshot**, so the ballot speaks the same language as accusations made in the dark.

**Nothing resolves until the buzzer.** Aiming is private during the countdown — no tally, no counts, no
indication of who is pointing where. On zero, every arm snaps to its target at once and the portraits
resolve together. Only **lock-in** is shown during the countdown (who has committed, never at whom), so
the wait stays readable without leaking a vote.

**Explicitly rejected — positional voting.** An earlier draft had players vote by standing behind the
accused. It is discarded because it fights the premise: with no nameplates, a ballot counted by working
out which body stands behind which body cannot be read. Do not reintroduce it.

**Explicitly rejected:** a Judge-style dedicated tiebreaker role — a patch on a system where ties are
common. With scarce votes, a tie should simply mean wasted power. Note that blind voting *increases* tie
frequency by removing bandwagoning, so the charge budget must be sized assuming a meaningful fraction of
votes resolve to nothing.

**Variant under consideration (not the default):** revealing the tally without revealing who cast it.
Simultaneous reveal already kills bandwagoning, so anonymity now buys only protection for the quiet
player, at the price of every post-vote read.

**Win conditions.** Town wins by restoring power / surviving to full restoration. The killer wins at
parity **or** by running the generator to zero. A killer win condition tied to darkness rather than only
to body count is what keeps the power system load-bearing. Exact thresholds are open.

For contrast: MAFIA's Town wins by eliminating all Evil; Mafia wins on **numerical parity**, not by
killing everyone; their Jester wins by being voted out; their Saboteur wins by merely surviving.

---

## 10. Roles

The roster is being rebuilt. Do **not** invent a definitive named roster and present it as settled.
Settled is the *framework*:

- Primary axis is **phase**: dark-active, light-active, or both. This comes before alignment, because a
  roster weighted toward light-phase roles leaves the blackout empty.
- Every role needs a **cover action** in its inactive phase, or idleness identifies it. Test: can an
  observer at distance distinguish this role doing its job from a civilian doing restoration work?
- **No filler roles.** MAFIA's Civilian has no ability whatsoever, and their specials are gated behind
  player-count thresholds, so in a large round many players get nothing to do at night but hold a
  flashlight. 14 roles with real verbs beats 13 where one is filler.
- Audit the existing roster by sorting on phase, checking cover actions, checking each ability against
  the evidence loop, and flagging any role that trades on **certain identification** — those evaporate
  once nameplates are removed.

---

## 11. Open questions

- Bleed-out duration versus medic traversal time — prototype first.
- Whether outages are killer-triggered, cycle-based with killer influence, or both; cost of triggering.
- How many votes a match's generator charge buys.
- Kills per outage at various player counts.
- Whether the anonymous ballot becomes a mode.
- Round length, player count, outages per match.
- **R6 versus R15.** MAFIA forces R15 (`MorphToR15`) and therefore gets working layered clothing and the
  full accessory catalogue. Outage's R6 rigs cannot wear layered items, which constrains silhouette
  variety exactly where the design now needs it most. Decide early.

---

## 12. Verified competitor facts

Cite these. Do not embellish. **Do not state (unconfirmed) items as fact** — either omit them or attribute
them as unconfirmed reports.

**Platform record** — Universe `7497471789`, root place `113232329524315`, created **2025-04-06**,
republished 2026-08-06. **62,322,786 visits**, **96.8% approval** (105,361 up / 3,443 down), 205,637
favourites, ~6,100 concurrent with an all-time peak of **7,894**. 49-player root place. Genre Survival.
`universeAvatarType` **MorphToR15**. **Zero badges** on the universe. Group 126,260 members, owner
`diorgvbi`. Average session **12.21 minutes**.

**The legacy delta — the most useful single fact on this page.** The previous version (universe
`4204044059`) sat at **64.1% approval, 18.5M visits, peak CCU 3,187**. Same team, same genre, same
audience. The v2 remake moved it to 96.8% / 62.3M / 7,894. Execution, not concept, produced that.

**Place topology.** Nine places. Entry place (cap 49) teleports to "Main Game" (cap 50) or a separate
**"Pro Lobby"** (cap 50), plus a Tutorial place.

**Round structure.**
- First Day Phase **15 seconds** — a setup window, not a discussion; perk selection happens here.
- Night **up to 90 seconds**. Everyone free-roams a dark map; nobody is frozen. Every player carries a
  flashlight. Chat is restricted for all except the Mafia, who have a private channel.
- **Only one Mafia kill lands per night.** Attacks use a gun (any range) or knife (close only), aimed and
  fired in the world.
- An attack **downs** the victim: **10s bleedout** (20s with Hardened Vitality, 6.5s with Survivor's Surge).
- On attack the night clock is **cut to 15 seconds** (25s / 12s with those perks).
- A **transition window** between night and discussion, not a hard cut. Corpses persist at the kill site.
- Discussion **60s**, one global text channel. Excluded: a Witch-silenced player, the Detainer, and the
  detainee.
- Voting **30s**. Flat vote plus explicit **Skip**; no nomination, seconding, or trial step. Skip ends
  voting early. **Skip is disabled at 5 or fewer alive.** Tie with no Judge = nobody dies; with a Judge,
  the Judge decides.
- Grace **10s**, then night. A full cycle is ~100s of day plus a night that usually collapses to ~15–25s.
- **Anti-stall:** two consecutive killless nights auto-eliminates the Mafia member with the fewest kills.

**Roles (13).** Town (8): Civilian (no ability), Detective, Doctor, Detainer, Janitor (cleans the
Saboteur's traps — not the genre Janitor), Judge (tiebreak only), Suppressor (deletes one player's vote),
Vigilante (public day-phase shot; dies too if the target was not Mafia or Witch). Evil (2): Mafia, Witch
(silences one player, cannot be killed by the Mafia). Neutral (3): Bodyguard, Jester (wins by being voted
out, then gets an instant Doctor-proof revenge kill on a later night), Saboteur (drops slowing traps,
locks doors and lockers, wins by surviving).
Roles are **gated by lobby size** — confirmed entries: Detective 3, Judge 8, Vigilante 10, Suppressor 11,
Bodyguard 13; Saboteur always present. (unconfirmed: Detainer 9 vs 10; second Doctor 16 vs 19; **the Mafia
count curve did not survive verification — do not cite any evil-count ramp**.)
**Role reveal on death is role-specific, and concealment is the default** — Civilian, Janitor and
Suppressor hide their role; a perk exists purely to force a corpse to reveal name and role.

**The perk layer.** Perks are bought with soft currency from a daily-rotating lobby shop and swapped
before night. Named perks: EMP Device (kills all flashlights map-wide, 2×/night, 5s reactivation),
Adapted Eyesight (2.5s of vision in darkness), Bloodlust (instant unsaveable kills), Hardened Vitality,
Survivor's Surge, Silencer (removes muzzle flash, caps gunshot audio at 80 studs), Without a Trace
(erases prints, makes corpses unreportable), All Seeing Eye (reveals players within 200 studs to the
Mafia team once per night), Strange Encounters (highlights seen players within 75 studs, respects line of
sight), SOS, Face Value, Reverberate.

**Communication is text only — no voice chat.** Players invented signalling to compensate: flashing a
flashlight over a body to summon the Doctor, shaking your head if silenced. The Witch's silence is a
**shadow-mute** — the target types normally and nobody sees it.

**Monetisation.** Three on-sale passes totalling **1,717 R$**: Inner Circle [Lifetime] 979 R$ (+25% XP
and currency, disguises, daily token), Raise the Cap 539 R$ (unlocks all roles for boosting, up to 2×
boost effectiveness), Admin Panel 199 R$ (private-server commands). Two soft currencies: Credits buy
disguises and **perks**; Tokens buy **role boosts and map-vote boosts**. Free faucet via promo codes and a
daily login track that hands out a gameplay perk at day 7. Net read: mostly cosmetic and convenience with
**one genuine competitive SKU** (pay for better role odds) and one indirect accelerator.
**The instructive move is a de-escalation:** the legacy game sold seventeen passes including per-role odds
(2X MAFIA CHANCE, 2X DETECTIVE CHANCE and so on); v2 collapsed that into one boost pass plus a token
drip, and the rating went from 64.1% to 96.8%. The advantage is still sold — it is just no longer a wall
of pay-to-win SKUs on the store page.
(unconfirmed: perk prices and tiers, disguise prices by rarity, timed Inner Circle products, and the
absence of a battle pass.)

**Maps.** Roughly 19 listed with about 14 playable and 5 vaulted (count disputed between sources).
Confirmed names include Casino, Club, Hospital, Leisure Centre, Library, Manor, Motel, Mountains, Office,
Outpost 3, Rave, Sorority, Station, Subway, Underground, Town: Brenton. Maps are built around a **central
voting area** with sitting animations — "Sit at the table. Read the room. Cast your vote."

**Update cadence.** Roughly one player-visible drop every 2–4 weeks; v2.0 on 2026-06-06 (UI rebuilt),
v2.1 on 2026-06-29 (a QoL update responding to v2.0 feedback, including the Detective rework). The version
number is baked into the place title as a recency signal.

**Their weak points** (partly inference — attribute carefully):
- **The perk layer is permanent balance debt.** Information perks that reveal the kill are structurally at
  war with a stealth night hunt, and every nerf devalues something a player bought with earned currency.
  Adapted Eyesight and Reverberate have both been nerfed. (unconfirmed as player sentiment; the nerfs
  themselves are confirmed.)
- **Civilian has no ability.**
- **The night collapses to ~15s the moment the Mafia connects**, so the Detective's scans and the
  Doctor's search only get the full 90s if the Mafia stalls — and stalling is punished.
- **Ties kill nobody and skip is legal until 5 players remain.**
- **Documentation is a mess**: a volunteer wiki that contradicts itself, patch notes only in Discord, no
  changelog page, no group shout, zero badges.

**(unconfirmed — do not build against)**: a third "Veil" faction in v2.2 with roles Harbinger, Mirage,
Poisoner and Saboteur. Two research passes found it on the wiki, one could not retrieve it, and the
community source is a single social post. **Earlier drafts of this brief stated four factions as fact.
That was wrong — MAFIA currently ships three (Town, Mafia, Neutral).**

**Playtest observation (NOT citable — attribute in-text as observed play, no footnote):** player names
render above heads, which makes the shooter obvious.

### Citable sources — use ONLY these

- **[S1]** `https://wiki.toplinestudios.gg/wiki/Day_Phase` — "Day Phase". Roblox MAFIA Wiki. Retrieved August 2026.
- **[S2]** `https://wiki.toplinestudios.gg/wiki/Night_Phase` — "Night Phase". Roblox MAFIA Wiki. Retrieved August 2026.
- **[S3]** `https://wiki.toplinestudios.gg/wiki/Mechanics` — "Mechanics". Roblox MAFIA Wiki. Retrieved August 2026.
- **[S4]** `https://www.roblox.com/games/113232329524315/MAFIA` — "MAFIA". Roblox. TOPLINE STUDIOS INC. Retrieved August 2026.
- **[S5]** `https://wiki.toplinestudios.gg/wiki/Roles` — "Roles". Roblox MAFIA Wiki. Retrieved August 2026.
- **[S6]** `https://wiki.toplinestudios.gg/wiki/Perks` — "Perks". Roblox MAFIA Wiki. Retrieved August 2026.
- **[S7]** `https://wiki.toplinestudios.gg/wiki/Maps` — "Maps". Roblox MAFIA Wiki. Retrieved August 2026.
- **[S8]** `https://wiki.toplinestudios.gg/wiki/Gamepasses` — "Gamepasses". Roblox MAFIA Wiki. Retrieved August 2026.

Individual role pages under `https://wiki.toplinestudios.gg/wiki/<RoleName>` (Mafia, Detective, Doctor,
Witch, Jester, Saboteur, Bodyguard, Vigilante, Suppressor, Detainer, Judge, Janitor, Civilian) are also
citable, formatted the same way.

Do not cite any other URL. Do not invent sources. Original Outage design needs no citation.
