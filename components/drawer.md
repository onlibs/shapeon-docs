# Drawer

A panel that slides in from an edge of the screen.

React:

```tsx
import { Drawer, DrawerClose } from '@shapeon/react/drawer'

export function OrderDetails() {
  return (
    <Drawer trigger="Order 1024" title="Order 1024" description="Paid, not shipped yet.">
      <p>Two items, to be delivered in Tashkent.</p>
      <DrawerClose>Close</DrawerClose>
    </Drawer>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Drawer, DrawerClose } from '@shapeon/vue/drawer'
</script>

<template>
  <Drawer trigger="Order 1024" title="Order 1024" description="Paid, not shipped yet.">
    <p>Two items, to be delivered in Tashkent.</p>
    <DrawerClose>Close</DrawerClose>
  </Drawer>
</template>
```

## When to use

Use `Drawer` for details or a form that belong next to the page: the record of a row in a table, filters, a menu on a small screen. It leaves the page in sight at its side. For a short task in the middle of the screen, use a [Dialog](https://shapeon.onlibs.dev/components/dialog); for a few controls next to a button, a [Popover](https://shapeon.onlibs.dev/components/popover).

## Examples

### Try the options

Choose the edge it comes from and what closes it, and copy the code: only what differs from the defaults is written. The button inside closes it also when nothing else does.

### Side

`side` is the edge it comes from: `end` (the default, at the right of a left-to-right page), `start`, `top` or `bottom`. `start` and `end` follow the direction of the text (`dir`, or that of `<html>`), so they swap places on a right-to-left page. From the `bottom` it is a sheet, as on phones.

### Opening from code

`trigger` gives the drawer its own button. Leave it out and open the drawer with `open` and `onOpenChange` (`v-model:open` in Vue):

```tsx [React]
<Drawer open={open} onOpenChange={setOpen} title={order.name}>
  <OrderForm order={order} />
</Drawer>
```

```vue [Vue]
<Drawer v-model:open="open" :title="order.name">
  <OrderForm :order="order" />
</Drawer>
```

`DrawerClose` closes it; `event.preventDefault()` in its click handler keeps it open. In the parts, `DrawerBackdrop` is the shade behind a modal drawer and `DrawerTrigger` takes `as`. With `role="alertdialog"`, for a question that must be answered, a click outside does not close it.

### Swipe

On a touch screen a swipe back to its edge closes the drawer, and a short one lets it go back in place. An app that controls `open` and keeps it open after a swipe, for unsaved changes, gets it back in place too. A mouse can drag it too, from a place without text: on a text it selects. Fields, sliders and areas that scroll inside take their own gestures.

### Focus

Focus goes to the first element inside that can take it, or to `initialFocus`. When the drawer closes it goes back to the element that had it before, or to `finalFocus`. The app hears of the close once, when it is asked for, even though the panel stays on the page until its animation ends.

### Not modal

`modal={false}` leaves the page usable beside the drawer: no focus trap, no shade, the page scrolls and screen readers still reach it. A click outside still closes it, unless `closeOnInteractOutside={false}`.

## Accessibility

| Key | Does |
|---|---|
| Tab, Shift + Tab | Moves through the drawer; focus stays inside while a modal drawer is open. |
| Esc | Closes the drawer (unless `closeOnEscape={false}`). |

The content is a `dialog` named by its title and described by its description; without a title, give it an `aria-label`. The page behind is hidden from screen readers while a modal drawer is open.

## Styling

| Part | Element | States |
|---|---|---|
| `drawer-trigger` | `<button>` | `data-state="open"` / `"closed"` |
| `drawer-backdrop` | `<div>` | `data-state`, `data-swiping` |
| `drawer-positioner` | `<div>`, the full-screen layer that places the content | `data-swipe-direction` |
| `drawer-content` | `<div>` | `data-state`, `data-swipe-direction`, `data-swiping`, `data-dragging` |
| `drawer-title` | `<h2>` | |
| `drawer-description` | `<p>` | |
| `drawer-close` | `<button>` | |

`data-swipe-direction` is the way a swipe closes it, on the screen: `left`, `right`, `up` or `down`. A closing drawer keeps `data-state="closed"` until its CSS animation ends, so it can slide out. While a finger moves it, the content's `transform` follows, and the backdrop has `--drawer-swipe-progress`, from 0 to 1.

## API

### Drawer

React:

A whole drawer in one element. Other attributes, such as `className`, go to the panel.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `open` | `boolean` | Whether the drawer is open. Set it together with the change handler to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `side` | `DrawerSide` | The edge it comes from. Default `end`: at the right of a left-to-right page. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave it. Default true. |
| `role` | `"dialog" \| "alertdialog"` | `alertdialog` for a question that must be answered. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true, false for `alertdialog`. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the one that had it before. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text: where `start` and `end` are. Default: that of `<html>`. |
| `api` | `UseDrawerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `trigger` | `ReactNode` | Content of the button that opens the drawer. Leave it out to open with `open`. |
| `title` (required) | `ReactNode` | The heading of the panel; it names it for screen readers. |
| `description` | `ReactNode` | The text under the title; screen readers read it when the drawer opens. |

Vue:

Not in Vue.

### DrawerRoot

React:

Holds the state. Renders no element.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `open` | `boolean` | Whether the drawer is open. Set it together with the change handler to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `side` | `DrawerSide` | The edge it comes from. Default `end`: at the right of a left-to-right page. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave it. Default true. |
| `role` | `"dialog" \| "alertdialog"` | `alertdialog` for a question that must be answered. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true, false for `alertdialog`. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the one that had it before. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text: where `start` and `end` are. Default: that of `<html>`. |
| `api` | `UseDrawerReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Not in Vue.

### DrawerTrigger

React:

Opens the drawer. `as={Button}` draws it as your button.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DrawerBackdrop

React:

The layer between the page and the drawer. Only with a modal drawer.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, above everything. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DrawerContent

React:

The panel. On the page only while the drawer is open.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DrawerTitle

React:

The name of the panel for screen readers. Without it, give `DrawerContent` an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DrawerDescription

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DrawerClose

React:

Closes the drawer. `event.preventDefault()` in its click handler keeps it open.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useDrawer

React:

The drawer without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the drawer is open. |
| `modal` (required) | `boolean` | Whether it blocks the page behind; only then is there a backdrop. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the drawer. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getBackdropProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your backdrop element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getTitleProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your description element. |
| `getCloseProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your close element. |

Vue:

The drawer without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the drawer is open. |
| `modal` (required) | `boolean` | Whether it blocks the page behind; only then is there a backdrop. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the drawer. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getBackdropProps` (required) | `() => HTMLAttributes` | Attributes for your backdrop element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getTitleProps` (required) | `() => HTMLAttributes` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes` | Attributes for your description element. |
| `getCloseProps` (required) | `() => HTMLAttributes` | Attributes for your close element. |
