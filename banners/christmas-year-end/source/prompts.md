# kie.ai prompts (gpt-image-2-image-to-image, 2K)

## Plates (input: ref-christmas-banner.jpg; 9:16 and 1:1)
Use this image only as a style reference and create a NEW empty background photo plate in the same mood: a magical
snowy Christmas night. Deep navy-blue night sky at the top with soft falling snowflakes, blurred snow-covered pine trees
and warm golden bokeh lights in the background, a few faint golden New Year firework bursts and sparkles far away in the
sky. In the lower part, a soft clean bed of fresh white snow forming a wide flat ground in the middle where products will
later be placed. Red gift boxes with white satin ribbons and red ornaments sit in the snow only at the far left and far
right edges, partly cut off by the frame. The center and the upper 45 percent of the image stay calm and uncluttered for
headline text. NO drinks, NO glasses, NO gingerbread, NO people, NO text, NO logo. Photorealistic, cinematic.

## Drink step 1 (input: ../1212-mega-sale/source/v3-drink-ai-edit.jpg, 2:3) -> drink-ai-first-glass.jpg
Keep the layered iced matcha ube latte, remove scoop, whisk and yam slices, add a tall swirl of vanilla soft-serve ice
cream dusted with matcha powder, purple ube sauce drizzle and one scoop of purple ube ice cream; plain lavender backdrop.

## Drink step 2 (inputs: drink step 1 + ref-christmas-banner.jpg, 2:3) -> drink-ai.jpg
Same drink, served in EXACTLY the same glass as the tall green matcha drink in the reference: a tall, clear, thin-walled
tumbler, narrower at the bottom and gently flaring toward the rim, thick clear base, soft-serve overflowing the rim.

## Cut-out
recraft/remove-background on drink-ai.jpg -> drink-cutout.png (the lavender left in the glass foot is neutralised in code).

## Drink step 3, v2 (inputs: drink step 2 + ref-christmas-banner.jpg, 1:1) -> drink-ai.jpg (current)
Realistic cafe proportions: clear ~350 ml tumbler, height about 1.3x the rim width, gently flaring toward the rim,
thick clear base; same layered matcha ube latte; a modest rounded soft-serve swirl only about one third of the glass
height above the rim, matcha dusting, thin ube drips, one small ube ice-cream scoop. (v1 tall glass kept as
drink-ai-v1-tall-glass.jpg.)
