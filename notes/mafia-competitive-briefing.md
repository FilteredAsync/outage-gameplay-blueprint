<!-- Compiled by a 13-agent research workflow, August 2026.
     84 claims survived adversarial verification; 15 were rejected as unsupported or contradicted.
     Claims marked (unconfirmed) did not reach CONFIRMED status - do not build against them. -->

# MAFIA [v2.1] — TOPLINE STUDIOS INC — competitive briefing

Place `113232329524315`, universe `7497471789`. 62,322,786 visits, 96.8% approval (105,361 up / 3,443 down), 6,097–6,202 CCU at time of research, all-time peak CCU 7,894 set within the last month. 205,637 favourites. Created 2025-04-06, last republished 2026-08-06. Group TOPLINE STUDIOS INC (5670504), 126,260 members. Genre listed as Survival; the lead dev calls it a "1920s asymmetrical noir murder mystery."

The single most important context number: the legacy version of this game (universe 4204044059 / place 11880948667) sat at **64.1% approval, 18.5M visits, peak CCU 3,187**. The v2 remake took it to 96.8%, 62.3M visits, peak CCU 7,894. Same genre, same team, same audience — the execution difference is worth ~33 rating points and 2.5x concurrency. Whatever you conclude below, the delta is the evidence that this genre works on Roblox *only if the moment-to-moment is right*.

---

## 1. The round loop, start to finish

**Place topology (teleport-based, not monolithic).** The universe contains 9 places. Entry place `113232329524315` "🔪 MAFIA [v2.1]" (cap 49) → "Main Game" `83705601973004` (cap 50) or "Pro Lobby" `115196957164468` (cap 50). Also Tutorial `78424251347077`, plus test/effects/April Fool's places. There are at minimum **two distinct lobby destinations** (standard and Pro). Pro Lobby was created ~May 2026, i.e. it postdates the game by a year and arrived around the v2.0 relaunch.

**Pre-round (lobby):**
1. Players pick a **disguise** — a cosmetic character model bought with the soft currency Credits. You play as the disguise, not your Roblox avatar. v2.1 changed the first-person viewmodel to render your chosen disguise.
2. **Map vote.** Confirmed indirectly but firmly: Tokens (soft currency) are spent on "role boosting and map vote boosting", and the Admin Panel gamepass sells a "Force map" command.
3. **Role roll**, weighted. Players spend Tokens to boost odds on specific roles. The "Raise the Cap" gamepass unlocks all roles for boosting and doubles boost effectiveness.

**In round:**

4. **First Day Phase — 15 seconds.** Not a discussion; it is a setup window (nobody has died yet). Perk selection happens here. Mafia use it to coordinate perk loadouts with their team.
5. **Night Phase — up to 90 seconds.** Everyone free-roams a dark map. Nobody is frozen or blacked out. Every player carries a flashlight. Chat is restricted for everyone **except the Mafia faction**, who have a private text channel.
   - Mafia attacks by aiming and firing in the world: **gun (any range) = T on PC / Y on console; knife (close only) = R on PC / B on console.** Only **one Mafia kill can land per night** — two simultaneous attempts, one fails, "and likely gives themselves away."
   - The attack **downs** the victim rather than killing them. **10-second bleedout** (20s with the Hardened Vitality perk).
   - **The moment the Mafia attacks, the night clock is cut to 15 seconds** (25s if the victim has Hardened Vitality, 12s with Survivor's Surge). So the night's real length is "however long it takes the Mafia to connect, plus ~15s."
   - Doctor saves by physically reaching the downed body and pressing **T** on it — the same key the Mafia shoots with. Wounded players are highlighted when the Doctor is in range.
   - Detective gets night vision plus **up to 3 forensic scans per night** (reset each night, short cooldown between uses). A scan on a footprint reveals whose it is **and draws an arrow to that player's current position**. Footprints are classed recent vs old. Handprints readable on doors, lockers, closets.
   - Mafia can fire the **EMP Device** perk: disables every flashlight on the entire map, 5-second reactivation cooldown, **twice per night max**.
6. **Night→Day transition window.** Explicitly a window, not a cut: the SOS perk's marker lets allies "investigate the surrounding area during the transition between night and discussion phases." Bodies persist on the map with a floor death animation at the kill site.
7. **Discussion — 60 seconds.** One global text channel ("Main Chat"). Everyone alive is in it *except* three parties: a player silenced by the Witch the previous night, the Detainer, and the Detainer's detainee. Day-phase actions fire here: Vigilante shoots, Suppressor suppresses, Detainer picks their jail target, corpses get reported.
8. **Voting — 30 seconds.** Flat vote on a target with an explicit **Skip** option. No nomination, no seconding, no trial step. If enough players choose skip the vote ends early. **Skip is disabled once 5 or fewer players are alive.** Tie with no Judge alive = nobody dies. Tie with a Judge = the Judge casts the deciding verdict (eliminate one of the tied, or skip).
9. **Grace — 10 seconds**, then back to Night.

So one full cycle is **~100s of day + a variable night that usually collapses to ~15–25s once the kill lands** (90s only if the Mafia never connects). Average *session* length is 12.21 minutes — that is session, not round; round length was not obtainable.

10. **Win conditions.** Town wins by eliminating all Evil. Mafia wins on **numerical parity** with remaining citizens, not by killing everyone. Jester wins by being voted out or shot by the Vigilante. Saboteur wins by simply surviving to the end regardless of who else wins. Bodyguard's outcome is bound to a randomly assigned protectee.

**Anti-stall rule, and it matters:** if the Mafia faction fails to kill for **two consecutive nights**, the Mafia member with the fewest kills is **automatically eliminated during the day**. This exists *because* the night is a real-time hunt — a Mafia player can just fail to connect, and the design punishes passivity rather than tolerating it. Note the interaction: if a Mafia is detained by the Detainer, the 2-night counter does not increment (unconfirmed).

---

## 2. What they actually invented vs stock Mafia / Town of Salem

This is the section that matters. Almost every classic role has been rebuilt as a **physical action in 3D space** rather than a night-resolution submission.

- **The night kill is a first-person hunt, not a target picker.** Two weapons with different reach, bound to keys, resolved live on the server with a race condition when two Mafia swing at once. This is the entire pitch and it's in the store copy: "when night strikes, the kills happen in first person."
- **Nobody sleeps.** All players are live, mobile, and spatially relevant at night. Confirmed by mechanics that only work that way: Strange Encounters highlights players you *see* within 75 studs and "accounts for line of sight"; All Seeing Eye reveals players within 200 studs to the whole Mafia team once per night; lockers are hiding spots that do not make you immune ("revealed players can be shot inside lockers"); the wiki advises Town to "stay in big groups… if you are alone, RUN," and advises Mafia to "avoid attacking in highly lit locations, as silhouettes and movement may still be visible."
- **The Doctor is a 10-second revive race, not a pre-declared shield.** No "protect target X, resolve at end of night." The Doctor hears/sees the attack, runs there, and presses a key on the body. Counterplay: the Bloodlust perk and the Jester haunt both **skip the wounded phase entirely** — instant, unsaveable.
- **The Detective does forensics, not alignment checks.** Footprints and handprints as world objects, scanned for identity + a live position arrow. The June/July 2026 "Detective Rework" added the *scan-to-identify* step because previously the Detective could only see that footprints existed, which was judged too weak.
- **Death is an object in the world, not a bulletin.** Corpses persist, are identifiable on sight, and are **reportable** — proven negatively by the "Without a Trace" perk, which turns corpses "pitch black, unrecognisable and impossible to report" and also erases footprints/handprints.
- **Roles are not fixed-power. A perk layer sits on top.** (unconfirmed on prices/tiers; the perk mechanics themselves are confirmed.) Perks are bought with Credits from a lobby shop that rotates daily at 00:00 UTC, in three tiers (Basic / Enhanced / Elite), and are **swapped before night begins** — Mafia, Witch and Mafia-side Bodyguard swap together. Named perks that change role math: Bloodlust (instant kills, blocks all Doctor saves; for the Witch, doubles silences to two targets), Hardened Vitality (bleedout 10s→20s), Survivor's Surge, Adapted Eyesight (see 2.5s into darkness, synergises hard with Doctor during EMP), Face Value, All Seeing Eye, EMP Device, SOS, Silencer, Strange Encounters, Without a Trace, Reverberate.
- **Two roles attack the day phase itself.** Suppressor deletes a player's vote (can't vote, can't skip). Detainer removes two people from Main Chat (itself and its detainee).
- **The Vigilante is a day-phase killer**, publicly, once per discussion round, and dies alongside the target if the target was anything other than Mafia or Witch — including Neutrals. Shooting the Jester kills both *and* triggers the Jester's win.
- **The Jester gets a post-win revenge kill on any later night**, instant and Doctor-proof, and can walk through Saboteur-locked doors. It is announced when voted out precisely so the town knows the haunt is coming.
- **Communication is text only, no voice** — and the design leans into that. The Witch's Silencer is a **shadow-mute**: the target can still type, other players just never see the messages. Jester strategy on the wiki is to "suddenly pause walking for a few seconds to make it appear as if they are typing in the Mafia chat." Player-invented signalling has filled the gap: shake your head violently if silenced; flash your flashlight on and off violently over a body to cue the Doctor.

### The blackout angle, specifically

This is where your project overlaps most directly and where you should study them hardest.

Darkness is **not** ambience here — it is the resource the whole night economy trades in. Every player holds a flashlight. The Mafia's most powerful perk (the wiki's own words: the most important perk in the game for the Mafia) is the **EMP Device**, which kills every flashlight on the map at once, twice per night, with a 5s reactivation cooldown. Town's counter is a *different perk* (Adapted Eyesight, 2.5s of vision in the dark) that must be bought and equipped in advance. Mafia and Witch see natively during an EMP and have baseline night vision. Strange Encounters' highlights *disable* during EMP. The gun's visual tell is a **muzzle flash — a positional, occludable world light at the shooter's position**, not a screen-space effect broadcast to everyone; the Silencer perk removes that flash and caps gunshot audio range at 80 studs.

So: lights-out is a purchasable, timed, contested tactical state with an explicit counter-perk economy built around it, and the light/dark state directly gates the information roles. If "Outage" makes the blackout a *set piece* rather than a *resource*, this game is already ahead of you on that axis. The design lesson is that they made darkness something both teams spend money and loadout slots fighting over.

---

## 3. Roles (13, confirmed against the store's own "13 roles")

**Town (8)**
| Role | Ability |
|---|---|
| Civilian | Nothing. Pure filler. Its role is *not* revealed if shot during discussion, making it the safe fake-claim and, per the wiki, an effective scapegoat. |
| Detective | Night forensics: night vision, 3 scans/night, footprints (recent vs old) identify the owner and arrow to their live position; handprints on doors/lockers/closets. 1 in every game size from 3 players up. |
| Doctor | Revives downed players inside the 10s bleedout by interacting with the body (T). Hard-countered by Bloodlust and Jester haunt. |
| Detainer | Picks a jail target during Discussion; jails them for the following night; can interrogate them privately while remaining anonymous. Jailed player cannot be killed that night (unconfirmed). Both Detainer and detainee are locked out of Main Chat during the day. |
| Janitor | **Not the genre Janitor.** Town utility that cleans up the Saboteur's bananas and unlocks its locked doors/lockers/closets. Role hidden on death. |
| Judge | Tie-breaker only. 1 per game, enters at 8 players. Can announce the verdict before casting, which self-clears. |
| Suppressor | Removes one player's vote for the next voting round — they can neither vote nor skip. Target is notified by chat message. Enters at 11 players (so it can be safely fake-claimed at exactly 10). Role hidden on death. |
| Vigilante | Day-phase shot, once per discussion round, publicly announced in chat. Kills only the target if it's Mafia or Witch; kills the Vigilante too if the target is anyone else (Town *or* Neutral). Enters at 10 players. |

**Evil (2)**
| Role | Ability |
|---|---|
| Mafia | Gun (any range, T/Y) or knife (close, R/B). One kill lands per night. Sees teammates highlighted red, Witch cyan, evil-aligned Bodyguard blue (a deliberate confusion trap the wiki warns about). Native night vision, sees during EMP. Punished for two killless nights. |
| Witch | Not a killer. Silences one player across discussion and the following night — including its own teammates. **Cannot be killed by the Mafia.** Its role *is* stated if shot during discussion. Sees Mafia red, appears cyan to them, night vision, sees during EMP. Wins with Evil at parity. |

**Neutral (3)**
| Role | Ability |
|---|---|
| Bodyguard | Assigned a random protectee at game start, highlighted light blue; protectee may be Town, Neutral or Mafia. If the protectee is Evil, the Bodyguard gains Mafia chat, the red/cyan highlights, and Mafia perks. Enters at 13 players. |
| Jester | Wants to be voted out (or shot by the Vigilante). On winning, roams the following nights and kills one player at a time of its choosing — "can be done nights later." Instant, Doctor-proof. Walks through Saboteur locks. Role revealed on vote-out, hidden if killed by Mafia. |
| Saboteur | Chaos/survivor. Drops slowing bananas on a ~10s cooldown; locks doors, cabinets and lockers so nobody can interact (can trap players inside lockers, can wall off map sections). Wins by surviving to the end regardless of who wins. **1 in every game size.** Recommended play is to announce immediately and mutually clear with the Janitor. |

**Bodyguard mechanic is genuinely disputed between two sources.** Version A (official wiki, current): the Bodyguard **takes the fall** — attacked at night in the protectee's place, and eliminated in their place if the protectee is voted out; wins if both survive; can also body-block physically during the night. Version B (Fandom, likely older): the Bodyguard **dies alongside** the protectee, and simply inherits the protectee's alignment. Do not build against either without checking.

**Not in the 13:** Phantom (Halloween event role — "can see downed players and can either fully kill or save them," explicitly not currently in the game) and Snow Spirit (winter event role, no detail retrieved).

**Role reveal on death is role-specific, not global.** Default is concealment: Civilian, Janitor, Suppressor and Jester-killed-by-Mafia all hide their role. Witch (shot during discussion) and Jester (voted out) do reveal. The Face Value perk exists solely to force a corpse to reveal username + role via a blue flame particle — which is the cleanest proof that concealment is the default.

**Roster scaling.** Roles are gated by lobby size, so most of the 13 do not appear in a small round. Confirmed entry thresholds: Detective 3, Judge 8, Vigilante 10, Suppressor 11, Bodyguard 13, Saboteur always present. **Contested:** Detainer (one pass says 9, verification says 10) and Doctor (one pass says 2 Doctors at 19–20, another says 2 Doctors from 16 up). The Mafia count curve — the most design-load-bearing number for you — did not survive verification cleanly; treat it as unknown and check it yourself in-game. The wiki's own distribution chart carries a disclaimer that data below 10 players may be wrong.

---

## 4. Modes, maps, session shape

- The store says exactly **"13 roles. Multiple maps. Two game modes."** and **never names the two modes.** This is a real hole, not laziness — I could not close it.
- The leading candidate for the split is **standard vs Pro servers**: there is a literal "Pro Lobby" place, the Version History logs "Pro Servers added for the more competitive players" with its own V2.1.4 hotfix section (2026-07-26), and there's substantial community content about getting into Pro servers (YouTube "ROBLOX MAFIA: PRO Mode", March 2026; "I FINALLY PLAYED ON A ROBLOX MAFIA PRO SERVER"; multiple TikTok how-to-join topics). But whether Pro is *one of the two advertised modes* or an orthogonal server tier layered on top of both is unresolved.
- **Do not design against a "Classic / Undisguised" mode.** That was the *legacy* game's round pair, and V2.0 (2026-06-06) explicitly logged "Undisguised Rounds removed."
- **Maps.** 19 listed on the official wiki, of which 14 are playable and 5 are vaulted (Casino, Library (Old), Subway, Theatre, Town). Full list: Casino, Club, Hospital, Leisure Centre, Library, Library (Old), Manor, Motel, Mountains, Office, Outpost 3, Rave, Station, Sorority, Subway, Theatre, Town, Town: Brenton, Underground. Note this count is itself disputed between sources — treat 19/14-playable as directional.
- Maps are built with a **central voting area** — the Sorority map is described as "a large sorority house with multiple floors, basements, hallways, and a central voting area," and the wiki hosts a render literally filed as "voting table library." Players have "Sitting Idle" animations for sitting at the voting table. The store copy: "Sit at the table. Read the room. Cast your vote."
- **Hospital** (v2.1's headline map) is set in and around "Ashbourne City Hospital" — the game's established setting — with long hallways, reception areas, patient rooms, storage, waiting areas and multiple rooftop locations. It is a **re-release**, not a debut: community posts show "The Hospital before it was removed" and the official account teased "The Hospital Map (2.0) Coming Mid-May!"
- **Session shape.** Root place capped at 49, Main Game and Pro Lobby at 50. Average playtime 12.21 min per session. Average server performance 56.47 FPS / 115.08 ms ping. Some newer modes require 8+ players. The legacy product's "ORIGINAL MAFIA GAMEMODE" place was capped at 20 — so the round-size ambition roughly doubled with v2.
- **v2.2 (in development) reportedly adds a third faction, "The Veil"** — roles Harbinger, Mirage, Poisoner and Saboteur, with a win condition of "Veil wins if the Mafia faction is eliminated and the Town is down to equal numbers of the Veil team" — plus disguise trading and serial-number rarities. Two research passes found this on the official wiki's Roles/Upcoming Features pages and a third could not retrieve any of it, and the primary community source is a TikTok sneak-peek caption. **Treat as directional, unconfirmed.** If true it moves the game from a two-faction parity model to a three-faction one, and pulls the currently-neutral Saboteur into a faction.

---

## 5. Monetisation and progression

The Robux store is deliberately small: **three on-sale passes totalling 1,717 R$**, plus two offsale.

| Pass | Price | What it does |
|---|---|---|
| Inner Circle [Lifetime] | 979 R$ | +25% XP and Credits, 31 (or 32 — the listings disagree) Inner Circle disguises, daily rewards, coloured lobby name + badge, **1 free daily Token**, Discord perks. |
| Raise the Cap | 539 R$ | "Gain access to all roles and upgrade your role boost potential… Increase your boost effectiveness up to 2x." Added ~June 2026. |
| Admin Panel | 199 R$ | Private-server-only commands: change server size to 50, force role, force map, revive, smite, skip day/night, force perk, jumpscare, noclip, railgun, reveal. |
| Disguise Vault | offsale | Permanent access to vaulted disguises you already own. |

**Two-currency soft economy.** Credits buy **Disguises and Perks** (i.e. Credits buy gameplay power). Tokens buy **role boosts and map-vote boosts**. Both are earned from play, daily login streaks, daily challenges, milestones, crates and promo codes. Disguise prices by rarity (unconfirmed): Common 125, Uncommon 250, Rare 450, Epic 750, Legendary 950; seasonal ~750; the shop stocks 10 random disguises per day with 4 guaranteed seasonal slots during events; vault/unvault cycles roughly every 2–3 weeks. 20 default disguises are free on joining.

**Net pay-to-win read:** mostly cosmetic and convenience, with **one genuine competitive SKU** (Raise the Cap, which is direct pay-for-better-role-odds) and **one indirect accelerator** (Inner Circle's +25% Credits and free daily Token, because Credits buy gameplay perks and Tokens buy role boosts). No paid extra lives, no paid vote weight, no paid direct role selection in public servers.

**The most interesting monetisation move is a de-escalation.** The legacy place sold **per-role odds as individual gamepasses** — 2X MAFIA CHANCE, 2X DETECTIVE CHANCE, 2X DOCTOR CHANCE, 2X VIGILANTE CHANCE, 2X JESTER CHANCE, 2X DETAINER CHANCE, 2X WITCH CHANCE, 2X MUTILATOR CHANCE, 2X JUDGE CHANCE, 2X COINER CHANCE — plus 2X MAP VOTE, 2X CREDITS, 2X EXPERIENCE, CHARACTER SELECTOR, DELUXE, DONATION. Seventeen passes. v2 collapsed all of that into one boost-multiplier pass plus a token drip. The 64% → 96.8% rating swing coincides with that consolidation. That is a strong, cheap lesson to copy: the advantage is still sold, it's just no longer *visible as a wall of pay-to-win SKUs on the store page*.

**Free faucet drives retention.** Promo codes (Menu → Settings → Promo Codes) are pushed through the Discord during every update: TWOPOINTZERO / 6TWOPOINTZERO (200 Credits + 40 Tokens + 1 Disguise Voucher), 100KMEMBERS (500 Credits), MONEYFACE (200), HEXED, morte/eclipses/schnabel/raven (Credits + Tokens + XP); expired HOSPITAL, USA2026, ELEMENTARY. Daily login track hands out an Uncommon disguise at Day 2 and the **SOS perk at Day 7** — i.e. free players are handed a gameplay perk on a login streak.

**XP exists and Inner Circle boosts it 25%, but I found no battle pass, season pass, or level-gated reward ladder** despite targeted searching (unconfirmed absence). Seasonal content is limited-time disguises in the normal Credit shop rotation, not a purchasable track. If that holds, it is a live gap in their monetisation you could take.

**Update cadence** (from the co-owner's own dated portfolio at octanebula.dev and the code timeline): v2.0 2026-06-06 ("probably the largest update by volume ever shipped to prod", UI rebuilt in Roact), v2.1 2026-06-29 (QoL update responding to v2.0 feedback; Detective rework + Baker Street characters), Hospital hotfix, July 4 event, 100K members July 21, an August drop. **Roughly one player-visible drop every 2–4 weeks**, and the version number is baked into the place title ("🔪 MAFIA [v2.1]") as a recency signal on the Roblox charts.

---

## 6. What players complain about

**Be sceptical of this whole section — it is the weakest part of the research.** At 96.8% approval with a recent all-time CCU peak, there is no large public complaint corpus. Most of the sentiment research failed adversarial verification: claims about role-level tier lists (Detainer most hated, Witch community favourite), toxicity themes, and "good team can't win" all rested on TikTok auto-generated topic pages that return no content and quotes with no locatable origin. I am not passing those on. **There is no evidence either way on faction balance sentiment.**

What survives:

- **Perks, not roles, are the balance flashpoint** (unconfirmed). The named complaints are both about **info perks that let Town hear or see the kill**: Adapted Eyesight ("it literally becomes impossible to be mafia when the entire server has adapted eyesight") — subsequently nerfed so stab sounds are no longer audible while gunshots remain audible; and Reverberate ("super annoying as mafia") — nerfed to show only basic silhouettes ahead of v2.2. Creator reaction to the nerfs was mixed ("I'm so mad it's getting nerfed").
- **Client performance on low-spec machines** (unconfirmed) — the main non-balance gripe on the v2.1 update, alongside general "new perks are overpowered" comments.
- **The Detective was too weak before the rework** — this is a *confirmed structural* complaint, since the fix shipped: pre-rework the Detective could only see *that* footprints existed, not whose. They added scan-to-identify because the role wasn't pulling its weight.
- **v2.1 was explicitly a QoL update responding to v2.0 feedback**, per the co-owner. So v2.0 shipped with rough edges big enough to need a follow-up three weeks later.

**Where the competitive opening actually is** (my inference from confirmed mechanics, not from player complaints — labelled as such):

1. **The perk layer is their permanent balance debt.** Info-perks that reveal the kill are structurally at war with a stealth-based night hunt, and every nerf makes the perk the player *bought with earned currency* worse. They will keep having this fight. A design that keeps information asymmetry inside roles rather than inside a purchasable, stacking, daily-rotating shop avoids the whole class of problem.
2. **Civilian has literally no ability.** In a 20-player round with a role table that gates most specials behind 10–13 players, a large fraction of players get a role with nothing to do at night except walk around holding a flashlight. That is your clearest content gap — 14 roles with actual verbs beats 13 where one is filler.
3. **The night collapses to ~15 seconds the instant the Mafia connects.** Elegant pacing, but it also means the Detective's 3 scans, the Doctor's search, and everyone else's positioning play only get 90 seconds *if the Mafia stalls* — and stalling is punished. There's a real tension there between "night is a rich exploration phase" and "night ends the moment anything happens."
4. **Ties kill nobody and skip is legal until 5 players remain.** Combined with a 30s vote, endgames can drift.
5. **Documentation is a mess and it's costing them.** The "official" wiki is a Miraheze community wiki (wikiid `mafiarobloxwiki`) reached via a custom domain, written by volunteers, contradicting itself in places, with WIP tags on both phase pages and pages being deleted out from under cited claims. The replacement MkDocs wiki (github.com/OctaNebula/mafia-wiki, 235 commits) has empty category stubs and isn't deployed. Patch notes live only in Discord. There is **no group shout, no changelog page, and zero badges** on the universe. For a 62M-visit game with 126K group members that is a discoverability and onboarding weakness you can beat cheaply.
6. **One thing worth copying outright:** their wiki homepage pays contributors in **in-game Credits, a Discord role, and an in-game chat tag**. A cosmetics-funded community documentation program costs nothing and is exactly the kind of thing a 14-role game needs.

---

## 7. Honest gaps

- **The names of the two game modes.** The store advertises "Two game modes" and never names them. Pro vs standard is the best hypothesis (backed by a dedicated Pro Lobby place, a Version History entry, and community content), but I could not establish whether Pro is one of the two modes or a separate server tier on top of both. This is the single biggest unresolved question.
- **The full role-distribution table.** Roles are gated by player count, but the exact table did not survive verification. Detainer's threshold (9 vs 10) and Doctor's second-instance threshold (16 vs 19) are contested between sources. **The Mafia count curve is unknown** — one pass reported 1 at 3–10 / 2 at 11–13 / 3 at 14–20, verification said 1 at 3–9 / 2 at 10–13 / 3 at 14+. Do not benchmark your evil-count ramp against either.
- **The voting UI.** Whether you click a player in the world or pick from a list is documented nowhere.
- **Perk prices and the full perk list.** Tiers (Basic/Enhanced/Elite) and the daily 00:00 UTC rotation are unconfirmed; per-tier Credit costs were unobtainable. The official wiki's Perks page 403s on every route.
- **Round length.** Only session length (12.21 min) is available. No source gives a typical rounds-per-session or minutes-per-round figure.
- **Whether a defense / trial / last-words step exists.** Strong absence of evidence — the Day Phase page describes discussion → vote with nothing in between, and no role page references one — but that's absence, not proof. (unconfirmed)
- **Whether the Detainer's jail confers kill immunity.** Stated on one source, absent from the other. (unconfirmed)
- **Which Bodyguard version is live** — "takes the fall" or "dies alongside." Genuinely contradictory sources.
- **Map count.** 19 total / 14 playable / 5 vaulted is the best read, but the two wikis give different lists and Hospital is credited to both V2.0 and V2.1 depending on the source.
- **The Veil faction / v2.2.** Reported by two passes off the official wiki and a TikTok caption; a third pass could not retrieve a byte of it. Do not build a competitive response to a three-faction model on this evidence.
- **In-game developer products.** The Roblox developer-products API returned 404, so the timed Inner Circle SKUs (reportedly 149 R$ / 7 days, 250 R$ / 1 month) are unconfirmed even though the gamepass description does say "Membership options available in-game for 7, 30, or 90 days."
- **Player sentiment on faction balance, role tier lists, and toxicity.** No usable evidence. TikTok bodies are unfetchable, every search engine refused automated access, and the surviving material is captions only. Anything you read about "the community thinks X is overpowered" in this game should be treated as unsourced until you sit in their Discord yourself. That is where the patch notes and the arguments actually live — `discord.gg/mafiaroblox`, ~39K members — and it is the highest-value next research step by a wide margin.