# KidRoute — AI Video Generation Prompts

This document contains ready-to-use prompts for generating the looping AI video clips used across the KidRoute marketing website.

Place rendered files in `/public/videos/` using both `.webm` (VP9, smaller payload) and `.mp4` (H.264, universal Safari/iOS compatibility). Corresponding poster images live in `/public/posters/` as `.webp` files.

---

## Slot Inventory

| Slot ID | File Name (`.mp4` / `.webm`) | Poster (`/public/posters/`) | Duration | Aspect | Location |
|---|---|---|---|---|---|
| Hero Background | `hero-bus` | `hero-bus.webp` | 8–10s loop | 16:9 | Hero section |
| Step 1 | `step1-driver-start` | `step1-driver-start.webp` | 4–6s loop | 16:9 | How It Works — Step 1 |
| Step 2 | `step2-qr-scan` | `step2-qr-scan.webp` | 4–6s loop | 16:9 | How It Works — Step 2 |
| Step 3 | `step3-parent-alert` | `step3-parent-alert.webp` | 4–6s loop | 16:9 | How It Works — Step 3 |
| Step 4 | `step4-safe-dropoff` | `step4-safe-dropoff.webp` | 4–6s loop | 16:9 | How It Works — Step 4 |
| Parent Section | `parent-notification` | `parent-notification.webp` | 5–7s loop | 4:3 | Role Spotlight (Parent) |
| Driver Section | `driver-qr-scan` | `driver-qr-scan.webp` | 5–7s loop | 4:3 | Role Spotlight (Driver) |
| Safety Section | `safety-sos` | `safety-sos.webp` | 5–7s loop | 16:9 | Safety Shield & Alerts |
| Final CTA Background | `cta-sunset-arrival` | `cta-sunset-arrival.webp` | 8–10s loop | 16:9 | Final CTA Banner |

---

## Generation Prompts

### a) `hero-bus` (8–10s seamless loop)
> **Prompt:** Smooth cinematic drone-tracking shot following a clean, modern bright-yellow school bus driving along a sunlit tree-lined suburban morning road, warm golden morning sunlight filtering through green leaves, crisp blue sky, neat residential houses in soft focus, subtle amber safety lights blinking gently, calm, reassuring, high-production commercial look, 24fps, no text or logos on screen.
> **Negative prompt:** Dark moody weather, traffic jam, aggressive driving, watermark, text overlay, distorted wheels.

### b) `step1-driver-start` (4–6s loop)
> **Prompt:** Close-up over-the-shoulder shot inside a clean school bus driver's cabin at sunrise, friendly uniformed bus driver tapping a glowing green "Start Trip" button on a mounted smartphone in a secure dashboard holder, soft bokeh morning street outside windshield, warm trustworthy tone, natural lighting, 24fps.
> **Negative prompt:** Distracted driving while moving, blurry hands, illegible harsh glare, text watermark.

### c) `step2-qr-scan` (4–6s loop)
> **Prompt:** Friendly school bus driver holding a smartphone scanning a crisp QR code badge on a smiling student's school lanyard at the bus doorway, soft green confirmation glow reflecting gently on the screen, cheerful morning light, neatly dressed elementary student wearing a backpack, warm editorial commercial style, shallow depth of field.
> **Negative prompt:** Crowded chaos, dark shadows, unreadable distortions, watermark.

### d) `step3-parent-alert` (4–6s loop)
> **Prompt:** Young mother in a bright modern kitchen holding a steaming coffee mug, glancing down at her smartphone and breaking into a warm, relieved smile as a soft notification light illuminates her face, morning sunlight through window, peaceful home atmosphere, natural candid commercial cinematography.
> **Negative prompt:** Stressed expression, dark room, artificial neon colors, legible brand logos.

### e) `step4-safe-dropoff` (4–6s loop)
> **Prompt:** Warm afternoon shot of a yellow school bus stopped safely at a manicured school campus entrance, cheerful school staff member greeting students as they step off neatly with backpacks onto the sidewalk, safe organized drop-off zone with yellow crosswalk, bright reassuring sunlight, cinematic commercial quality.
> **Negative prompt:** Running dangerously, traffic chaos, overcast gloom, text overlay.

### f) `parent-notification` (5–7s loop)
> **Prompt:** Warm medium close-up of a father standing on a sunny front porch holding his toddler's hand while checking a live map route on his smartphone with a relaxed, confident smile, soft suburban morning background, golden light, clean commercial film aesthetic.
> **Negative prompt:** Anxious facial expression, cluttered screen text, heavy grain, watermark.

### g) `driver-qr-scan` (5–7s loop)
> **Prompt:** Clean side-angle shot of an attentive school bus driver seated safely at a parked bus stop, scanning a student's smart ID card QR code as the child steps aboard cheerfully, crisp sunlight, neat uniform, smooth gimbal motion, high-clarity commercial look.
> **Negative prompt:** Bus in motion while scanning, grumpy expression, warped hands, watermark.

### h) `safety-sos` (5–7s loop)
> **Prompt:** Split-story commercial visual: calm school administrator at a bright modern school office desk noticing an instant visual safety alert on a wide monitor showing a route map pin, immediately picking up a desk phone calmly and coordinating with focus, reassuring high-trust atmosphere, clean navy and warm yellow color accents, sharp cinematic focus.
> **Negative prompt:** Panic, flashing red horror lighting, messy cables, dark thriller vibe.

### i) `cta-sunset-arrival` (8–10s seamless loop)
> **Prompt:** Wide cinematic establishing shot of a bright yellow school bus gliding smoothly through an architectural school gate bathed in warm golden-hour sunset light, long gentle shadows across clean asphalt, manicured trees swaying slightly in the breeze, peaceful, uplifting, trustworthy closing shot, 24fps, no text overlay.
> **Negative prompt:** Nighttime darkness, empty abandoned lot, harsh flares, text or logos.

---

## Export Recommendations
- **Resolution:** `1280x720` (16:9) or `960x720` (4:3) to keep video files under 2.5 MB each for fast web playback.
- **Encoding:**
  - MP4: `ffmpeg -i input.mp4 -vcodec libx264 -crf 26 -pix_fmt yuv420p -an -movflags +faststart public/videos/hero-bus.mp4`
  - WebM: `ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 34 -b:v 0 -an public/videos/hero-bus.webm`
- **Posters:** Capture frame 1 as `.webp` at quality `82` in `/public/posters/`.
