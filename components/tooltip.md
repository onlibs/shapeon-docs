# Tooltip

A short hint on hover and focus.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Tooltip } from '@shapeon/react/tooltip'

export function CopyLink() {
  return (
    <div className="row">
      <Tooltip as={Button} content="Copies the address of this page">
        Copy link
      </Tooltip>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Tooltip } from '@shapeon/vue/tooltip'
</script>

<template>
  <div class="row">
    <Tooltip :as="Button" content="Copies the address of this page">Copy link</Tooltip>
  </div>
</template>
```

## When to use

Use `Tooltip` for a short, plain-text hint about a control that people can live without. It is not shown on touch screens, so never put anything there that the user needs. For a longer text, or links and buttons, use a [Dialog](https://shapeon.onlibs.dev/components/dialog).

## Examples

### Try the options

Choose where the hint stands and how soon it comes and goes, and copy the code: only what differs from the defaults is written. On keyboard focus it opens at once, whatever the delay.

### The simple form

The simple `Tooltip` is the element itself: `as={Button}` makes the button the trigger, with no extra element around it. `content` is the hint.

### An icon-only button

A tooltip is not a name. An icon-only button needs `aria-label` too:

```tsx [React]
<Tooltip as={Button} aria-label="Delete" content="Delete">
  <TrashIcon />
</Tooltip>
```

```vue [Vue]
<Tooltip :as="Button" aria-label="Delete" content="Delete">
  <TrashIcon />
</Tooltip>
```

### Timing and place

`openDelay` and `closeDelay` set the waits, and `placement` and `offset` the place next to the trigger. It flips when there is no room.

## Accessibility

| Key | Does |
|---|---|
| Tab | Focusing the trigger shows the hint. |
| Esc | Hides it. |

The hint is a `tooltip` that describes its trigger (`aria-describedby`), so screen readers read it after the trigger's name.

## Styling

| Part | Element | States |
|---|---|---|
| `tooltip-trigger` | the element you give | |
| `tooltip-positioner` | `<div>` | |
| `tooltip-content` | `<div>` | `data-state="open"` / `"closed"`, `data-placement`, `data-side` |

## API

### Tooltip

React:

A whole tooltip in one element. Written as its trigger: `children`, `as` and every other attribute are those of the button. A button with only an icon still needs an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `content` (required) | `ReactNode` | The hint. Without it there is no tooltip. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `placement` | `Placement` | Default `top`. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `openDelay` | `number` | Milliseconds before it opens under the pointer. At once on keyboard focus. Default 400. |
| `closeDelay` | `number` | Milliseconds before it closes. Default 150. |
| `api` | `UseTooltipReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TooltipRoot

React:

Holds the state. Renders no element.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `placement` | `Placement` | Default `top`. |
| `openDelay` | `number` | Milliseconds before it opens under the pointer. At once on keyboard focus. Default 400. |
| `closeDelay` | `number` | Milliseconds before it closes. Default 150. |
| `disabled` | `boolean` | Never opens. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseTooltipReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Not in Vue.

### TooltipTrigger

React:

The element that has the hint. `as={Button}` draws it as your button.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TooltipContent

React:

The hint. On the page only while it is open. Plain text: nothing in it can have focus.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useTooltip

React:

The tooltip without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the tooltip shows. |
| `setOpen` (required) | `(open: boolean) => void` | Shows or hides the tooltip. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |

Vue:

The tooltip without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the tooltip shows. |
| `setOpen` (required) | `(open: boolean) => void` | Shows or hides the tooltip. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
