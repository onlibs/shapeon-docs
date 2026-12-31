# ConfirmDialog

A question before an action that cannot be undone.

React:

```tsx
import { ConfirmDialog } from '@shapeon/react/confirm-dialog'
import { useState } from 'react'

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

export function DeleteFile() {
  const [deleted, setDeleted] = useState(false)
  return (
    <div className="row">
      <ConfirmDialog
        trigger="Delete the file"
        title="Delete report.pdf?"
        description="It cannot be brought back."
        confirmLabel="Delete"
        onConfirm={async () => {
          await wait(1000) // the request to your server
          setDeleted(true)
        }}
      />
      <output>{deleted ? 'deleted' : ''}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { ConfirmDialog } from '@shapeon/vue/confirm-dialog'
import { ref } from 'vue'

const deleted = ref(false)
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms))

async function remove() {
  await wait(1000) // the request to your server
  deleted.value = true
}
</script>

<template>
  <div class="row">
    <ConfirmDialog
      trigger="Delete the file"
      title="Delete report.pdf?"
      description="It cannot be brought back."
      confirm-label="Delete"
      :on-confirm="remove"
    />
    <output>{{ deleted ? 'deleted' : '' }}</output>
  </div>
</template>
```

## When to use

Use `ConfirmDialog` before an action that cannot be undone or costs something: deleting, paying, sending to many people. Do not use it for actions that can be undone; let them happen, and offer "Undo" in a [Toast](https://shapeon.onlibs.dev/components/toast).

## Examples

### Waiting for the work

When `onConfirm` returns a promise, the confirm button is busy until it settles, and the dialog stays open. It closes when the promise resolves. If it rejects, or `onConfirm` returns `false`, the question stays open, so the user can try again or cancel.

### Opening from code

Without `trigger`, open it with `open` and `onOpenChange` (`v-model:open` in Vue), for example from a menu item.

### The buttons

`confirmLabel` and `cancelLabel` set their text (`Confirm` and `Cancel` by default). `confirmProps` and `cancelProps` pass attributes to each, such as a class for a red button.

## Accessibility

| Key | Does |
|---|---|
| Tab | Moves between the two buttons. |
| Enter, Space | Presses the focused button. |
| Esc | Cancels. |

The content is an `alertdialog`. Focus starts on the button that cancels, so a hasty Enter does not confirm.

## Styling

It is a [Dialog](https://shapeon.onlibs.dev/components/dialog#styling), with these parts too:

| Part | Element | States |
|---|---|---|
| `confirm-dialog-actions` | `<div>`, around the buttons | |
| `confirm-dialog-cancel` | `<button>` | |
| `confirm-dialog-confirm` | `<button>` | `data-loading` while the work runs |

## API

### ConfirmDialog

React:

A whole dialog with two buttons. Focus starts on the one that cancels, and a click outside does not close it.

| Prop | Type | Description |
|---|---|---|
| `onConfirm` | `() => unknown` | Called when the user agrees. A promise keeps the dialog open, with a working button, until it is done. Return `false`, or a promise of it, to keep the dialog open after that too, for example to show an error in `children`. It also stays open if the promise fails. That error is not caught here: it reaches the app as an unhandled rejection. |
| `confirmLabel` | `ReactNode` | Default: the provider's texts, else `Confirm`. Better is the action itself: `Delete`. |
| `cancelLabel` | `ReactNode` | Default: the provider's texts, else `Cancel`. |
| `confirmProps` | `Omit<ButtonProps, "as">` | Attributes of the button that confirms, such as `className`. |
| `cancelProps` | `Omit<ButtonProps, "as">` | Attributes of the button that cancels. |
| `title` (required) | `ReactNode` | The heading of the dialog; it names the dialog for screen readers. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `children` | `ReactNode` | The parts: the trigger, the content and the rest. |
| `description` | `ReactNode` | The text under the title; screen readers read it when the dialog opens. |
| `onOpenChange` | `(open: boolean) => void` | Called when it opens or closes. |
| `open` | `boolean` | Whether the dialog is open. Set it together with the change handler to control it. |
| `defaultOpen` | `boolean` | Open at first, when `open` is not set. |
| `modal` | `boolean` | Blocks the page behind: focus stays inside, the page does not scroll and screen readers do not leave the dialog. Default true. |
| `closeOnEscape` | `boolean` | Default true. |
| `closeOnInteractOutside` | `boolean` | Close on a click or focus outside. Default true, false for `alertdialog` and non-modal. |
| `initialFocus` | `() => HTMLElement \| null` | The element that gets focus on opening. Default: the first one that can have it. |
| `finalFocus` | `() => HTMLElement \| null` | The element that gets focus on closing. Default: the one that had it before. |
| `trigger` | `ReactNode` | Content of the button that opens the dialog. Leave it out to open with `open`. |

Vue:

Not in Vue.
