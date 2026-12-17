export type IconAnimationPreset =
  | "swap-vertical"
  | "swap-horizontal"
  | "inner-down"
  | "inner-up"
  | "inner-left"
  | "inner-right"
  | "inner-diag-up"
  | "spin-refresh"
  | "chart-bars"
  | "dots-wave"
  | "lines-type"
  | "snake-wave"
  | "home-door"
  | "water-fill"
  | "envelope"
  | "bell"
  | "pin-sparkle"
  | "gear-spin"
  | "lock-snap"
  | "key-turn"
  | "scan-laser"
  | "eye-blink"
  | "alarm-clock"
  | "compass-spin"
  | "battery-charge"
  | "inner-pop"
  | "inner-spin-pop"
  | "shutter-snap"
  | "rocket-launch"
  | "users-split"
  | "wallet"
  | "coin-flip"
  | "search-lens"
  | "seal-pop"
  | "heart-beat"
  | "thumb-up"
  | "thumb-down"
  | "star-twinkle"
  | "shield-pulse"
  | "media-bounce"
  | "shop-bag"
  | "cart-roll"
  | "call-ring"
  | "doc-flip"
  | "text-type"
  | "menu-morph"
  | "play-press"
  | "pause-bars"
  | "fast-forward"
  | "rewind-back"
  | "equalizer-bars"
  | "music-bob"
  | "mic-pulse"
  | "volume-wave"
  | "mute-shake"
  | "woofer-bass"
  | "italic-lean"
  | "loupe-plus-spin"
  | "gift-unwrap"
  | "check-draw"
  | "wifi-signal"
  | "pin-plus-spin"
  | "pin-x-spin"
  | "pin-check"
  | "pin-minus"
  | "globe-spin"
  | "map-unfold"
  | "pie-wedge"
  | "question-tilt"
  | "slash-strike"
  | "dollar-write"
  | "percent-write"
  | "card-swipe"
  | "ticket-tear"
  | "love-bubble"
  | "user-plus-spin"
  | "user-x-spin"
  | "user-check"
  | "user-minus"
  | "stroke-draw"
  | "face-scan-smile"
  | "face-scan-frown"
  | "sunrise-mountain"
  | "head-shake"
  | "phone-rung-shake"
  | "fire-burn";

export interface AnimationPresetMeta {
  id: IconAnimationPreset;
  label: string;
  description: string;
  usesWaterDrain?: boolean;
  usesSideDrain?: boolean;
  usesScanDrain?: boolean;
  usesSlashDrain?: boolean;
  hasSparkles?: boolean;
  hasRingBubbles?: boolean;
  hasSlashLine?: boolean;
  hasDollarWrite?: boolean;
  hasLoveSparkles?: boolean;
  hasBadgePart?: boolean;
  hasScanBeam?: boolean;
  hasStrokeDraw?: boolean;
  hasVoiceWaves?: boolean;
  hasPadlockSplit?: boolean;
  /** Uses SVG <mask> decomposition so inner cutouts animate inside a steady container */
  usesMaskParts?: boolean;
}

export const ANIMATION_PRESETS: AnimationPresetMeta[] = [
  {
    id: "swap-vertical",
    label: "Swap Vertical",
    description: "Left arrow drops from top while right arrow rises from bottom",
    usesMaskParts: true,
  },
  {
    id: "swap-horizontal",
    label: "Swap Horizontal",
    description: "Top and bottom arrows glide past each other in opposite directions",
    usesMaskParts: true,
  },
  {
    id: "inner-down",
    label: "Arrow Drop",
    description: "Inner arrow drops downward cleanly while its container stays steady",
    usesMaskParts: true,
  },
  {
    id: "inner-up",
    label: "Arrow Lift",
    description: "Inner arrow rises upward cleanly inside its container",
    usesMaskParts: true,
  },
  {
    id: "inner-left",
    label: "Arrow Left",
    description: "Inner arrow glides left with crisp recoil",
    usesMaskParts: true,
  },
  {
    id: "inner-right",
    label: "Arrow Right",
    description: "Inner arrow glides right with crisp recoil",
    usesMaskParts: true,
  },
  {
    id: "inner-diag-up",
    label: "Launch External",
    description: "Arrow shoots diagonally top-right out of the frame",
    usesMaskParts: true,
  },
  {
    id: "spin-refresh",
    label: "Spin Refresh",
    description: "Crisp 360° rotational sync",
  },
  {
    id: "chart-bars",
    label: "Chart Bars",
    description: "Each bar inside the chart grows upward from its baseline in sequence",
    usesMaskParts: true,
  },
  {
    id: "dots-wave",
    label: "Typing Dots",
    description: "Inner dots hop in a staggered typing wave inside the bubble",
    usesMaskParts: true,
  },
  {
    id: "lines-type",
    label: "Text Write",
    description: "Document and message lines write in left-to-right staggered",
    usesMaskParts: true,
  },
  {
    id: "snake-wave",
    label: "Snake + Water",
    description: "Bubble fills with water while the inner wavy line slithers across like a snake",
    usesWaterDrain: true,
    usesMaskParts: true,
  },
  {
    id: "home-door",
    label: "Home Door",
    description: "Bottom-to-top liquid fill with base sway and hinged door swing",
    usesWaterDrain: true,
  },
  {
    id: "water-fill",
    label: "Water Fill",
    description: "Sloshing liquid wave rises from bottom to top while draining outline",
    usesWaterDrain: true,
  },
  {
    id: "envelope",
    label: "Envelope Flap",
    description: "Flap swings wide open with body counter-breath, then snaps shut",
  },
  {
    id: "bell",
    label: "Bell Ring",
    description: "Bell dome swings on its crown while the clapper lags behind",
  },
  {
    id: "pin-sparkle",
    label: "Pin Sparkle",
    description: "Pin drops into place as three 4-point sparkles expand outward",
    hasSparkles: true,
  },
  {
    id: "gear-spin",
    label: "Gear Spin",
    description: "Mechanical 60° cog rotation",
  },
  {
    id: "lock-snap",
    label: "Padlock Snap",
    description: "Top metal shackle pops up, tilts open, and clunks firmly shut into the padlock body",
    hasPadlockSplit: true,
  },
  {
    id: "key-turn",
    label: "Key Turn",
    description: "Inner key rotates to unlock inside the steady badge",
    usesMaskParts: true,
  },
  {
    id: "scan-laser",
    label: "Scanner Sweep",
    description: "Corner brackets lock on while a clean top-to-bottom laser sweep reveals the icon",
    usesScanDrain: true,
  },
  {
    id: "eye-blink",
    label: "Eye Blink",
    description: "Natural vertical eyelid blink with crisp reopen",
  },
  {
    id: "alarm-clock",
    label: "Alarm Ring",
    description: "Alarm clock rings while the inner clock hand sweeps",
    usesMaskParts: true,
  },
  {
    id: "compass-spin",
    label: "Compass Needle",
    description: "Inner compass needle swings and settles on North",
    usesMaskParts: true,
  },
  {
    id: "battery-charge",
    label: "Battery Charge",
    description: "Inner charge bars illuminate sequentially left-to-right",
    usesMaskParts: true,
  },
  {
    id: "inner-pop",
    label: "Symbol Bounce",
    description: "Inner exclamation, info, or question mark bounces inside its badge",
    usesMaskParts: true,
  },
  {
    id: "inner-spin-pop",
    label: "Plus / Close Spin",
    description: "Inner + or × twists 90° cleanly into place inside its badge",
    usesMaskParts: true,
  },
  {
    id: "shutter-snap",
    label: "Camera Shutter",
    description: "Inner lens aperture contracts and snaps open",
    usesMaskParts: true,
  },
  {
    id: "rocket-launch",
    label: "Jet Propeller",
    description: "Side-to-side fill sweep with jet rumble, diagonal thrust, and staggered exhaust blasts",
    usesSideDrain: true,
  },
  {
    id: "users-split",
    label: "People Split",
    description: "Foreground and background figures part and reconvene",
  },
  {
    id: "wallet",
    label: "Wallet Clasp",
    description: "Top flap lifts while the side clasp clicks into place",
  },
  {
    id: "coin-flip",
    label: "Coin Flip",
    description: "Crisp horizontal coin spin",
  },
  {
    id: "search-lens",
    label: "Lens Zoom",
    description: "Magnifying lens pops forward while the handle nudges",
  },
  {
    id: "seal-pop",
    label: "Verified Seal",
    description: "Elastic verification badge pop with spring settle",
  },
  {
    id: "heart-beat",
    label: "Flying Love Sparkles",
    description: "Warm double lub-dub heartbeat with floating mini-hearts and sparkles",
    hasLoveSparkles: true,
  },
  {
    id: "thumb-up",
    label: "Thumb Up",
    description: "Proud upward wrist tilt and bounce with celebratory sparkles",
    hasSparkles: true,
  },
  {
    id: "thumb-down",
    label: "Thumb Down",
    description: "Bottom-to-top liquid fill paired with a downward tilt and shake",
    usesWaterDrain: true,
  },
  {
    id: "star-twinkle",
    label: "Star Twinkle",
    description: "Playful twist and radiant scale pop",
  },
  {
    id: "shield-pulse",
    label: "Shield Guard",
    description: "Crisp protective fortification scale",
  },
  {
    id: "media-bounce",
    label: "Media Bounce",
    description: "Expressive playback squash-and-stretch",
  },
  {
    id: "shop-bag",
    label: "Bag Sway",
    description: "Top-hinged shopping bag pendulum swing",
  },
  {
    id: "cart-roll",
    label: "Cart Roll",
    description: "Shopping cart rolls in from the left and brakes gently",
  },
  {
    id: "call-ring",
    label: "Phone Ring",
    description: "Handset vibrates while ring waves and bubbles radiate outward",
    hasRingBubbles: true,
  },
  {
    id: "doc-flip",
    label: "Page Lift",
    description: "Clean vertical page lift and settle",
  },
  {
    id: "text-type",
    label: "Nib Write",
    description: "Crisp pen-down writing tap",
  },
  {
    id: "menu-morph",
    label: "Menu Glide",
    description: "Staggered horizontal bar slide",
  },
  {
    id: "play-press",
    label: "Play Press",
    description: "Inner play triangle nudges forward with a tactile click",
    usesMaskParts: true,
  },
  {
    id: "pause-bars",
    label: "Pause Split",
    description: "Left and right pause bars part slightly and snap back",
    usesMaskParts: true,
  },
  {
    id: "fast-forward",
    label: "Fast Forward",
    description: "Double arrows surge forward right with staggered momentum",
  },
  {
    id: "rewind-back",
    label: "Rewind Back",
    description: "Double arrows surge backward left with staggered momentum",
  },
  {
    id: "equalizer-bars",
    label: "Equalizer Wave",
    description: "Audio waveform bars dance vertically like a live visualizer",
    usesMaskParts: true,
  },
  {
    id: "music-bob",
    label: "Music Groove",
    description: "Playful rhythmic bounce and musical tilt",
  },
  {
    id: "mic-pulse",
    label: "Mic Voice Waves",
    description: "Microphone fills with live voice level as symmetric sound waves radiate from both sides",
    usesWaterDrain: true,
    hasVoiceWaves: true,
  },
  {
    id: "volume-wave",
    label: "Volume Radiate",
    description: "Speaker kicks back while sound waves radiate outward",
  },
  {
    id: "mute-shake",
    label: "Mute / Off Shake",
    description: "Crisp horizontal shake for muted, disabled, or missed states",
  },
  {
    id: "woofer-bass",
    label: "Woofer Bass",
    description: "Speaker cone pumps rhythmically with a deep bass thump",
    usesMaskParts: true,
  },
  {
    id: "italic-lean",
    label: "Italic Slant",
    description: "Inner glyph leans forward into a crisp italic slant",
    usesMaskParts: true,
  },
  {
    id: "loupe-plus-spin",
    label: "Loupe + Spin",
    description: "Magnifying glass zooms while the inner + spins 90° cleanly",
    usesMaskParts: true,
  },
  {
    id: "gift-unwrap",
    label: "Gift Unwrap",
    description: "Gift box lid and bow pop open with a playful tilt and settle back",
  },
  {
    id: "check-draw",
    label: "Check Draw",
    description: "Inner checkmark sweeps in left-to-right with a crisp bounce",
    usesMaskParts: true,
  },
  {
    id: "wifi-signal",
    label: "Wi-Fi Radiate",
    description: "Signal dot and arcs radiate upward sequentially from bottom to top",
  },
  {
    id: "pin-plus-spin",
    label: "Pin + Spin",
    description: "Pin drops in while the inner + spins 90° into place",
    usesMaskParts: true,
  },
  {
    id: "pin-x-spin",
    label: "Pin × Twist",
    description: "Pin drops in while the inner × twists and shakes",
    usesMaskParts: true,
  },
  {
    id: "pin-check",
    label: "Pin Check Draw",
    description: "Pin lands while the inner checkmark sweeps cleanly across",
    usesMaskParts: true,
  },
  {
    id: "pin-minus",
    label: "Minus Expand",
    description: "Inner minus bar expands crisply outward from center",
    usesMaskParts: true,
  },
  {
    id: "globe-spin",
    label: "Globe Spin",
    description: "World globe spins and tilts smoothly on its axis",
  },
  {
    id: "map-unfold",
    label: "Map Unfold",
    description: "Three folded map panels open outward like a paper map",
  },
  {
    id: "pie-wedge",
    label: "Pie Wedge Pop",
    description: "Detached chart slice pops diagonally outward and settles",
  },
  {
    id: "question-tilt",
    label: "Curious Tilt",
    description: "Inner question mark tilts curiously and bounces",
    usesMaskParts: true,
  },
  {
    id: "slash-strike",
    label: "Slash Slice",
    description: "Separator line shoots upward from bottom-left, slicing cleanly across the icon as both halves recoil",
    hasSlashLine: true,
  },
  {
    id: "dollar-write",
    label: "Dollar Handwrite",
    description: "Handwrites the S curve, strikes the vertical crossbar down, and gives a cha-ching shake",
    hasDollarWrite: true,
    usesMaskParts: true,
  },
  {
    id: "percent-write",
    label: "Percent Write",
    description: "Top dot, diagonal slash, and bottom dot write sequentially inside the badge",
    usesMaskParts: true,
  },
  {
    id: "card-swipe",
    label: "Card Swipe",
    description: "Credit card glides across with a smooth swipe tilt while inner details reveal",
    usesMaskParts: true,
  },
  {
    id: "ticket-tear",
    label: "Ticket Punch",
    description: "Playful perforation tug and settle for tickets and vouchers",
    usesMaskParts: true,
  },
  {
    id: "love-bubble",
    label: "Love Bubble",
    description: "Inner heart floats smoothly in from the bottom-left tail into the bubble",
    usesMaskParts: true,
  },
  {
    id: "user-plus-spin",
    label: "User + Spin",
    description: "User profile appears while the + badge spins 90° around its center",
    hasBadgePart: true,
  },
  {
    id: "user-x-spin",
    label: "User × Twist",
    description: "User profile appears while the × badge twists into place",
    hasBadgePart: true,
  },
  {
    id: "user-check",
    label: "User Verified",
    description: "User profile appears while the ✓ badge sweeps in",
    hasBadgePart: true,
  },
  {
    id: "user-minus",
    label: "User Remove",
    description: "User profile appears while the − badge expands cleanly",
    hasBadgePart: true,
  },
  {
    id: "stroke-draw",
    label: "Handwrite Draw",
    description: "Draws the icon along its exact stroke path like handwriting",
    hasStrokeDraw: true,
  },
  {
    id: "face-scan-smile",
    label: "Face ID Verified",
    description: "Scan brackets lock on while the smile arc flexes cheerfully",
  },
  {
    id: "face-scan-frown",
    label: "Face ID Reject",
    description: "Scan brackets shake while the frown arc flexes downward",
  },
  {
    id: "sunrise-mountain",
    label: "Sunrise Mountain",
    description: "Sun rises smoothly from behind the mountain peak into the sky",
    usesMaskParts: true,
  },
  {
    id: "head-shake",
    label: "Water + Head Shake",
    description: "Bottom-to-top liquid fill paired with a side-to-side head shake and 3D face parallax",
    usesWaterDrain: true,
    usesMaskParts: true,
  },
  {
    id: "phone-rung-shake",
    label: "Phone Rung Shake",
    description: "Mobile phone frame transitions from outline to solid with a rapid ringing vibration shake",
  },
  {
    id: "fire-burn",
    label: "Fire Burn",
    description: "Flame ignites from the base with organic flicker, dancing inner core, and rising embers",
  },
];

export const PRESET_MAP: Record<IconAnimationPreset, AnimationPresetMeta> =
  Object.fromEntries(ANIMATION_PRESETS.map((p) => [p.id, p])) as Record<
    IconAnimationPreset,
    AnimationPresetMeta
  >;

/**
 * Visually verified, intent-based animations mapped from our icon contact sheets.
 */
const VISUAL_INTENT_MAP: Record<string, IconAnimationPreset> = {
  // ── Arrows (visually verified from arrows_security_time.svg.png) ────────────
  Arrows1: "swap-vertical",
  Arrows2: "swap-vertical",
  Arrows3: "inner-down",
  Arrows4: "inner-up",
  Arrows5: "inner-down",
  Arrows6: "inner-up",
  Arrows7: "inner-left",
  Arrows8: "inner-right",
  Arrows9: "inner-down",
  Arrows10: "inner-up",
  Arrows11: "inner-left",
  Arrows12: "inner-right",
  Arrows13: "inner-down",
  Arrows14: "inner-up",
  Arrows15: "inner-left",
  Arrows16: "inner-right",
  Arrows17: "inner-down",
  Arrows18: "inner-up",
  Arrows19: "inner-left",
  Arrows20: "inner-right",
  Arrows21: "inner-down",
  Arrows22: "inner-up",
  Arrows23: "inner-left",
  Arrows24: "inner-right",
  Arrows25: "inner-down",
  Arrows26: "inner-up",
  Arrows27: "inner-left",
  Arrows28: "inner-right",
  Arrows29: "inner-down",
  Arrows30: "inner-up",
  Arrows31: "inner-left",
  Arrows32: "inner-right",
  Arrows33: "inner-right",
  Arrows34: "inner-right",
  Arrows35: "spin-refresh",
  Arrows36: "spin-refresh",
  Arrows37: "spin-refresh",
  Arrows38: "spin-refresh",
  Arrows39: "stroke-draw",
  Arrows40: "stroke-draw",
  Arrows41: "swap-horizontal",
  Arrows42: "swap-vertical",
  Arrows43: "inner-diag-up",

  // ── Security (visually verified) ────────────────────────────────────────────
  Security1: "key-turn",
  Security2: "key-turn",
  Security3: "key-turn",
  Security4: "key-turn",
  Security5: "key-turn",
  Security6: "key-turn",
  Security7: "lock-snap",
  Security8: "lock-snap",
  Security9: "lock-snap",
  Security10: "lock-snap",
  Security11: "lock-snap",
  Security12: "lock-snap",
  Security13: "water-fill",
  Security14: "inner-spin-pop",
  Security15: "star-twinkle",
  Security16: "inner-spin-pop",
  Security17: "check-draw",
  Security18: "inner-pop",
  Security19: "scan-laser",
  Security20: "scan-laser",
  Security21: "dots-wave",
  Security22: "dots-wave",
  Security23: "dots-wave",
  Security24: "dots-wave",
  Security25: "scan-laser",
  Security26: "shutter-snap",
  Security27: "shutter-snap",
  Security28: "shutter-snap",
  Security29: "face-scan-smile",
  Security30: "face-scan-frown",
  Security31: "scan-laser",
  Security32: "scan-laser",
  Security33: "scan-laser",
  Security34: "eye-blink",
  Security35: "slash-strike",

  // ── Time (visually verified) ────────────────────────────────────────────────
  Time1: "doc-flip",
  Time2: "doc-flip",
  Time3: "doc-flip",
  Time4: "dots-wave",
  Time5: "alarm-clock",
  Time6: "alarm-clock",
  Time7: "alarm-clock",
  Time8: "alarm-clock",
  Time9: "alarm-clock",
  Time10: "alarm-clock",

  // ── Essential (visually verified from essential.svg.png) ────────────────────
  Essential1: "chart-bars",
  Essential2: "rocket-launch",
  Essential3: "rocket-launch",
  Essential4: "rocket-launch",
  Essential5: "rocket-launch",
  Essential6: "rocket-launch",
  Essential7: "gear-spin",
  Essential8: "home-door",
  Essential9: "home-door",
  Essential10: "home-door",
  Essential11: "home-door",
  Essential12: "bell",
  Essential13: "bell",
  Essential14: "bell",
  Essential15: "bell",
  Essential16: "search-lens",
  Essential17: "loupe-plus-spin",
  Essential18: "search-lens",
  Essential19: "search-lens",
  Essential20: "water-fill",
  Essential21: "water-fill",
  Essential22: "water-fill",
  Essential24: "seal-pop",
  Essential31: "compass-spin",
  Essential32: "compass-spin",
  Essential33: "pie-wedge",
  Essential34: "battery-charge",
  Essential35: "battery-charge",
  Essential36: "battery-charge",
  Essential37: "battery-charge",
  Essential38: "check-draw",
  Essential39: "check-draw",
  Essential40: "mute-shake",
  Essential41: "inner-pop",
  Essential42: "inner-pop",
  Essential43: "inner-pop",
  Essential44: "inner-pop",
  Essential45: "media-bounce",
  Essential46: "shutter-snap",
  Essential47: "inner-spin-pop",
  Essential48: "inner-spin-pop",
  Essential49: "pin-minus",
  Essential50: "inner-spin-pop",
  Essential51: "inner-spin-pop",
  Essential52: "pin-minus",
  Essential53: "dots-wave",
  Essential54: "dots-wave",
  Essential55: "question-tilt",
  Essential56: "snake-wave",
  Essential57: "snake-wave",
  Essential58: "snake-wave",
  Essential59: "snake-wave",
  Essential60: "menu-morph",
  Essential61: "water-fill",
  Essential62: "water-fill",
  Essential63: "chart-bars",
  Essential64: "menu-morph",
  Essential65: "gift-unwrap",
  Essential66: "gift-unwrap",
  Essential67: "wifi-signal",
  Essential68: "swap-horizontal",
  Essential69: "gear-spin",
  Essential70: "dots-wave",
  Essential71: "inner-down",
  Essential72: "inner-up",
  Essential73: "inner-up",
  Essential74: "inner-spin-pop",
  Essential75: "inner-pop",
  Essential76: "shutter-snap",
  Essential77: "shutter-snap",
  Essential82: "inner-spin-pop",
  Essential87: "inner-pop",
  Essential91: "seal-pop",
  Essential92: "star-twinkle",
  Essential93: "gear-spin",
  Essential94: "inner-up",
  Essential96: "water-fill",
  Essential97: "gear-spin",
  Essential102: "star-twinkle",
  Essential103: "star-twinkle",

  // ── Messages (visually verified) ────────────────────────────────────────────
  Messages1: "dots-wave",
  Messages2: "dots-wave",
  Messages9: "dots-wave",
  Messages10: "dots-wave",
  Messages16: "snake-wave",
  Messages19: "dots-wave",
  Messages20: "dots-wave",
  Messages24: "dots-wave",
  Messages26: "dots-wave",
  Messages31: "dots-wave",
  Messages33: "envelope",
  Messages34: "envelope",
  Messages35: "envelope",
  Messages36: "envelope",
  Messages37: "envelope",
  Messages38: "envelope",

  // ── Money & Shop (visually verified) ────────────────────────────────────────
  Money1: "ticket-tear",
  Money2: "ticket-tear",
  Money3: "star-twinkle",
  Money4: "ticket-tear",
  Money5: "star-twinkle",
  Money6: "percent-write",
  Money7: "wallet",
  Money8: "card-swipe",
  Money9: "card-swipe",
  Money10: "dollar-write",
  Money11: "dollar-write",
  Money12: "percent-write",
  Money13: "percent-write",
  Money14: "percent-write",
  Money15: "percent-write",
  Money16: "percent-write",
  Shop11: "cart-roll",
  Shop12: "cart-roll",

  // ── LikeSupport (visually verified) ─────────────────────────────────────────
  LikeSupport1: "thumb-up",
  LikeSupport2: "thumb-down",
  LikeSupport3: "star-twinkle",
  LikeSupport4: "star-twinkle",
  LikeSupport5: "heart-beat",
  LikeSupport6: "heart-beat",
  LikeSupport7: "heart-beat",
  LikeSupport8: "love-bubble",
  LikeSupport9: "love-bubble",
  LikeSupport10: "love-bubble",
  LikeSupport11: "heart-beat",
  LikeSupport12: "inner-pop",
  LikeSupport13: "head-shake",
  LikeSupport14: "head-shake",

  // ── FilesContent (visually verified) ────────────────────────────────────────
  FilesContent43: "inner-spin-pop",
  FilesContent44: "inner-spin-pop",
  FilesContent45: "inner-down",
  FilesContent46: "inner-up",
  FilesContent51: "inner-spin-pop",
  FilesContent52: "inner-down",
  FilesContent53: "inner-up",
  FilesContent57: "inner-spin-pop",
  FilesContent64: "inner-spin-pop",
  FilesContent65: "inner-spin-pop",
  FilesContent66: "inner-down",
  FilesContent67: "inner-up",
  FilesContent73: "inner-spin-pop",
  FilesContent74: "inner-spin-pop",
  FilesContent76: "text-type",
  FilesContent77: "text-type",

  // ── Location (visually verified: each of the 7 icons has its own motion) ────
  Location1: "pin-sparkle",
  Location2: "pin-x-spin",
  Location3: "pin-check",
  Location4: "pin-minus",
  Location5: "pin-plus-spin",
  Location6: "globe-spin",
  Location7: "map-unfold",

  // ── Users (water fill for framed/single fills, spinning badges, split for groups) ──
  Users1: "water-fill",
  Users2: "user-plus-spin",
  Users3: "user-minus",
  Users4: "user-x-spin",
  Users5: "user-plus-spin",
  Users6: "user-minus",
  Users7: "user-x-spin",
  Users8: "user-check",
  Users9: "users-split",
  Users10: "users-split",
  Users11: "users-split",
  Users12: "water-fill",
  Users13: "water-fill",
  Users14: "water-fill",
  Users15: "water-fill",
  Users16: "water-fill",
  Users17: "water-fill",
  Users18: "water-fill",
  Users19: "water-fill",

  // ── Menu (visually verified) ────────────────────────────────────────────────
  Menu11: "dots-wave",

  // ── Call (visually verified from multimedia_call_text.svg.png) ──────────────
  Call1: "call-ring",
  Call2: "call-ring",
  Call3: "call-ring",
  Call4: "mute-shake",
  Call5: "slash-strike",
  Phone: "phone-rung-shake",
  Fire: "fire-burn",

  // ── Multimedia (visually verified from multimedia_call_text.svg.png) ────────
  Multimedia1: "shutter-snap",
  Multimedia2: "shutter-snap",
  Multimedia3: "shutter-snap",
  Multimedia4: "shutter-snap",
  Multimedia5: "text-type",
  Multimedia6: "gear-spin",
  Multimedia7: "play-press",
  Multimedia8: "media-bounce",
  Multimedia9: "slash-strike",
  Multimedia10: "sunrise-mountain",
  Multimedia11: "sunrise-mountain",
  Multimedia12: "equalizer-bars",
  Multimedia13: "equalizer-bars",
  Multimedia14: "play-press",
  Multimedia15: "play-press",
  Multimedia16: "fast-forward",
  Multimedia17: "rewind-back",
  Multimedia18: "inner-left",
  Multimedia19: "inner-right",
  Multimedia20: "shutter-snap",
  Multimedia21: "shutter-snap",
  Multimedia22: "shutter-snap",
  Multimedia23: "play-press",
  Multimedia24: "pause-bars",
  Multimedia25: "pause-bars",
  Multimedia26: "pause-bars",
  Multimedia27: "shutter-snap",
  Multimedia28: "music-bob",
  Multimedia29: "music-bob",
  Multimedia30: "shutter-snap",
  Multimedia31: "shutter-snap",
  Multimedia32: "slash-strike",
  Multimedia33: "slash-strike",
  Multimedia34: "music-bob",
  Multimedia35: "music-bob",
  Multimedia36: "music-bob",
  Multimedia37: "equalizer-bars",
  Multimedia38: "equalizer-bars",
  Multimedia39: "spin-refresh",
  Multimedia40: "spin-refresh",
  Multimedia41: "spin-refresh",
  Multimedia42: "spin-refresh",
  Multimedia43: "spin-refresh",
  Multimedia44: "spin-refresh",
  Multimedia45: "spin-refresh",
  Multimedia46: "spin-refresh",
  Multimedia47: "spin-refresh",
  Multimedia48: "swap-horizontal",
  Multimedia49: "swap-horizontal",
  Multimedia50: "equalizer-bars",
  Multimedia51: "equalizer-bars",
  Multimedia52: "equalizer-bars",
  Multimedia53: "mic-pulse",
  Multimedia54: "mic-pulse",
  Multimedia55: "slash-strike",
  Multimedia56: "mic-pulse",
  Multimedia57: "mic-pulse",
  Multimedia58: "mic-pulse",
  Multimedia59: "volume-wave",
  Multimedia60: "volume-wave",
  Multimedia61: "volume-wave",
  Multimedia62: "volume-wave",
  Multimedia63: "mute-shake",
  Multimedia64: "slash-strike",
  Multimedia65: "slash-strike",
  Multimedia66: "woofer-bass",
  Multimedia67: "woofer-bass",

  // ── TextEditor (visually verified from multimedia_call_text.svg.png) ────────
  TextEditor1: "italic-lean",
  TextEditor2: "inner-pop",
  TextEditor3: "inner-pop",
  TextEditor4: "menu-morph",
  TextEditor5: "menu-morph",
  TextEditor6: "menu-morph",
  TextEditor7: "menu-morph",
  TextEditor8: "menu-morph",
  TextEditor9: "menu-morph",
};

const CATEGORY_DEFAULTS: Record<string, IconAnimationPreset> = {
  Essential: "inner-pop",
  FilesContent: "lines-type",
  Multimedia: "media-bounce",
  Arrows: "inner-right",
  Messages: "lines-type",
  Security: "shield-pulse",
  Users: "users-split",
  Money: "coin-flip",
  LikeSupport: "heart-beat",
  Shop: "shop-bag",
  Menu: "menu-morph",
  Time: "alarm-clock",
  TextEditor: "text-type",
  Location: "pin-sparkle",
  Call: "call-ring",
};

export function getDefaultAnimation(
  codeName: string,
  category: string
): IconAnimationPreset {
  return (
    VISUAL_INTENT_MAP[codeName] ??
    CATEGORY_DEFAULTS[category] ??
    "inner-pop"
  );
}
