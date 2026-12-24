# DESIGN.md: Portfolio Agustian Arifin (Holo Glass Caustic Crystal System)

## Identity & Aesthetic Direction

- **Owner**: Agustian Arifin (Full-Stack Web Developer & Digital Asset Creator, Yogyakarta)
- **Visual Language**: Two-column sticky editorial layout harmonized with a live Three.js WebGL **Holo Glass Caustic** background (adapted from `07_holo_glass_caustic_field.jpg` for Light and Dark modes). Frosted crystalline `.crystal-card` surfaces (`backdrop-filter: blur(12px)`, top specular rim, translucent ice/obsidian fills) unify all UI sections with the background.
- **Sections**: 5 sections synced to the Odometer Counter (`01 / 05` to `05 / 05`): `Tentang`, `Pengalaman`, `Proyek`, `Produk` (24 Nifirart digital asset packs from Behance with custom display slots), and `Kontak`.
- **Transitions**: Native GPU `document.startViewTransition()` for atomic Light <-> Dark theme crossfades (paired with synchronous WebGL texture snap) and circular expanding/shrinking full-screen detail page transitions (`100vw x 100dvh`) with zero scrollbar jumps.
- **Dial**: ENERGY 2 / RHYTHM 2 / MOTION 2

## Design Read

Reading this as: Focused professional Full-Stack Developer and Digital Asset Creator portfolio with a sticky sidebar, live Three.js Holo Glass Caustic Light/Dark canvas, frosted crystalline surfaces, 100% Inter typography, full-screen GPU View Transitions for experience/project/product details, and a filterable 24-pack Behance product showcase, dial ENERGY 2 / RHYTHM 2 / MOTION 2.

## Typography System (Unified Single-Family)

- **Entire Application (`Inter`, weights 300-800)**:
  - _Purpose_: Unified neo-grotesque clarity across display headings (`tracking-[-0.035em]`), body prose, section labels, tabular numerals (`font-variant-numeric: tabular-nums` for Odometer `01 / 05`, timelines, DOI links), and code inspection blocks.

## Color System & Contrast Verification (WCAG AA+)

- **Light Crystalline**: Canvas `#f5f8ff`, Primary Ink `#0f172a`, Secondary `#334155`, Muted `#4b5870`, Accents `#2563eb` (Tentang), `#0369a1` (Pengalaman), `#4f46e5` (Proyek), `#7c3aed` (Produk), `#047857` (Kontak).
- **Dark Smoked Obsidian Crystal**: Canvas `#080c16`, Primary Ink `#f1f5f9`, Secondary `#cbd5e1`, Muted `#94a3b8`, Accents `#60a5fa` (Tentang), `#38bdf8` (Pengalaman), `#818cf8` (Proyek), `#c084fc` (Produk), `#34d399` (Kontak).
