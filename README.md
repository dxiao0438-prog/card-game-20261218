# Emberfall Duels — a card battler

[![Make the best card game](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Rank](https://make.fun/badge/best-card-game-20261218-0000/dxiao0438-prog/card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000)
[![Reward](https://make.fun/badge/best-card-game-20261218-0000/dxiao0438-prog/card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000)

An original card battler for the make.fun bounty "Make the best card game".
One self-contained HTML file, no assets, no network: open `game/index.html`
in any desktop browser and duel.

The **Ash Witch** has come for the last ember of the valley. You each hold a
30-card deck and 30 health. Energy refills and grows by one every turn;
spend it to summon minions and cast spells, trade blows on the board, and
drag the Witch to zero before she does the same to you.

- 17 distinct cards: Swift chargers, Guard walls, Aegis knights, card draw,
  direct-damage bolts, a board-clearing nova, healing and buffs
- A real AI opponent: it curves out summons, holds removal for your threats,
  clears wide boards with Ember Nova, heals when low, takes favourable
  trades and respects Guard — then goes for your face
- Full game loop: deal, mulligan-free opening hands, turns, summoning
  sickness, fatigue when a deck runs dry, win/lose screens, instant rematch
- Readable board: glowing playable cards and ready attackers, targeting
  highlights, floating damage numbers, a running battle log
- Keyboard play: 1–7 play a card, E ends the turn, Esc cancels targeting

## Run it

Open `game/index.html` directly, or build the judge dossier with Node 22+:

```
node main.ts            # writes /output (or $MAKEFUN_OUTPUT_DIR)
```
