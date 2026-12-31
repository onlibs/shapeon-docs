# Progress

How much of a task is done.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Progress } from '@shapeon/react/progress'
import { useState } from 'react'

export function Upload() {
  const [sent, setSent] = useState(1)
  return (
    <div className="stack">
      <Progress label="Upload" value={sent} max={4} valueText="{value} of {max} files" />
      <Progress aria-label="Loading" />
      <div className="row">
        <Button onClick={() => setSent((n) => Math.min(n + 1, 4))}>Send a file</Button>
        <Button onClick={() => setSent(0)}>Start again</Button>
      </div>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Progress } from '@shapeon/vue/progress'
import { ref } from 'vue'

const sent = ref(1)
</script>

<template>
  <div class="stack">
    <Progress label="Upload" :value="sent" :max="4" value-text="{value} of {max} files" />
    <Progress aria-label="Loading" />
    <div class="row">
      <Button @click="sent = Math.min(sent + 1, 4)">Send a file</Button>
      <Button @click="sent = 0">Start again</Button>
    </div>
  </div>
</template>
```

## When to use

Use `Progress` for work that takes more than a moment: an upload, an import, steps of a long task. When nobody knows how much is left, leave out `value`, and it shows that the work runs.

## Examples

### Known and unknown

`value` between `min` and `max` (0 and 100 by default) shows how much is done. Without `value`, or with `null`, the amount is unknown: `data-state="indeterminate"`. The percent is rounded down, so 100% shows only when the work is done.

### The length from CSS

No inline `width` is set. The root has `--shapeon-progress`, a number from 0 to 100, and your CSS draws the bar from it, so your own `width` rule wins without `!important`. A ring can be drawn from the same number.

```css
[data-shapeon~="progress-range"] {
  inline-size: calc(var(--shapeon-progress) * 1%);
}
```

### What screen readers hear

`valueText` is a template: `{value} of {max} files`. It is plain text, not a function, so it works in server components too.

## Accessibility

The root is a `progressbar` named by `label` (which is drawn) or `aria-label`, with `aria-valuenow` and the `valueText`. Without a value it has no `aria-valuenow`, which tells screen readers that the amount is not known.

## Styling

| Part | Element | States |
|---|---|---|
| `progress-root` | `<div>` | `data-state="loading"` / `"complete"` / `"indeterminate"` |
| `progress-label` | `<div>` | `data-state` |
| `progress-track` | `<div>` | `data-state` |
| `progress-range` | `<div>` | `data-state` |
| `progress-value-text` | `<div>` | `data-state` |

## API

### Progress

React:

A whole progress bar in one element.

| Prop | Type | Description |
|---|---|---|
| `value` | `number \| null` | How much is done, from `min` to `max`. `null` or not set: not known, the bar only moves. |
| `min` | `number` | Default 0. |
| `max` | `number` | Default 100. |
| `label` | `string` | The name of the bar, shown by `ProgressLabel`. Without it, give `aria-label`. |
| `valueText` | `string` | The value as text, for screen readers and for `ProgressValueText`. `{percent}`, `{value}` and `{max}` are filled in: `{value} of {max} files`. Default `{percent}%`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ProgressRoot

React:

The bar for screen readers. Without children it shows the label, the track and the value.

| Prop | Type | Description |
|---|---|---|
| `value` | `number \| null` | How much is done, from `min` to `max`. `null` or not set: not known, the bar only moves. |
| `min` | `number` | Default 0. |
| `max` | `number` | Default 100. |
| `label` | `string` | The name of the bar, shown by `ProgressLabel`. Without it, give `aria-label`. |
| `valueText` | `string` | The value as text, for screen readers and for `ProgressValueText`. `{percent}`, `{value}` and `{max}` are filled in: `{value} of {max} files`. Default `{percent}%`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ProgressLabel

React:

The name of the bar. Without children it is `label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ProgressTrack

React:

The whole length of the bar. Without children it holds the range.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ProgressRange

React:

The part that is done. Its size comes from `--shapeon-progress`, a number from 0 to 100.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ProgressValueText

React:

The value as text, `valueText`. Not drawn while the value is not known.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useProgress

React:

The progress bar without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `number \| null` | The value within `min` and `max`; `null` when it is not known. |
| `percent` (required) | `number \| null` | From 0 to 100; `null` when the value is not known. |
| `state` (required) | `ProgressState` | `indeterminate` when the value is not known, `complete` at `max`, `loading` between. |
| `valueText` (required) | `string` | `valueText` with the numbers in it; empty when the value is not known. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | The bar for screen readers. Puts the percent in `--shapeon-progress`, a number from 0 to 100. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getTrackProps` (required) | `() => HTMLAttributes<HTMLElement>` | The whole length of the bar. |
| `getRangeProps` (required) | `() => HTMLAttributes<HTMLElement>` | The part of the track that is done: `inline-size: calc(var(--shapeon-progress) * 1%)`. |
| `getValueTextProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your value-text element. |

Vue:

The progress bar without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `number \| null` | The value within `min` and `max`; `null` when it is not known. |
| `percent` (required) | `number \| null` | From 0 to 100; `null` when the value is not known. |
| `state` (required) | `ProgressState` | `indeterminate` when the value is not known, `complete` at `max`, `loading` between. |
| `valueText` (required) | `string` | `valueText` with the numbers in it; empty when the value is not known. |
| `getRootProps` (required) | `() => HTMLAttributes` | The bar for screen readers. Puts the percent in `--shapeon-progress`, a number from 0 to 100. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getTrackProps` (required) | `() => HTMLAttributes` | The whole length of the bar. |
| `getRangeProps` (required) | `() => HTMLAttributes` | The part of the track that is done: `inline-size: calc(var(--shapeon-progress) * 1%)`. |
| `getValueTextProps` (required) | `() => HTMLAttributes` | Attributes for your value-text element. |
