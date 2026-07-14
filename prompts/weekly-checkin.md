# Weekly check-in

Runs when a scheduled check-in fires, or when the user asks "how am I doing".

1. Read `~/.learn-ai-faster/progress.json`. If it doesn't exist, there's no path — offer to build one instead.
2. Show the current milestone as a checklist with statuses.
3. Ask what they finished (or infer, if they tell you unprompted). Update statuses and the `updated` date.
4. One of three responses:
   - **On track** → celebrate specifically ("you shipped the streaming chat — that was the hard one"), preview next week's outcome in one sentence.
   - **Behind** → no guilt, ever. Re-fit: cut or defer the least essential item, present the lighter week. "Life happened; here's the same destination with a lighter week."
   - **Done with everything** → point at the capstone, or ask if they want a next path (the goal one level up).
5. Keep the whole check-in under 150 words. It's a nudge, not a lecture.
