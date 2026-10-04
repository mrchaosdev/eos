# EoS — Design System & Motion Bible

> Companion specification for the EoS Master Product Blueprint.

# 1. Design Objective

Create an interface that feels like **obsidian machinery surrounding a living eye**.

The Eye is not decoration. It represents:

- focus,
- active target,
- scan state,
- transaction state,
- observation,
- attention.

The design system should be recognizable even when the giant eye is absent.

---

# 2. Visual Grammar

Use five recurring forms:

1. **Ellipse** — eyelid / field of view.
2. **Ring** — observation radius / transaction status.
3. **Ray** — scan / focus.
4. **Fracture** — signal anomaly / transition.
5. **Ember** — energy / active state.

These forms can appear in:

- separators,
- loaders,
- charts,
- buttons,
- cards,
- active tabs,
- backgrounds.

---

# 3. Color Tokens

```css
:root {
  --eos-void: #050505;
  --eos-obsidian: #0A0A0B;
  --eos-ash: #121214;
  --eos-iron: #1A1A1D;
  --eos-smoke: #2A2728;

  --eos-bone: #E9E2D6;
  --eos-bone-muted: #A69E92;

  --eos-ember: #FF4D1F;
  --eos-inferno: #FF6A00;
  --eos-molten: #FFB000;
  --eos-blood: #8E160F;
  --eos-blood-deep: #460906;
}
```

## Usage ratio

Approximate:

```text
70% void/obsidian
20% bone/neutral content
8% iron/smoke structure
2% ember/molten emphasis
```

The accent works because it is rare.

---

# 4. Background Layers

A high-quality EoS background can contain:

```text
Layer 0: Void
Layer 1: subtle radial warm darkness
Layer 2: grain / dither
Layer 3: WebGL Eye or shader
Layer 4: vignette
Layer 5: DOM content
```

Never use heavy grain over small body text.

---

# 5. Logo

Create an original mark based on:

- vertical slit pupil,
- broken outer ellipse,
- three observation rings,
- tiny gap at top/bottom.

The mark must work at:

```text
16px favicon
24px nav
48px app icon
256px social
```

Do not trace a movie Eye of Sauron frame.

---

# 6. Navigation

Desktop:

```text
EoS           Observe   Launch   About          ● Testnet  0x...
```

Style:

- transparent over hero,
- solid obsidian after scroll,
- 1px bottom border appears after hero,
- height 64–72px.

Mobile:

- EoS mark,
- wallet/status,
- menu drawer.

---

# 7. Hero Composition

Use asymmetry.

The Eye can occupy:

```text
center-right
```

while copy is:

```text
left / lower-left
```

Alternative: giant centered Eye with title over lower third.

Do not place headline exactly in the pupil.

Maintain text readability independently of shader state.

---

# 8. Eye Shader Direction

Target visual qualities:

```text
deep black exterior
molten orange iris
yellow-white hot core only in tiny areas
smoky red perimeter
subtle volumetric streaks
high contrast
slow organic deformation
```

Avoid:

```text
rainbow
blue/purple
liquid chrome
cartoon fire
```

Interaction:

```text
pointer → normalized offset
lerp → eye target
clamp amplitude
```

The eye should feel massive; therefore response must have inertia.

---

# 9. Cards

Base card:

```text
background: obsidian
border: iron
radius: 14px
shadow: very subtle
```

No glossy gradients on every card.

Variants:

```text
Panel
InteractivePanel
SignalPanel
DangerPanel
LaunchPanel
```

---

# 10. Data Visualization

Prefer:

- thin lines,
- sparse labels,
- radial graphs,
- restrained bars,
- timelines.

Avoid rainbow dashboard palettes.

Primary data remains neutral.

Accent only the selected signal.

---

# 11. Icons

Use Lucide as base.

Create custom icons only for:

```text
Eye
Observe
Signal
Curve
Target
Ember
```

Stroke:

```text
1.5–1.75px
```

---

# 12. Motion Durations

```text
instant feedback      90–140ms
button state          140–180ms
panel                 180–260ms
modal                 220–320ms
section reveal        500–900ms
hero text             650–1100ms
atmosphere            2–8s
```

---

# 13. Motion Easing

Use a tiny set.

Suggested:

```text
UI:
power2.out

Reveal:
power3.out

Cinematic:
power4.inOut

Organic:
sine.inOut
```

Avoid random easing per component.

---

# 14. Reveal Presets

## Masked heading

```text
y: 110%
opacity: 0
→
y: 0
opacity: 1
```

## Panel

```text
y: 18px
opacity: 0
scale: 0.985
```

## Signal

```text
opacity: 0
filter: blur(8px)
→
opacity: 1
filter: blur(0)
```

Blur must be used sparingly.

---

# 15. ScrollTrigger Rules

Pinned sequences:

- desktop only,
- max 1–2 major pinned sequences per page,
- content must be accessible without pin.

Do not create a 500vh homepage merely to show animation.

---

# 16. React Bits Mapping

Recommended adaptation map:

```text
Evil Eye          → hero / global brand moment
Decrypted Text    → tiny metadata / status only
Scroll Reveal     → supporting copy
Glare Hover       → launch/project proof card
Electric Border   → transaction confirmation / rare CTA
Crosshair         → optional observe targeting field
Target Cursor     → optional desktop enhancement
```

Do not use all simultaneously.

---

# 17. ThreeUI Mapping

Potential:

```text
Structure Flow / orbital scene
→ Observation Network section

Shader background
→ short scene transition

3D object
→ Proof / infrastructure visualization
```

Do not embed a full 3D scene behind the functional dashboard.

---

# 18. shadcn Restyling Checklist

For every imported primitive:

```text
□ color token
□ radius
□ focus ring
□ border
□ hover
□ disabled
□ loading
□ dark surface
□ mobile
□ keyboard
```

---

# 19. Form Controls

Observe input is a hero-level product control.

Design:

```text
[ 0x wallet / contract                              ][ OBSERVE ]
```

Focus:

- border warms,
- Eye subtly focuses,
- no giant neon glow.

Invalid:

```text
Address is not valid for the selected network.
```

Never rely only on red border.

---

# 20. Tables

Dark tables often become unreadable.

Use:

- generous row height,
- horizontal overflow on mobile,
- sticky headers only where useful,
- mono font for hashes,
- truncated hashes + copy,
- numeric alignment.

Hover is subtle.

---

# 21. Modal / Wallet

Wallet connection should feel native to EoS.

Title:

```text
ENTER THE WATCH
```

But wallet names and safety text must stay plain and recognizable.

Branding must never obscure what the user is signing.

---

# 22. Skeletons

Use neutral skeletons.

Do not animate bright orange across the whole screen.

Subtle shimmer or pulse.

---

# 23. Toasts

Examples:

```text
TARGET ADDED TO WATCHLIST
TRANSACTION CONFIRMED
NETWORK SWITCHED
OBSERVATION FAILED
```

Use human-readable second line.

---

# 24. Mobile Art Direction

Hero:

- eye sits behind upper-mid section,
- title beneath/over lower safe area,
- CTA full width or two rows,
- no tiny navigation.

Dashboard:

- sidebar becomes drawer,
- panels stack,
- horizontal metric scroller only when necessary,
- tabs scrollable.

---

# 25. Reduced Motion Art Direction

Do not just disable everything and leave empty black space.

Use:

- static Eye artwork,
- CSS radial glow,
- visible section hierarchy,
- instant state changes,
- simple opacity transitions.

---

# 26. Design QA Checklist

```text
□ Eye visible but not overpowering copy
□ One focal point per viewport
□ Accent under control
□ No default shadcn styling leaked
□ No purple Web3 gradient
□ No random stock crypto icons
□ No unreadable low-contrast body
□ Mobile hero tested
□ 200% zoom tested
□ Keyboard focus visible
□ Reduced motion usable
□ WebGL fallback attractive
```
