# Building and presenting the path

## Selection

1. Load the catalog. Filter by the learner's topics (from the interview) and difficulty ceiling.
2. Check `catalog/paths.json` for a pre-built path matching their goal. If one matches ≥80%, adapt it (swap items for stack fit, trim to time budget) instead of building from scratch.
3. Resolve prerequisites: for every selected item, pull in its `prerequisites` chain unless the learner's level clearly covers it (someone who's called APIs doesn't need the quickstart).
4. Trim. A finished short path beats an abandoned long one. Cut anything that doesn't serve the stated build goal.

## Sequencing

- Topological order by prerequisites, then easiest-first within a tier.
- Group into weekly milestones sized to `hours_per_week × 0.8` (the 20% slack is deliberate).
- Every milestone gets an **outcome sentence**: "By the end of this week you'll have ___" - a build or a capability, never "you'll have watched X".
- The final milestone is always a capstone: they build the thing from their goal, unaided, using what they learned. The capstone is not a catalog item - it's their project.

## Presentation format

```markdown
# Path: [goal restated as a build]

[N] tutorials, about [total] hours. [K] weeks at ~[H] hrs/week.

## Week 1: [theme]

Goal: [outcome sentence].

1. [Title](url) ([Source], [est_hours]h, [difficulty])
   [why line from catalog]
2. ...

## Week 2: [theme]
...

## Capstone

[What they'll build, 2-3 sentences, scoped small.]
```

Write like a person: no emoji, no em dashes, no bold-label bullets, no hype adjectives. Plain sentences, concrete outcomes. Always render titles as markdown links so the learner can click straight into each tutorial.

After the path, one short paragraph: why this sequence (one sentence), and the offer to save + check in weekly.

## Adjusting (returning learners)

- Ahead of schedule → offer to pull the next milestone forward or deepen (add one advanced item).
- Behind → don't guilt. Cut the least essential remaining item and re-fit the schedule. Say what you cut and why it's safe to skip.
- Stuck on an item → suggest the easier alternative from the same topic in the catalog, or break the item into a smaller first step.
- Goal drift ("actually I want agents now") → rebuild, carrying over `done` items and crediting overlapping prerequisites.
