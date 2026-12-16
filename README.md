<div align="center">
  <img src="./website/src/app/icon.svg" width="140" height="140" alt="reanimated-icons panda logo" />
  <h1>reanimated-icons</h1>
  <p>
    <strong>Zero dependencies</strong> · Self-contained animated SVG React icon components and two-state transition pairs with <code>forwardRef</code> controls and pure CSS keyframes.
  </p>
  <p>
    Import only what you use, load the stylesheet once, and animate via props or refs — with zero runtime dependencies.
  </p>
  <p>
    <strong>Website &amp; Interactive Explorer:</strong>
    <a href="https://reanimated-icons.jibrilm.com/">https://reanimated-icons.jibrilm.com/</a>
  </p>
</div>

---

## 1. Installation

Install `reanimated-icons` using your preferred package manager:

```bash
# pnpm
pnpm add reanimated-icons

# npm
npm install reanimated-icons

# yarn
yarn add reanimated-icons

# bun
bun add reanimated-icons
```

Import `reanimated-icons/styles.css` once in your root layout or entry file:

```tsx
// app/layout.tsx or main.tsx
import "reanimated-icons/styles.css";
```

---

## 2. Basic Usage

Import any icon component from `reanimated-icons` (or `reanimated-icons/motions`) and toggle its `active` prop. When `false`, it renders the outline state; when `true`, it animates into the filled state.

```tsx
import { useState } from "react";
import { Essential11, Essential12, LikeSupport5 } from "reanimated-icons";

export function BottomNav() {
  const [tab, setTab] = useState<"home" | "alerts" | "likes">("home");

  return (
    <nav className="flex gap-4">
      <button onClick={() => setTab("home")}>
        <Essential11 active={tab === "home"} size={24} />
      </button>
      <button onClick={() => setTab("alerts")}>
        <Essential12 active={tab === "alerts"} size={24} />
      </button>
      <button onClick={() => setTab("likes")}>
        <LikeSupport5 active={tab === "likes"} size={24} />
      </button>
    </nav>
  );
}
```

---

## 3. Colors & CSS Variables

Pass custom colors to animate from an initial color (`fromColor`) to a destination color (`toColor`). Both props accept hex codes, RGB values, or your app's CSS variables like `var(--primary)`.

```tsx
import { LikeSupport5 } from "reanimated-icons";

// Pass custom colors to animate from initial -> destination
<LikeSupport5
  active={liked}
  fromColor="#181818"
  toColor="#EE3B41"
  size={28}
/>

// Or bind directly to your theme's CSS variables
<LikeSupport5
  active={liked}
  fromColor="var(--muted-foreground)"
  toColor="var(--primary)"
  size={28}
/>
```

---

## 4. Imperative Ref Controls

Every icon supports `forwardRef` with `play()`, `toggle()`, `reset()`, and `isActive()` / `isToggled()` so you can trigger animations from any event handler without extra React state.

```tsx
import { useRef } from "react";
import { Essential12, type MotionIconHandle } from "reanimated-icons";

export function NotifyButton() {
  const bellRef = useRef<MotionIconHandle>(null);

  return (
    <button
      onClick={() =>
        bellRef.current?.play({
          resetAfterMs: 1200,
          toColor: "#EE3B41",
        })
      }
    >
      <Essential12 ref={bellRef} size={24} />
      <span>Send Alert</span>
    </button>
  );
}
```

---

## 5. Two-State Pairs

Import `AnimatedPairIcon` from `reanimated-icons/pairs` for icons that morph between two settings (e.g. Happy ↔ Sad, Menu ↔ Cross, or Shield Approved ↔ Blocked).

```tsx
import { useRef, useState } from "react";
import {
  AnimatedPairIcon,
  type PairIconHandle,
} from "reanimated-icons/pairs";

export function MoodButton({ pair }) {
  const pairRef = useRef<PairIconHandle>(null);
  const [toggled, setToggled] = useState(false);

  return (
    <button
      onClick={() => {
        setToggled((v) => !v);
        pairRef.current?.toggle();
      }}
    >
      <AnimatedPairIcon
        ref={pairRef}
        pair={pair}
        toggled={toggled}
        fromColor="#181818"
        toColor="var(--primary)"
        size={28}
      />
    </button>
  );
}
```

---

## 6. API Reference

### `MotionIconProps`

| Prop | Type | Default / Description |
| :--- | :--- | :--- |
| `active` | `boolean` | `false` — outline ↔ animated fill |
| `fromColor` | `string` | `var(--ri-from-color, #8E8E93)` — initial/inactive color |
| `toColor` | `string` | `var(--ri-to-color, var(--accent))` — active/destination color |
| `size` | `number` | `24` — width & height in px |
| `replayKey` | `number` | `0` — increment to force-replay |
| `className` | `string` | Merged with `.ri-icon` via `cn()` |

### Ref Handle Methods (`MotionIconHandle` / `PairIconHandle`)

| Method | Signature | Description |
| :--- | :--- | :--- |
| `play(options?)` | `{ active?, resetAfterMs?, fromColor?, toColor? }` | Plays animation on demand with optional auto-reset |
| `toggle(options?)` | `boolean \| PairToggleOptions` | Flips between inactive/active or State A ↔ State B |
| `reset()` | `() => void` | Resets to initial state and clears active timers |
| `isActive()` / `isToggled()` | `() => boolean` | Returns the current imperative state |

---

## Development

In the library workspace (`library/`):

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm storybook
```
