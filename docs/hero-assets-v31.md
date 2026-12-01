# First-screen photography and layout — v31

The public site is served from the `gh-pages` branch of `Moriarty32/djasarat`.

## Measured layout

The previous desktop assets were 2172 × 724 (3:1), displayed at up to 2730 × 910 on a 1920 × 1080 monitor. People became small and crops differed across viewports. The replacement uses a dedicated photo column, capped by a 1720 px overall content width. On desktop each photo displays at its original proportions using `object-fit: contain`. On mobile a 0.76-width, top-aligned crop keeps both full heads visible; the approved solo portrait has its own focal position. The photo appears immediately after the heading and short benefit, before the price and booking button.

## Assets

Generated with the built-in image_gen tool, using `assets/home-master-mobile-1000.webp` as the exact face and physique reference. Five native 1254 × 1254 originals were produced. No artificial upscaling. For each of `haircut`, `beard`, `combo`, `works`, `prices`, `assets/heroes-v31/` contains the 1254 px high-quality WebP, a 768 px WebP and a full-size JPEG fallback. WebP quality: 92 (1254), 90 (768). The homepage, About and Contacts keep the approved portrait of the same master. Originals are retained in the local project asset folder.

No fabricated reviews, urgency, statistics or prices were added. The first screen uses the existing confirmed price data: haircut 400 ₽, beard 200 ₽, combined 500 ₽.

## Final prompt set

Shared prompt:

```text
Use case: identity-preserve. Asset type: final premium website hero photo. Create ONE finished photorealistic editorial photograph, square 2048 x 2048, maximum detail and quality. Input image is the EXACT identity reference of the barber Djasarat: same recognizable face, short dark hair, dark eyes, slight stubble, natural compact average build, not muscular or taller or heavier. Keep that identity and build precisely. Black shirt and understated brown leather barber apron. Refined dark warm barbershop, tobacco leather, brushed brass, softly blurred mirrors. Soft large key light on BOTH faces, real pores and natural hands. Camera 70mm portrait lens, no wide-angle distortions.
Critical composition: a CLOSE medium/waist-up two-person photograph, barber and ONE seated adult male client side by side, both on approximately the same focal plane. Client sitting on a NORMAL barber chair, barber beside the chair: anatomically plausible relative body sizes, heads nearly equal sizes (barber head must be 90–110% client head size), no giant client or tiny barber. Show barber's face clearly in front three-quarter view. Both entire heads and hairstyles visible with generous 14% headroom; subjects contained in central 75% width for responsive cropping. Do NOT show full bodies or feet. Capture mid-torso upward and a little chair, both people large and compelling. No excessive negative space, no text, no watermark, no graphic overlays. Warm premium tone but realistic daylight-balanced skin, crisp eyes.
```

### haircut

The barber is next to the client's left shoulder, attentively finishing a men's haircut with comb and scissors held naturally near the temple. The client has a fresh short textured haircut; barber looking calmly toward the camera with his face unobstructed. A credible paused moment, tools safely away from eyes.

### beard

The barber stands next to a seated client with a neat medium-short dark beard. He holds a small trimmer near but not obscuring the jawline, other hand lightly on the chair. Barber face visible, warm composed expression. Client face three-quarter front and chair almost upright; no neck stretching, no distorted anatomy.

### combo

The barber stands beside a seated client showing the finished cohesive short haircut and defined beard. Barber hand naturally resting on the chair's shoulder-level backrest, client seated straight. Both looking confident, an authentic finished-service portrait. No cutting tools near the face.

### works

An elegant editorial portrait of the barber beside one seated client with a finished classic taper haircut. The barber is holding a comb low, visible full face looking toward camera, client looking slightly to the side. Close medium shot of two equally realistic people at a comfortable conversational distance.

### prices

An elegant welcoming consultation moment: barber beside a seated client, talking about the haircut, a relaxed natural smile. Client seen three-quarter front with short well-groomed hair and stubble. Both faces visible at nearly equal photographic scale, barber facing camera slightly. Hands natural on chair back, no charts or signage.
