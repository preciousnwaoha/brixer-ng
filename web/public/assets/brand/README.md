# The Brand Fixer

The full name is the logo. The fitted d–F connection, heavy lettering, underline and small angular accent form the identity. The F icon is reserved for favicons and compact applications; it is not placed beside the full wordmark.

## Files

- `the-brand-fixer.svg` / `.png`: primary forest-green, warm-brown and cream wordmark.
- `the-brand-fixer-inverse.svg` / `.png`: light wordmark with a sage accent for dark backgrounds.
- `the-brand-fixer-mono.svg` / `.png`: single-colour version.
- `the-brand-fixer-icon.svg`: favicon master, extracted from the custom F.
- `icon-16.png`, `icon-32.png`, `icon-48.png`, `icon-180.png`, `icon-192.png`, `icon-512.png`: browser and device exports. The 180px Apple icon has an opaque background.
- `favicon.ico`: 16px, 32px and 48px images in one ICO.
- `the-brand-fixer-concept.png`: original transparent concept generated with the built-in imagegen tool. The final SVGs use clean, solid-colour paths with no font dependency or embedded bitmap.

Use the inverse wordmark on forest-green and near-black backgrounds. Leave clear space around the lettering and underline. Keep its original aspect ratio.

## Rebuild

From `web`, run `npm run brand:assets` to export the SVG masters to PNG and regenerate the Next.js favicon files. The shared `Logo` component selects the light, dark or compact asset. The website still uses Brixer as its product name and domain.

## Generation prompt

Mode: built-in `image_gen`, transparent background. No fallback CLI was used. The reference food-brand image informed only the idea of heavy lettering with restrained graphic accents; it was not used as an edit target.

> Use case: logo-brand. Create ONE finished original typographic logo for the Nigerian business services brand 'The Brand Fixer'. Exact text, case sensitive: 'The Brand Fixer'. This company handles business registration, compliance, websites, digital advertising and automation. The name itself is the entire logo: no separate initials, monogram, badge or icon beside the name; absolutely no 'Bx' or 'BF'. Wide horizontal lockup: small bold 'The' above the left of a large continuous line 'Brand Fixer'. Very thick, muscular custom title-case sans lettering, compact proportions, generous open counters, crisp expert kerning, personality with professional credibility. Make a clever, highly legible visual connection between the lowercase d in Brand and uppercase F in Fixer, a fitted join or shared cut as a signature detail, retaining exact readable spelling. Brand in deep forest green #1b4332, Fixer in warm brown #6b3e26. Subtle restrained cream #f5ede8 offset inset or fine offset edge gives depth to the thick letters, but this must be a flat reproducible vector-like logo with clean solid color shapes, no gradients, no blur, no soft shadow, no metallic or 3D render. Add a single bold tapering underline beneath the wordmark and one small angular accent near the end, carefully integrated with the lettering, not scattered decorative sparkle stars. Think distinctive modern typographic craft, exact bespoke letter shapes, slight energetic forward movement without cartoon puffiness. The user's food-brand example is ONLY inspiration for confident heavy type with one or two integrated graphics: do not copy any food logo look, stacked uppercase typography, orange palette, distressed/grunge texture, chef hats, cups or utensils. Center the single complete logo large with modest clear safety margins, on a truly transparent background. No mockups, no sheets, no captions, no labels, no slogans, no extra text. Deliver print-crisp clean vector-like artwork that can be faithfully traced into SVG and reduced into a browser favicon from the custom F.
