// Midnight Pantry Rescue Recipe Cards — entry program.
// Writes the recipe card to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `MIDNIGHT PANTRY RESCUE: CRISPY CHICKPEA & EGG SKILLET (serves 1, 12 minutes)

INGREDIENTS
- 1 can chickpeas (240 g drained), patted dry
- 2 eggs
- 1 tbsp olive oil, 1 tsp smoked paprika, 1/2 tsp cumin, 1/2 tsp salt
- 1 small onion or 2 spring onions, sliced
- 1 tbsp tomato paste (or 2 tbsp ketchup in a true emergency)
- Handful of frozen peas or spinach, if the freezer offers
- Bread or rice to serve, optional

METHOD
1. Heat oil in a skillet on medium-high. Chickpeas in, single layer, 4 minutes untouched until crisp underneath.
2. Stir in onion, paprika, cumin, salt; cook 2 minutes. Add tomato paste and peas, splash of water, cook 1 minute until glossy.
3. Make two wells, crack in the eggs, lid on, 3 minutes until whites set and yolks still run.
4. Eat straight from the pan. Hot sauce if you're awake enough to find it.

PRO TIP: Dry chickpeas are the whole game — wet ones steam, dry ones shatter. A squeeze of lemon at the end wakes the whole pan up.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n");
console.log(entry);
