# Segmented Control

An accessible, animated segmented control for React, built with TypeScript and styled-components.

![Segmented Control demo](docs/preview.png)

## Features

- **One animated thumb.** Options stay in place; a single highlight slides to the selected segment.
- **Layout-aware.** The thumb follows font loading, resizing and label changes via `ResizeObserver`.
- **Smooth across remounts.** With `persistKey` the thumb starts from its previous position when the control is remounted (for example, tabs that switch routes) and slides instead of jumping.
- **Accessible.** `tablist` / `tab` roles, `aria-selected`, roving `tabIndex`, arrow-key navigation with wrap-around, visible `:focus-visible` outline, `prefers-reduced-motion` support.
- **Type-safe.** Generic over the item type: `activeKey` and `onChange` are inferred from `items`.
- **Themeable.** Colors come from CSS custom properties with sensible defaults.
- **Cheap to animate.** Thumb geometry is passed through inline style (`.attrs`), so styled-components does not generate a new class for every position.

## Usage

```tsx
import { useState } from 'react';
import { SegmentedControl } from './components/segmented-control';

const PERIODS = ['Day', 'Week', 'Month', 'Year'] as const;

export const PeriodPicker = () => {
  const [period, setPeriod] = useState<(typeof PERIODS)[number]>('Week');

  return (
    <SegmentedControl items={PERIODS} activeKey={period} onChange={setPeriod} aria-label="Period" />
  );
};
```

### Props

| Prop          | Type                     | Default    | Description                                                                                               |
| ------------- | ------------------------ | ---------- | --------------------------------------------------------------------------------------------------------- |
| `items`       | `readonly T[]`           | —          | Segment keys (`string` or `number`).                                                                      |
| `activeKey`   | `T`                      | —          | Selected key.                                                                                             |
| `onChange`    | `(key: T) => void`       | —          | Called with the newly selected key. Not called when the selected segment is clicked again.                |
| `renderLabel` | `(item: T) => ReactNode` | `item`     | Custom label renderer.                                                                                    |
| `persistKey`  | `string`                 | —          | Remembers the thumb position between remounts.                                                            |
| `size`        | `'medium' \| 'small'`    | `'medium'` | `medium` (36px): content-sized segments. `small` (24px): equal segments, never narrower than their label. |
| `aria-label`  | `string`                 | —          | Accessible name of the tablist.                                                                           |

### Theming

```css
.my-panel {
  --segmented-track: #1f2937;
  --segmented-thumb: #374151;
  --segmented-text: #f9fafb;
  --segmented-focus: #60a5fa;
}
```

## Scripts

```bash
npm install
npm run dev        # demo page
npm test           # Vitest + Testing Library
npm run typecheck  # strict TypeScript
npm run build      # production build
npm run format     # Prettier
```

## Stack

React 19 · TypeScript (strict, `noUncheckedIndexedAccess`) · styled-components 6 · Vite · Vitest · Testing Library
