# Behavior record schema (extraction stage)

This directory holds the wiki-derived behavior facts for every catalog mobile
(`Mob`) and petal (`Petal`). Records are keyed by the catalog `sid` from
`data/catalog/catalog.json`; they are not wire ids and never replace catalog
numbers.

Rules:

- Read the **whole** English wiki page first (`reference/wiki/en`). Use the
  Chinese page (`reference/wiki/zh`) only to resolve something the English page
  leaves unclear, and say so in `evidence`.
- Never invent a number. If the wiki does not state a value, write `null` and
  list the gap in `unknowns`.
- Numeric stats (Health/Damage/Armor/XP) already live in the frozen catalog.
  Only record numbers here when they *define a mechanic* (interval, duration,
  bounces, radius, slow factor, debuff amount, gate rarity).
- Every record cites at least one wiki path as `reference/wiki/en/<category>/<File>.md`
  (optional `#Section` anchor).
- `notes` is one to four plain sentences describing the mechanism; no strategy
  advice, no gallery/trivia.

## Common fields

| Field | Type | Meaning |
| --- | --- | --- |
| `sid` | string | catalog id (`snake_case`) |
| `page` | string | wiki page path relative to `reference/wiki/en` |
| `status` | string | wiki Status box verbatim, or empty |
| `move` | string | wiki Move box verbatim, or empty |
| `attack` | string | wiki Attack box verbatim, or empty |
| `summary` | string | one-sentence mechanism summary |
| `notes` | string | 1–4 sentences of mechanics |
| `rarityGates` | array | `{"minRarity": "<rarity>", "effect": "<text>"}` |
| `unknowns` | array[string] | facts the wiki does not give |
| `evidence` | array[string] | wiki paths |

Rarity names: `common`, `unusual`, `rare`, `epic`, `legendary`, `mythic`,
`ultra`, `super`, `eternal`, `unique`.

## Mob records (extra fields)

| Field | Type | Allowed values |
| --- | --- | --- |
| `aggro` | string | `passive`, `neutral`, `aggressive`, `ally`, `npc`, `object` |
| `aggroMinRarity` | rarity or null | rarity gate for `neutral`/`aggressive` |
| `idle` | string | `stationary`, `wander`, `curve_wander`, `drift` |
| `pursuit` | string | `none`, `direct`, `sine`, `strafe`, `strafe_dash`, `dash`, `burrow`, `attach`, `segment`, `phase`, `teleport`, `flee`, `speed_from_health` |
| `speedClass` | string or null | `very_slow`, `slow`, `moderate`, `moderately_fast`, `fast`, `very_fast`, `extreme` |
| `attackKinds` | array[string] | `contact`, `missile`, `curved_missile`, `homing_missile`, `shotgun_missile`, `poison_missile`, `pea`, `pollen`, `pearl`, `dandelion_missile`, `lightning_chain`, `lightning_contact`, `laser`, `poison_contact`, `poison_aura`, `radiation_aura`, `web_trail`, `electric_web_trail`, `lifesteal`, `swallow`, `psionic`, `summon`, `undead_revive`, `explode_on_death`, `dash` |
| `defenseKinds` | array[string] | `evasion`, `damage_mitigation`, `regen`, `immune_web`, `immune_poison`, `immune_lightning`, `invisible`, `phase_through`, `high_armor`, `speed_from_health`, `pickup_garbage`, `flee_low_health`, `shield` |
| `spawns` | array | `{"mob": "<sid>", "count": n|null, "trigger": "on_damage|on_death|periodic|player_nearby|on_surface", "intervalSeconds": n|null}` |
| `mechanics` | object | mechanic-defining numbers, e.g. `{"dashSpeedClass": "very_fast", "webMinRarity": "legendary", "swallowMinRarity": "super", "reviveSeconds": null}` |
| `segments` | object or null | `{"bodySid": "<sid>", "count": n|null}` for multi-segment mobs |
| `family` | string | short grouping hint, e.g. `ant`, `centipede`, `beetle`, `wasp` |

For body segments (`*_body`, `worm_guts`) fill `aggro`/`pursuit` from the
parent behavior and set `segments` to the parent relationship.

## Petal records (extra fields)

| Field | Type | Allowed values |
| --- | --- | --- |
| `ability` | string | `contact`, `heal_burst`, `heal_aura`, `projectile`, `multi_projectile`, `bouncing_projectile`, `explode_on_break`, `web`, `lightning`, `poison`, `radiation`, `armor`, `absorb`, `reflect`, `knockback`, `summon`, `teleport`, `revive`, `undead`, `mana`, `buff`, `transform`, `passive`, `debuff_aura`, `block` |
| `activation` | string | `passive`, `attack`, `defend`, `attack_or_defend`, `always`, `on_hit`, `on_break`, `on_death` |
| `params` | object | mechanic numbers, e.g. `{"bounces": 4, "slowFactor": 0.7, "durationSeconds": 10, "radius": 60, "count": 4, "spreadDegrees": 90, "healPercent": null}` |
| `buff` | object or null | `{"speedMultiplier": 1.1, "sizeDelta": 8, "visionDelta": 0, "pickupMultiplier": 1, "luck": 0, "healMultiplier": 1, "aggroMultiplier": 1, "bodyDamage": 0, "damageMultiplier": 1, "reloadMultiplier": 1, "armor": 0, "shieldConversion": 0, "mana": 0}` |
| `stackable` | bool or null | wiki Stackability |
| `firstRarity` | rarity or null | wiki First Rarity |
| `reloadSeconds` | number or null | A in "A + B seconds" |
| `activationSeconds` | number or null | B in "A + B seconds" |

## Output

One JSON array per group file, sorted by catalog id:

```json
[
  {"sid": "...", "page": "...", "...": "..."}
]
```

Only entries asked for in the group list. Do not add entries for wiki pages that
do not map to a catalog `sid`.
