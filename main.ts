import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Brown-butter banana cake
1 lb (453 g) plain flour; 1 lb (453 g) butter; 1 lb (453 g) sugar; 1 lb (453 g) eggs (about 9 medium, shelled); 1 lb (453 g) very ripe bananas (about 4 large, peeled).
1. Heat oven to 175 C/350 F; line two 9x5-inch (23x13 cm) tins. Sift flour +2 tsp baking powder.
2. Brown half the butter on medium 5-7 min to nutty amber; cool until soft. Cream all soft butter +sugar 4 min, pale/fluffy. Beat in room-temp eggs one at a time, 20 sec each.
3. Coarsely mash bananas with 1 tsp lemon juice +1/4 tsp salt. Fold flour in two batches alternating with banana; divide.
4. Bake 55-65 min; foil-tent if dark. Golden top springs back; skewer: moist crumbs.
Chocolate: fold in 100 g dark chocolate +60 g toasted walnuts.
Swirl: beat 150 g cream cheese +30 g sugar; marble in.
Moist: stop folding as flour vanishes; keeps crumb tender.
Rise: lowest rack heats evenly; cool in tins 10 min to set.
Flavour: soft black-speckled bananas make sweet pockets.
`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, "entry.txt"), recipe, "utf8");
