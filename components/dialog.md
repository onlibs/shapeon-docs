# Dialog

A window over the page.

React:

```tsx
import { Dialog, DialogClose } from '@shapeon/react/dialog'
import { Field } from '@shapeon/react/field'
import { Input } from '@shapeon/react/input'

export function EditProfile() {
  return (
    <Dialog trigger="Edit profile" title="Profile" description="Your name as others see it.">
      <Field label="Name">
        <Input name="name" defaultValue="Ali" />
      </Field>
      <DialogClose>Save</DialogClose>
    </Dialog>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Dialog, DialogClose } from '@shapeon/vue/dialog'
import { Field } from '@shapeon/vue/field'
import { Input } from '@shapeon/vue/input'
</script>

<template>
  <Dialog trigger="Edit profile" title="Profile" description="Your name as others see it.">
    <Field label="Name">
      <Input name="name" default-value="Ali" />
    </Field>
    <DialogClose>Save</DialogClose>
  </Dialog>
</template>
```

## When to use

Use `Dialog` for a task that needs attention before going on: editing a record, a form that is not part of the page. For a yes-or-no question before an action, use [ConfirmDialog](https://shapeon.onlibs.dev/components/confirm-dialog). For a message that needs no answer, use a [Toast](https://shapeon.onlibs.dev/components/toast) or an [Alert](https://shapeon.onlibs.dev/components/alert).

## Examples

### Opening from code

`trigger` gives the dialog its own button. Leave it out and open the dialog with `open` and `onOpenChange` (`v-model:open` in Vue):

```tsx [React]
<Dialog open={open} onOpenChange={setOpen} title="Session ended">
  <Button onClick={() => setOpen(false)}>Sign in again</Button>
</Dialog>
```

```vue [Vue]
<Dialog v-model:open="open" title="Session ended">
  <Button @click="open = false">Sign in again</Button>
</Dialog>
```

`DialogClose` closes it; any button inside can close it through your state as well.

### Your own trigger

`DialogTrigger` takes `as`, so another component can open the dialog: `<DialogTrigger as={Button}>`. In the parts, the title and description are `DialogTitle` and `DialogDescription`, and `DialogBackdrop` is the shade behind, drawn only while the dialog is modal.

### Focus

Focus goes to the first element inside that can take it, or to `initialFocus`. When the dialog closes, it goes back to the element that had it before, or to `finalFocus`.

### Not modal

`modal={false}` leaves the page usable behind the dialog: no focus trap and no shade, and a click outside does not close it.

### While it closes

A closing dialog takes no clicks, so a quick double click does not run an action twice or drop the focus.

## Accessibility

| Key | Does |
|---|---|
| Tab, Shift + Tab | Moves through the dialog; focus stays inside while it is open. |
| Esc | Closes the dialog (unless `closeOnEscape={false}`). |

The content is a `dialog` named by its title and described by its description. The page behind is hidden from screen readers while a modal dialog is open.

## Styling

| Part | Element | States |
|---|---|---|
| `dialog-trigger` | `<button>` | `data-state="open"` / `"closed"` |
| `dialog-backdrop` | `<div>` | `data-state` |
| `dialog-positioner` | `<div>`, the full-screen layer that places the content | |
| `dialog-content` | `<div>` | `data-state` |
| `dialog-title` | `<h2>` | |
| `dialog-description` | `<p>` | |
| `dialog-close` | `<button>` | |

A closing dialog keeps `data-state="closed"` until its CSS animation ends, so it can fade out.

## API

### Dialog

React:

A whole dialog in one element. Other attributes, such as `className`, go to the window.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `open` | `boolean` | Whether the dialog is open. Set it together with the change handler to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave the dialog. Default true. |
| `role` | `"dialog" \| "alertdialog"` | `alertdialog` for a question that must be answered: an outside click does not close it. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true, false for `alertdialog` and non-modal. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the one that had it before. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseDialogReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `trigger` | `ReactNode` | Content of the button that opens the dialog. Leave it out to open with `open`. |
| `title` (required) | `ReactNode` | The heading of the dialog; it names the dialog for screen readers. |
| `description` | `ReactNode` | The text under the title; screen readers read it when the dialog opens. |

Vue:

Not in Vue.

### DialogRoot

React:

Holds the state. Renders no element.

| Prop | Type | Description |
|---|---|---|
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `open` | `boolean` | Whether the dialog is open. Set it together with the change handler to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave the dialog. Default true. |
| `role` | `"dialog" \| "alertdialog"` | `alertdialog` for a question that must be answered: an outside click does not close it. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true, false for `alertdialog` and non-modal. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the one that had it before. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseDialogReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Not in Vue.

### DialogTrigger

React:

Opens the dialog. `as={Button}` draws it as your button.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DialogBackdrop

React:

The layer between the page and the dialog. Only with a modal dialog.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, above everything. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DialogContent

React:

The window. On the page only while the dialog is open.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, so no container cuts it off. |
| `positionerProps` | `HTMLAttributes<HTMLDivElement>` | Attributes of the element around the popup, which gives it its place. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DialogTitle

React:

The name of the dialog for screen readers. Without it, give `DialogContent` an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DialogDescription

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### DialogClose

React:

Closes the dialog. `event.preventDefault()` in its click handler keeps it open.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useDialog

React:

The dialog without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the dialog is open. |
| `modal` (required) | `boolean` | Whether it blocks the page behind; only then is there a backdrop. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the dialog. |
| `getTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getBackdropProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your backdrop element. |
| `getPositionerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getTitleProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your description element. |
| `getCloseProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your close element. |

Vue:

The dialog without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `open` (required) | `boolean` | Whether the dialog is open. |
| `modal` (required) | `boolean` | Whether it blocks the page behind; only then is there a backdrop. |
| `setOpen` (required) | `(open: boolean) => void` | Opens or closes the dialog. |
| `getTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your trigger element. |
| `getBackdropProps` (required) | `() => HTMLAttributes` | Attributes for your backdrop element. |
| `getPositionerProps` (required) | `() => HTMLAttributes` | Attributes for your positioner element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getTitleProps` (required) | `() => HTMLAttributes` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes` | Attributes for your description element. |
| `getCloseProps` (required) | `() => HTMLAttributes` | Attributes for your close element. |
