# Natural working scenes — heroes v33

Repository: Moriarty32/djasarat. Publication branch: gh-pages.

## Asset locations and sizing

Final web files: assets/heroes-v33/ with prefixes haircut, beard, combo, prices, works.
Local originals: E:/джасарат/assets/heroes-v33/originals/.
Local web assets: E:/джасарат/assets/heroes-v33/.
Generated with the built-in image_gen tool, using assets/home-master-mobile-1000.webp as the approved barber identity reference.

Before generation the browser-measured desktop hero was 1920 × 995 at a 1920 × 1080 viewport, and 1366 × 683 at 1366 × 768. The photograph is full viewport width; content does not overlap either face. A dark left-side reading gradient protects copy contrast. Phone number remains visible on every page.

Requested generation format: 2560 × 1440 landscape. Actual native output: 1672 × 941 for all five images. No artificial upscaling was applied.
- *-wide.webp: 1672 × 941, WebP quality 94.
- *.jpg: 1672 × 941 JPEG fallback.
- *-mobile.webp: 1000 × 800 delivery crop at x=672, y=60.
- *-mobile-600.webp: 600 × 480 downscaled WebP.

Mobile crops keep both complete faces; the caption is moved left, clear of the client's face. Text is fully opaque from the initial render; the entrance animation only translates content and respects reduced-motion preferences. Mobile photo height is reduced so the booking action is visible sooner.

These are generated illustrative working scenes, not documentary evidence of real customer visits. Existing gallery disclosures remain unchanged.

## Verification

Passed 72 browser layout checks: 8 pages at 1440×900, 1366×768, 1920×1080, 2560×1440, 1024×768, 768×1024, 390×844, 375×667 and 320×740. All hero photographs span the viewport width, all images load, every header phone is visible, no horizontal overflow or JavaScript errors were detected. Booking was opened and closed on all eight pages at three widths (24 interaction checks). All five updated scenes were visually inspected on desktop and phone; additional laptop and large-monitor captures were inspected. The initial text opacity was separately verified at 1 without reduced motion.

## Final prompt set

Shared brief:

```text
Use case: photorealistic-natural. Asset: full-width premium barber website hero photograph, landscape 2560x1440, finest natural photographic detail.
Input reference image is ONLY the identity and natural body proportions of the barber: preserve his actual face, short dark hair, olive skin, light stubble, age around 40, compact average build, not muscular or taller than normal. Black shirt and worn brown leather apron.
Scene: real elegant dark warm barbershop, bronze mirror, practical soft window lighting, modest warm lamp. Candid working moment, NOT a fashion pose. Natural human skin, realistic hands, ordinary client, documentary authenticity.
MANDATORY COMPOSITION: left 55% of frame is quiet nearly-black softly lit wall with NO people, NO bright lamps or reflections, reserved for large website copy. Both people, chair and hands fit within right 45%, with 12% empty headroom above barber's complete head; no heads cropped. Mid-thigh/waist-up, NOT full length. Camera at normal chest height with natural 65mm perspective, both heads normal relative size because both near same camera plane.
CLIENT POSTURE: client is sitting straight upright with back supported by chair, shoulders relaxed level, chest/shoulders/chair/head all facing the SAME direction toward mirror slightly to camera-left. His neck is straight, chin level, gaze horizontal directly FORWARD in front of his own body at mirror, NOT sideways over shoulder, NOT down, NOT camera. Three-quarter camera viewpoint is what shows profile, NOT twisting client's head. Cape drapes naturally.
BARBER: stands naturally beside/behind client, eyes visibly focused on precise point where his tool touches hair. No eye contact with viewer, no posing. Right hand naturally grips ONE black electric clipper around its body, blade at hair; left hand with plain black comb, five realistic fingers each, tools not fused. No scissors, no razor, no strange metal rings. Natural ergonomics.
No text, no watermark, no logos, no extra people or duplicate reflections. The barber identity must be clearly recognizable from reference.
```

### haircut

Action: tapering the client's short dark hair just above the near ear with guarded clipper, blade flush with head in normal clipping direction. Clean-shaven client early thirties with dark short hair, sitting completely straight with head aligned to body and looking straight ahead. Barber looks down at clipper cutting point. Both faces visible unobstructed.

### beard

Action: carefully defining a short well-groomed beard at the near sideburn using a small black cordless trimmer correctly held. Adult client with short brown hair and modest beard sits straight upright, chin LEVEL and neck straight, eyes looking ahead in same direction as shoulders, not tilted back. Barber looks at exact trimmer contact at sideburn, not client's eyes. Left comb gently holds hair above sideburn, not covering face.

### combo

Action: final blending at sideburn connecting short haircut to neatly trimmed beard, correctly held black cordless clipper. Client late thirties with short dark hair and close-trimmed beard sits straight upright, head and shoulders aligned, gaze straight forward to mirror. Barber stands behind near shoulder, working gaze at the sideburn. Realistic both people same camera plane.

### prices

Action: a quiet everyday haircut, barber using properly held guarded cordless black clipper on side of a seated client's head. Client in his forties with naturally textured short salt-and-pepper hair is upright and comfortably looking straight forward into mirror in direction his chair is facing, no head twist, no eye contact camera. Unposed, restrained lighting.

### works

Action: precision finishing of a short classic haircut above the near ear with correctly held black cordless clipper, barber visually inspecting the exact cutting line while working. Client early thirties with short dark hair and light stubble sits straight upright looking naturally straight forward toward mirror, head aligned with torso. Capture an authentic quiet working instant, not posed result photo.
