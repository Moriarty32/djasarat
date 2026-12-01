# Full-width documentary hero photography — v32

Publication branch: `gh-pages`, repository `Moriarty32/djasarat`.

The five v31 posed portraits are replaced with wide documentary work scenes. The master looks at the exact working zone; the client looks away from the camera. The approved homepage face/build is the identity reference. The desktop image is a full-bleed background across the viewport, with copy over the quiet left part of the photograph. Below 960 px, a separate delivery crop preserves both heads and hands.

## Files and measured dimensions

Final files live in `assets/heroes-v32/`, with prefixes `haircut`, `beard`, `combo`, `works`, `prices`.

- `*-wide.webp`: native 1672 × 941, WebP quality 92.
- `*.jpg`: native 1672 × 941 JPEG fallback.
- `*-mobile.webp`: right-side responsive delivery crop, 920 × 940; combo uses 1112 × 940 to preserve the client's full face.
- `*-mobile-600.webp`: 600 px wide downscaled mobile source, WebP quality 90.
- Original PNGs are retained locally under `assets/heroes-v32/originals/`.

Generation used the built-in image_gen tool. The requested wide specification was 2560 × 1440; the tool returned native 1672 × 941. Outputs were not artificially upscaled. Web encoding and responsive delivery crops use FFmpeg. Individual images were inspected for gaze, proportional anatomy, hands and tool contact.

## Final prompt set

Shared generation brief:

```text
Use case: identity-preserve. Create ONE premium candid barbershop photograph for a FULL-WIDTH website background, landscape 16:9, requested 2560 x 1440, highest photographic detail.
Input image: exact identity reference for barber DJASARAT. Preserve that specific man's recognizable face, short dark hair, light stubble, natural compact average physique, black shirt and brown leather apron. Do not copy the reference's gaze or pose.
Scene: elegant dark warm barbershop, tobacco leather and brushed brass, soft amber wall lamps. Real skin pores, realistic hands, professional tools. Documentary photograph with 70mm lens, no wide-angle anatomy distortion.
Composition MUST fit text overlay: left 48% is quiet, naturally dark wall/interior with NO people or faces; the barber and ONE seated adult male client are together in the RIGHT half. Mid-torso-up medium shot, no full bodies, feet or tiny people. Both heads same plausible human scale, barber standing immediately beside seated client. Both complete heads and hands visible, 15% clear top headroom and 12% right margin. Group within x=53–90%, y=15–86%. Enough surroundings to make a beautiful genuinely full-bleed background. No text, logo, watermark or collage.
Gaze/action is mandatory: barber's head in recognizable front three-quarter view, eyes clearly looking DOWN at the exact hair/beard contact point he is working on, never toward viewer. Client turned three-quarter toward the LEFT, eyes looking naturally to the LEFT toward the salon mirror, never into camera. Neither person acknowledges the camera. Natural concentrated expressions, no posed portrait or smile for camera.
Anatomical and technical accuracy: five normal fingers on each hand, realistic separate hands, natural wrist angle, visible professional grip; tool blades or teeth correctly touch the intended hair working area and do not pierce skin. Only the tool described below; no random scissors or extra tools in hands. Sharp focus on both faces and the tool.
```

### haircut

Haircut in progress: barber on the far right, client a little left of him. The barber's RIGHT hand holds an electric clipper correctly in a natural full-hand grip around its handle, thumb along the side, fingers around the back; the clipper blade is at the client's right temple, flat and parallel to the side of the head, flicking gently upward. LEFT hand holds one comb lifting a small section of hair above that temple. Barber watching the contact point. Client looking left, calm. No scissors.

### beard

Beard shaping in progress: barber on far right, client in three-quarter profile facing left. Barber's right hand holds a compact beard trimmer with fingers wrapped around the handle and thumb on side, narrow cutting blade at the OUTER sideburn-to-beard boundary on the cheek, not the eye, lip or nose; teeth face and lightly touch the beard. Left hand rests naturally on chair shoulder without covering face. Barber watching precisely that cheek line. No scissors, comb, razor or additional tools.

### combo

A coherent haircut and beard service in progress: seated client with a fresh classic taper and short beard faces left. Barber beside him on far right is blending the sideburn into beard using one electric clipper. Normal full-hand handle grip, blade aligned flush with the sideburn hair, neutral wrist. Free left hand holds a small comb below the working zone, clear of eyes and face. Barber looks at the blending point; client looks toward mirror left. No scissors.

### prices

A natural detail-focused haircut session: barber stands beside seated client on far right. Client faces left in three-quarter profile, barber refines hair immediately above the right ear with a single electric clipper using a correct full-hand grip around the handle, thumb along side, cutting blade flat against hair and directed upward. His free hand steadies a comb above the ear; the ear is unobstructed. Barber looks down at the precise trimming point, client looks left to the mirror. No scissors.

### works — final action correction

```text
Use case: identity-preserve, precise-object-edit. Image 1 is the edit target. Image 2 is the barber's exact face/build identity reference. Keep Image 1's entire 16:9 landscape framing, dark negative space on left half, warm premium shop, exactly the same barber and client, their facial identity, natural body size, black shirt and apron. Keep the two heads fully visible, client looking left and barber looking at working zone, neither at camera.
CHANGE ONLY THE HAIRCUT ACTION: Remove scissors entirely. Replace the barber's raised scissors hand with his RIGHT hand holding ONE black electric hair clipper at the client's right temple immediately above the right ear. The clipper must have an anatomically correct normal full-hand grip around its handle: four fingers wrapping naturally around handle, thumb along the side; blade end at the TOP touching the hair flat, handle points downward. Neutral wrist, blade flat against hair and directed upward, not a backwards blade or impossible grip. LEFT hand holds one comb lifting hair above the temple; comb clear of face and eyes. Barber's eyes focus on clipper's exact hair contact point. Show realistic separate five-finger hands, with no tool piercing skin. No other tools in hands. Highest photorealistic quality and original wide dimensions. No text.
```

Final hand cleanup:

```text
Precise correction of this exact photo: remove ALL silver metal rings, scissors finger-loops, and any metal remnants from the raised hand holding the black comb above the client's hair. That hand must be a plain natural five-finger hand with no rings or jewellery, holding only the black comb. Preserve EVERYTHING ELSE pixel-faithfully in appearance: entire 16:9 composition, same faces, gaze directions (barber down at haircut, client away to left), right hand and correct electric clipper grip, shop, lighting, crop, proportions. No new objects, tools or text. High photographic quality.
```
