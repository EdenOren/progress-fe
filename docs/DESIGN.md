# Progress design guidelines

Read this before building or changing any UI.

Progress is a personal workout and body log used one-handed on a phone, mid-set, in bright gym light or a dark bedroom. Everything here serves three rules: **numbers first, one action per moment, nothing decorative.** The feel is calm, focused and quietly motivating: deep pine teal, slate and one warm apricot accent on soft neutral surfaces. Not neon, not clinical.

## Voice and content

- Short, plain, encouraging. Sentence case everywhere: "Start workout", "Log day", "Rest", "End workout?".
- Talk to the user as "you", never "we". No exclamation marks except for a personal record ("New record: 85 kg").
- Lead with the number, then the unit, then the word: "3 sets left", "1:24 rest", "82.5 kg".
- Failure words are neutral facts. "Technical failure" and "Muscle failure" are outcomes the user chose to reach, so never pair them with warning icons, red or "oops" copy.
- No emoji anywhere in the UI.

## Colour

The palette maps 1:1 onto Material 3 system roles, so each token name is also the `--mat-sys-<name>` variable Angular Material reads. Light is the default theme; dark is the same roles re-toned.

- `surface` is the page; group content on `surface-container-low`; lift a pressed or selected card to `surface-container-high`. Tone does the separating, not shadows or borders.
- Text is `on-surface`; secondary text and units are `on-surface-variant` (7:1 or better on every surface in both themes).
- `primary` is for the one thing the screen is for: Start workout, Done set, Save day. One filled primary button per screen; everything else is tonal (`secondary-container`) or text buttons.
- `tertiary` (apricot) is reserved for motivation, and never sits next to a Technical failure marker, whose orange it resembles: a personal record, a streak, a reached goal. If it appears more than once on a screen it stops meaning anything.
- `error` is only for real errors (save failed, invalid weight, offline). A failed set is never an error.
- Focus ring: 2px solid `primary` with a 2px `surface` gap (6:1+ on every surface in both themes).

| Role | Light | Dark |
| --- | --- | --- |
| `primary` | `#276860` | `#93d3c7` |
| `on-primary` | `#ffffff` | `#003731` |
| `primary-container` | `#aeefe3` | `#015048` |
| `on-primary-container` | `#015048` | `#aeefe3` |
| `secondary` | `#436370` | `#abcbdb` |
| `on-secondary` | `#ffffff` | `#123441` |
| `secondary-container` | `#c6e8f8` | `#2b4b58` |
| `on-secondary-container` | `#2b4b58` | `#c6e8f8` |
| `tertiary` | `#895120` | `#ffb780` |
| `on-tertiary` | `#ffffff` | `#4e2600` |
| `tertiary-container` | `#ffdcc4` | `#6d3a09` |
| `on-tertiary-container` | `#6d3a09` | `#ffdcc4` |
| `error` | `#ba1a1a` | `#ffb4ab` |
| `on-error` | `#ffffff` | `#690005` |
| `error-container` | `#ffdad6` | `#93000a` |
| `on-error-container` | `#93000a` | `#ffdad6` |
| `surface-dim` | `#d8dbd9` | `#101413` |
| `surface` | `#f7faf8` | `#101413` |
| `surface-bright` | `#f7faf8` | `#363a39` |
| `surface-container-lowest` | `#ffffff` | `#0b0f0e` |
| `surface-container-low` | `#f2f4f2` | `#191c1b` |
| `surface-container` | `#eceeec` | `#1d201f` |
| `surface-container-high` | `#e6e9e7` | `#272b2a` |
| `surface-container-highest` | `#e0e3e1` | `#323534` |
| `on-surface` | `#191c1b` | `#e0e3e1` |
| `on-surface-variant` | `#3f4947` | `#bec9c6` |
| `outline` | `#6f7977` | `#899390` |
| `outline-variant` | `#bec9c6` | `#3f4947` |
| `inverse-surface` | `#2d3130` | `#e0e3e1` |
| `inverse-on-surface` | `#eff1ef` | `#2d3130` |
| `inverse-primary` | `#93d3c7` | `#276860` |

### Status colours

Each set ends in one of four outcomes. They are told apart by **four cues at once**: fill style, lightness, icon and a text label, so they hold up for colour-blind users and in glare. Hue is never the only cue.

| Status | Marker | Icon | Light fill | Dark fill | Text on surface |
| --- | --- | --- | --- | --- | --- |
| Complete | solid deep teal | `circle-check` | `#11707c` | `#3fa9b8` | `status-complete-ink` |
| Technical failure | solid orange | `arrow-up` | `#e0782e` | `#a8521a` | `status-technical-ink` |
| Muscle failure | solid pale amber, lightest | `biceps-flexed` | `#f8db78` | `#fbd27a` | `status-muscle-ink` |
| Skip | quiet grey + dashed `outline` ring | `chevrons-right` | `#e6e9e7` | `#272b2a` | `status-skip-ink` |

Checked under simulated deuteranopia, protanopia and tritanopia: every pair of fills stays at least 23 CAM02-UCS units apart for red-green colour blindness. The two warm statuses are separated by lightness (orange is mid, amber is pale), and Complete leans blue-teal so it never collapses into the orange for red-green colour blindness. Skip leans on its dashed ring, and every status carries its own icon and label. Put `on-status-*` on a fill, `status-*-ink` for a word or icon straight on a surface. Muscle failure is amber, never red, so it never reads as an error.

### Where the values live in code

- Material roles: `src/styles/_theme.scss`, read in components as `var(--mat-sys-<role>)`.
- Status colours, spacing, radius, sizes: `src/styles/_tokens.scss`, read as `var(--app-<name>)` (e.g. `var(--app-space-4)`, `var(--app-status-muscle)`).
- Type styles: mixins in `src/styles/_typography.scss` (`display-timer`, `headline`, `body-sm`, …), included on a BEM class in the component's `.scss`.
- Never hard-code a hex value, px spacing or font size in a component; use these.

## Typography

**Manrope**, one Google Font family, weights 400, 500, 600, 700 and 800. It has open shapes that stay clear at 12 to 14px, a calm geometric feel that is neither sporty nor clinical, and real tabular figures (`tnum`), so a ticking timer and stacked kg columns never jitter.

- Loaded once in `src/index.html` (Google Fonts, weights 400 to 800).
- Every number (reps, kg, L, cm, timers, dates in lists) gets `font-variant-numeric: tabular-nums`. Add it once to the number styles and to `mat-form-field input[type=number]`.
- Units are smaller and quieter than the number: `82.5` in `display-number`, ` kg` in `title` weight 600, `on-surface-variant`, one `space-1` apart.
- Use the styles: `display-timer` (rest only), `display-number` (current set), `number-lg`, `number-md`, `headline` (one per screen), `title-lg`, `title`, `body`, `body-sm`, `label`, `tag` (the only uppercase).
- Never go below 12px, never set body text lighter than 400, never use more than three sizes in one card.

## Layout and spacing

All spacing is on a 4px grid: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-5` 24, `space-6` 32, `space-7` 48.

- **Page:** `space-4` side gutters on phones, content capped at `content-max` (560px) and centred on bigger screens. `space-5` under the app bar.
- **Titles:** one `headline` per screen, left aligned, `space-2` above its subtitle (`body-sm`, `on-surface-variant`), `space-5` before the first section. Section titles are `title-lg` with `space-5` above and `space-3` below. No dividers under titles.
- **Cards:** `surface-container-low`, `radius-md`, `space-4` padding, `space-4` between cards. Inside, `space-2` between stacked lines.
- **Lists:** rows at least `touch-min` (48px) tall, `space-3` between rows or a hairline `outline-variant` divider, never both.
- **Thumb zone:** the screen's main action lives in a sticky bottom bar (`surface-container`, `space-4` padding, safe-area inset added). Destructive or rare actions go to the top or behind a menu.
- **Touch:** `touch-min` 48px for everything; `touch-workout` 64px for Done set, steppers and Skip; the two home actions are at least `home-action` 160px tall and fill the width.
- **Motion:** 150 to 250ms standard easing for state changes only. The timer ticks without animation; under reduced motion nothing moves except the digits.

## Surfaces: what not to do

- No shadows on cards (Material elevation level 0). Use tone steps instead.
- No coloured side borders or "accent stripe" cards.
- No deep or saturated card backgrounds; colour belongs to buttons, markers and the one accent.
- No gradients, glows, neon or glassmorphism.
- No icon in a tinted circle as decoration; an icon appears only when it means something.
- No all-caps headings, no centred paragraphs, no more than one filled button per screen.
- Borders only where Material needs them (outlined fields, outlined buttons, the Skip dashed ring).

## Iconography

**Lucide** is the complete icon set (ISC licence, `lucide-angular` package, `<lucide-icon name="dumbbell">`). Outline style, `stroke-width` 2 at 20 to 24px and 1.75 at 32px, round caps, coloured with `currentColor`. Don't mix in Material Symbols; set Lucide icons inside `mat-icon-button` instead. The Icons group holds the starter set:

- Home: `dumbbell` (Workout), `notebook-pen` (Log day), `history`.
- Workout: `timer`, `play`, `pause`, `check`, `plus`, `pencil`, `list-checks`, `flag` (end workout), `x`, `chevron-right`.
- Status: `circle-check` (Complete), `arrow-up` (Technical failure), `biceps-flexed` (Muscle failure), `chevrons-right` (Skip).
- Log: `scale` (weight), `glass-water` (water), `ruler` (waist).

## Screen recipes

- **Home:** `headline` greeting with today's date in `body-sm`, then the two home actions stacked: Workout on `primary-container`, Log day on `secondary-container`, each with a 32px icon, a `title-lg` label and one `body-sm` hint ("Upper body A · 6 exercises").
- **Active workout:** body-part `tag` on `secondary-container`, exercise name in `headline`, then the rest timer in `display-timer` centred with `space-6` above, then set rows (status marker, `number-lg` reps × kg). The current set row sits on `primary-container`. Done set is the sticky 64px primary button.
- **Pre-summary:** `headline` "End workout?", a card of totals in `number-lg`, the status breakdown as markers with counts, then "End workout" (primary) and "Keep going" (text button).
- **Log day:** three rows (weight, water, waist), each a Lucide icon, label, and a 64px stepper or 16px+ number field with its unit as suffix. Save is the sticky primary button.
- **History:** day groups with a sticky `title` date header, rows in `number-md`, a quiet `body-sm` "Loading more" row at the end, no spinners overlaying content.
