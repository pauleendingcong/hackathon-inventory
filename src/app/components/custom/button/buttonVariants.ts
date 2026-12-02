import { cva } from "class-variance-authority";

import { cn } from "@/src/lib/utils";

/* --------------------------------------------------------------------------
   Shared fragments.

   Extracted rather than repeated inline so a shared decision is changed in one
   place, and so no class string is literally duplicated across presets.
   -------------------------------------------------------------------------- */

/** The resting surface of every outlined preset — A, C–F and H–O. */
const OUTLINED = "bg-accent-1 border border-accent-3";

/**
 * The hover surface shared by the outlined presets that darken on hover — C,
 * E, F and H. A, D and L–O deliberately do not: Figma moves their label colour
 * instead and leaves the fill at Accent/1.
 */
const OUTLINED_HOVER = "enabled:hover:bg-accent-2";

/** Desktop/Body/Medium/Regular — Roboto 14/18. */
const TEXT_MD = "text-body-medium-regular";

/** Desktop/Body/Small/Regular — Roboto 12/16. */
const TEXT_SM = "text-body-small-regular";

/**
 * The brand label pair shared by D, E and L — the same two colours at three
 * different sizes, which is the whole reason a preset carries its box as well
 * as its colour.
 */
const LABEL_BRAND = "text-primary-2 enabled:hover:text-primary-1";

/** The neutral label shared by C, I and S. */
const LABEL_NEUTRAL = "text-accent-6";

/**
 * The 34px box most presets share — A, B, C, D, G, J, K, P and Q: 16px of side
 * padding at Figma's 6px corner.
 */
const BOX_MD = "h-8.5 rounded-[6px] px-4";

/**
 * The chromeless treatment shared by P and R — no fill, border or shadow, and
 * the label rather than the surface moves on hover.
 */
const CHROMELESS =
  "bg-transparent text-accent-6 shadow-none enabled:hover:text-primary-3";

/** The 36px box — I and O: 16px of side padding at the same 6px corner. */
const BOX_LG = "h-9 rounded-[6px] px-4";

/**
 * The 36px box the outlined status actions share — L, M and N: 12px of side
 * padding and a 6px gap, tighter on both counts than {@link BOX_LG}.
 */
const BOX_LG_TIGHT = "h-9 gap-1.5 rounded-[6px] px-3";

/**
 * The 36px box the quick range uses — S: 15px of side padding and a 6px gap.
 * The odd 15px is Figma's, and is what keeps a selected range exactly as wide
 * as an unselected one.
 */
const BOX_QUICK = "h-9 gap-1.5 rounded-[6px] px-[15px]";

/**
 * The button's styles. `preset` is the only axis.
 *
 * A–O are Figma's Button A–O; each carries its own colour *and* its own box,
 * because the designs pair a specific fill with a specific geometry and several
 * share a fill while differing in size. P and Q are the two treatments the
 * design system has never specced as presets but the app still needs.
 *
 * There is deliberately no `size` axis. A call site that needs a different box
 * writes the geometry literally in `className` — `size-9`, `h-8`, `h-7` — which
 * tailwind-merge resolves over the preset's own, since `className` is merged
 * last. Pair a square override with `p-0` so the preset's side padding does not
 * survive underneath it:
 *
 * ```tsx
 * <Button preset='c' className='size-9 p-0'><X /></Button>
 * ```
 *
 * Radius and the type ramp live on each preset rather than on the base:
 * `--radius` is 10px here so no `rounded-*` token reads as Figma's 6px, and
 * `text-body-*` are plain utilities that tailwind-merge cannot collapse, so a
 * base entry would survive alongside a preset's and leave CSS source order to
 * decide the font size.
 */
export const buttonVariants = cva(
  cn(
    // Layout & positioning
    "inline-flex items-center justify-center gap-2.5 shrink-0",

    "whitespace-nowrap",

    // Interaction
    "cursor-pointer transition-all shadow-sm border-0",

    // Icons — always size-4, matching the 16px icons in every Figma frame.
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-4",

    // Disabled state. `cursor-not-allowed` only renders while the element still
    // receives pointer events, so clicks are blocked by the native `disabled`
    // attribute instead of `pointer-events-none`, and each preset guards its
    // own hover styles with `enabled:`.
    "disabled:cursor-not-allowed disabled:opacity-50",
  ),
  {
    variants: {
      preset: {
        // A (6817:88831) — outlined destructive. Figma's hover label is
        // Rejected at 80%, not Negative at 80%: the resting and hover colours
        // come from different tokens, so both are named literally.
        a: cn(
          OUTLINED,
          TEXT_MD,
          BOX_MD,
          "text-negative enabled:hover:text-rejected/80",
        ),

        // B (6817:309746) — the primary filled action. Borderless; hover moves
        // up a step to Primary/1 rather than fading the fill.
        b: cn(
          TEXT_MD,
          BOX_MD,
          "bg-primary-2 text-accent-1 enabled:hover:bg-primary-1",
        ),

        // C (1663:97890) — the neutral outlined action.
        c: cn(OUTLINED, OUTLINED_HOVER, TEXT_MD, BOX_MD, LABEL_NEUTRAL),

        // D (3288:90948) — outlined, brand-coloured label. The fill stays at
        // Accent/1 on hover; only the label and icon lighten.
        d: cn(OUTLINED, TEXT_MD, BOX_MD, LABEL_BRAND),

        // E (6384:14365) — D's compact twin: same colours, 24px box and the
        // smaller type ramp.
        e: cn(
          OUTLINED,
          OUTLINED_HOVER,
          TEXT_SM,
          "h-6 rounded-[6px] px-2",
          LABEL_BRAND,
        ),

        // F (6915:33336) — a 24px dismissible pill. The 15px radius is a true
        // half-height corner rather than a token, so it stays literal; the 5px
        // gap is tighter than the 10px every other preset uses.
        f: cn(
          OUTLINED,
          OUTLINED_HOVER,
          TEXT_SM,
          "h-6 gap-1.25 rounded-[15px] px-2",
          "text-accent-6 enabled:hover:text-accent-5",
        ),

        // G (6918:42289) — the filled destructive action. Borderless.
        g: cn(
          TEXT_MD,
          BOX_MD,
          "bg-negative text-accent-1 enabled:hover:bg-negative/80",
        ),

        // H (6936:293114) — outlined with a Primary/3 label, in a 36px box.
        //
        // Figma's Default is 18px/9px of padding (36px tall) but its Hover is
        // 16px/8px (34px). Reproduced literally the button would shrink 2px
        // under the cursor and nudge its neighbours, so Default's geometry is
        // pinned across both states. Raised with the designer.
        h: cn(
          OUTLINED,
          OUTLINED_HOVER,
          TEXT_MD,
          "h-9 rounded-[6px] px-4.5",
          "text-primary-3",
        ),

        // I (6936:293615) — the 36px outlined select/dropdown trigger.
        //
        // Figma gives it no hover state — both variants are identical — so no
        // `enabled:hover:` is set and it stays at its resting surface.
        //
        // Its label is the only one specced in Inter 14/20 rather than
        // Roboto 14/18; that is drift from a newer Figma token set, not an
        // intentional difference, so it takes the same ramp as its siblings.
        i: cn(OUTLINED, TEXT_MD, BOX_LG, LABEL_NEUTRAL),

        // J (3288:55661) — the filled "undo served" action. Borderless; hover
        // fades the fill to 80% rather than moving to another token.
        j: cn(
          TEXT_MD,
          BOX_MD,
          "bg-undo-served text-accent-1 enabled:hover:bg-undo-served/80",
        ),

        // K (3288:55668) — the filled "served" action, J's counterpart.
        k: cn(
          TEXT_MD,
          BOX_MD,
          "bg-served text-accent-1 enabled:hover:bg-served/80",
        ),

        /* ------------------------------------------------------------------
           L, M, N and O are outlined buttons whose *label* carries the colour,
           where A–K only ever used these tokens as fills. M and N in particular
           are not near-duplicates of K and J — they are the opposite treatment
           of the same two status colours.

           None of the four changes its fill on hover; the label moves instead,
           so none takes OUTLINED_HOVER.
           ------------------------------------------------------------------ */

        // L (272:1623, "Add Employee") — D's exact label colours in the tighter
        // 36px box. D and E are the same pair at 34px and 24px, so this is a
        // third size for one colour rather than a new colour.
        l: cn(OUTLINED, TEXT_MD, BOX_LG_TIGHT, LABEL_BRAND),

        // M (3288:111193, "Mark Served") — the outlined counterpart to K's
        // filled Served. Figma fills this one with Primary/White (#fefefe)
        // rather than the Accent/1 (#fdfdfd) every other outlined button uses;
        // the two are a single hex apart and indistinguishable on screen, so it
        // is normalised to Accent/1 here. Flagged for the designer.
        m: cn(
          OUTLINED,
          TEXT_MD,
          BOX_LG_TIGHT,
          "text-served enabled:hover:text-served/80",
        ),

        // N (3107:386135, "Undo Served") — the outlined counterpart to J's
        // filled Undo Served, and M's sibling. Same Primary/White fill in
        // Figma, normalised the same way.
        n: cn(
          OUTLINED,
          TEXT_MD,
          BOX_LG_TIGHT,
          "text-undo-served enabled:hover:text-undo-served/80",
        ),

        // O (3131:507757, "Filter") — I's box and resting label, but it hovers
        // the label to Primary/2 where I has no hover state at all.
        //
        // Figma nests an inner element carrying `border-right: 1px solid
        // #fefefe` — a divider left from a split-button pattern, invisible
        // against this button's own near-white fill. Not ported.
        o: cn(
          OUTLINED,
          TEXT_MD,
          BOX_LG,
          "text-accent-6 enabled:hover:text-primary-2",
        ),

        /* ------------------------------------------------------------------
           P and Q have no Figma frame. They are the two treatments carried over
           from the removed `variant` axis, because the app still needs them and
           no preset expresses them: a chromeless action and a text link. Their
           classes are the previous `ghost` and `link` variants verbatim, so
           neither changed visually.

           Both take the 34px box so a bare `<Button preset='p'>` matches what
           the old default size gave it; call sites wanting another box override
           it in `className`.
           ------------------------------------------------------------------ */

        // P — chromeless. No fill, no border, no shadow; the label moves on
        // hover.
        p: cn(TEXT_MD, BOX_MD, CHROMELESS),

        // R (6914:299415, "Reset Changes") — P's colours at a 22px box with a
        // 12px label and 12px icons, so it sits inside a form's chrome rather
        // than reading as a page-level action.
        //
        // Its type is 12/14, which no `text-body-*` utility matches (small is
        // 12/16, caption 12/22), so the ramp is spelled out. Padding plus that
        // 14px line is exactly the 22px Figma draws.
        //
        // Figma names the second state "Variant2" rather than "Hover" as every
        // other frame does; treated as the hover state for consistency. Worth
        // a designer's confirmation.
        r: cn(
          CHROMELESS,
          "text-[12px] leading-3.5 font-normal",
          "h-5.5 gap-1.25 rounded-[4px] p-1",
          "[&_svg]:size-3",
        ),

        // Q — a text link.
        q: cn(
          TEXT_MD,
          BOX_MD,
          "text-primary-3 underline-offset-4 shadow-none enabled:hover:underline",
        ),

        // S (3733:288898) — Figma's Quick_Range. Its two states are Default and
        // Selected rather than Default and Hover, so the selected look lives in
        // this one preset rather than in a second one the caller switches to:
        // `aria-pressed` is the attribute that already marks a toggle button as
        // on, so the styling follows the accessibility instead of duplicating
        // it in a prop.
        //
        //     <Button preset='s' aria-pressed={isActive}>This Week</Button>
        //
        // Figma gives the selected state no hover, so the label pins to
        // Primary/2 rather than lightening the way D and L do.
        s: cn(
          OUTLINED,
          TEXT_MD,
          BOX_QUICK,
          LABEL_NEUTRAL,
          "aria-pressed:text-primary-2",
        ),
      },
    },
    defaultVariants: {
      // Matches what the removed `variant: 'default'` + `size: 'default'` pair
      // produced, so a bare `buttonVariants()` still yields the filled action.
      preset: "b",
    },
  },
);
