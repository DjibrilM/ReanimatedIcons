# reanimated-icons

467 kinetic SVG motion icons (`reanimated-icons` / `reanimated-icons/motions`) and 77 two-state transition pairs (`reanimated-icons/pairs`), built as self-contained React components with zero runtime dependencies.

## Install

```bash
pnpm add reanimated-icons
```

## Usage

```tsx
import { useRef } from "react";
import { LikeSupport5, type MotionIconHandle } from "reanimated-icons";
import "reanimated-icons/styles.css";

export function Example() {
  const iconRef = useRef<MotionIconHandle>(null);

  return (
    <button onClick={() => iconRef.current?.toggle()}>
      <LikeSupport5 ref={iconRef} size={28} color="#EE3B41" />
    </button>
  );
}
```

## Development

```bash
pnpm typecheck
pnpm lint
pnpm build
pnpm storybook
```
