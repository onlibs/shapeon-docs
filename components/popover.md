# Popover

A panel next to a button, with things to read or to use.

React:

```tsx
import { Checkbox } from '@shapeon/react/checkbox'
import { Popover, PopoverClose } from '@shapeon/react/popover'

export function Filters() {
  return (
    <Popover trigger="Filters" title="Filters" description="Show only these orders.">
      <Checkbox defaultChecked>Paid</Checkbox>
      <Checkbox>Shipped</Checkbox>
      <PopoverClose>Apply</PopoverClose>
    </Popover>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Checkbox } from '@shapeon/vue/checkbox'
import { Popover, PopoverClose } from '@shapeon/vue/popover'
</script>

<template>
  <Popover trigger="Filters" title="Filters" description="Show only these orders.">
    <Checkbox default-checked>Paid</Checkbox>
    <Checkbox>Shipped</Checkbox>
    <PopoverClose>Apply</PopoverClose>
  </Popover>
</template>
```

## When to use

Use `Popover` for a few controls or a short text that belong to one button: filters, a share link, the details of a row. The page stays usable around it. For plain text on hover, use a [Tooltip](https://shapeon.onlibs.dev/components/tooltip); for a list of actions, a [Menu](https://shapeon.onlibs.dev/components/menu); for a task that needs the whole attention, a [Dialog](https://shapeon.onlibs.dev/components/dialog).

## Examples

### Try the options

Choose where it opens and what closes it, and copy the code: only what differs from the defaults is written. The button inside closes it also when nothing else does.

### Opening from code

`trigger` gives the popover its own button. Leave it out, put a `PopoverTrigger` where you need it, and open it from your state with `open` and `onOpenChange` (`v-model:open` in Vue):

```tsx [React]
<PopoverRoot open={open} onOpenChange={setOpen}>
  <PopoverTrigger as={Button}>Share</PopoverTrigger>
  <PopoverContent aria-label="Share">
    <a href={link}>Open the link</a>
  </PopoverContent>
</PopoverRoot>
```

```vue [Vue]
<PopoverRoot v-model:open="open">
  <PopoverTrigger :as="Button">Share</PopoverTrigger>
  <PopoverContent aria-label="Share">
    <a :href="link">Open the link</a>
  </PopoverContent>
</PopoverRoot>
```

`PopoverClose` closes it. Its words name it for screen readers; a button with only an icon needs an `aria-label`.

### Place

`placement` and `offset` set where it stands next to the trigger. It flips when there is no room. In the kit its height stays within the screen, and the content scrolls.

### Focus

Focus goes to the first element inside that can take it, or to `initialFocus`. When it closes it goes back to the trigger, or to `finalFocus`; but a click on a field or a button outside, or Tab out of the panel, leaves it where the user put it. The panel is rendered at the end of `<body>`, but Tab keeps the order of the page: from the trigger into the panel, and from its last element to what follows the trigger. Focus leaving the panel closes it.

### Modal

`modal` keeps focus inside, stops the page from scrolling and hides the rest from screen readers until it closes, like a dialog next to its button.

### With a tooltip

The trigger can have a hint too: `<Tooltip as={PopoverTrigger} content="…">`.

## Accessibility

| Key | Does |
|---|---|
| Enter, Space | On the trigger: opens or closes the popover. |
| Tab, Shift + Tab | Moves through the panel, then on to the page. With `modal`, focus stays inside. |
| Esc | Closes it (unless `closeOnEscape={false}`). |

The trigger has `aria-haspopup="dialog"` and `aria-expanded`. The content is a `dialog` named by its title and described by its description; without a title, give it an `aria-label`.

## Styling

| Part | Element | States |
|---|---|---|
| `popover-trigger` | `<button>` | `data-state="open"` / `"closed"`, `data-placement`, `data-side` |
| `popover-positioner` | `<div>` | |
| `popover-content` | `<div>` | `data-state`, `data-placement`, `data-side` |
| `popover-title` | `<h2>` | |
| `popover-description` | `<p>` | |
| `popover-close` | `<button>` | |

A closing popover keeps `data-state="closed"` until its CSS animation ends, so it can fade out. Its height is limited by `--shapeon-available-height`, the room left on the screen.

## API

### Popover

React:

A whole popover in one element. Other attributes, such as `className`, go to the panel. Without a `title`, give it an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `placement` | `Placement` | Default `bottom`. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave it. Default false. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the trigger. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UsePopoverReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `trigger` | `ReactNode` | Content of the button that opens the popover. Leave it out to open with `open`. |
| `title` | `ReactNode` | The heading of the panel; it names the panel for screen readers. |
| `description` | `ReactNode` | The text under the title; screen readers read it when the panel opens. |

Vue:

Not in Vue.

### PopoverRoot

React:

Holds the state. Renders no element.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `placement` | `Placement` | Default `bottom`. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave it. Default false. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the trigger. |
| `open` | `boolean` | Whether it is open. Set it together with `onOpenChange` to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `offset` | `number` | Space between the trigger and the popup, in pixels. Default 8. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UsePopoverReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Not in Vue.

### PopoverTrigger

React:

Opens and closes the popover. `as={Button}` draws it as your button.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PopoverContent

React:

The panel. On the page only while the popover is open.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PopoverTitle

React:

The name of the panel for screen readers. Without it, give `PopoverContent` an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PopoverDescription

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PopoverClose

React:

Closes the popover. `event.preventDefault()` in its click handler keeps it open. A button with only an icon needs an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### usePopover

React:

The popover without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the popover is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the popover. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getTitleProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your description element. |
| `getCloseProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your close element. |

Vue:

The popover without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the popover is open. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the popover. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getTitleProps` (required) | `() => HTMLAttributes` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes` | Attributes for your description element. |
| `getCloseProps` (required) | `() => HTMLAttributes` | Attributes for your close element. |
