# Toast

A short message from anywhere in the app.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Toaster, toaster } from '@shapeon/react/toast'

const save = () => new Promise((done) => setTimeout(done, 1500))

export function Messages() {
  return (
    <div className="row">
      <Button onClick={() => toaster.success('Saved')}>Success</Button>
      <Button
        onClick={() =>
          toaster.error({
            title: 'Not sent',
            description: 'No connection.',
            action: { label: 'Retry', onClick: () => toaster.info('Sending again') },
          })
        }
      >
        Error with an action
      </Button>
      <Button
        onClick={() =>
          toaster.promise(save(), { loading: 'Saving…', success: 'Saved', error: 'Not saved' })
        }
      >
        Work that takes time
      </Button>
      {/* Once on the page; the toasts show here. */}
      <Toaster />
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Toaster, toaster } from '@shapeon/vue/toast'

const save = () => new Promise((done) => setTimeout(done, 1500))

function problem() {
  toaster.error({
    title: 'Not sent',
    description: 'No connection.',
    action: { label: 'Retry', onClick: () => toaster.info('Sending again') },
  })
}
</script>

<template>
  <div class="row">
    <Button @click="toaster.success('Saved')">Success</Button>
    <Button @click="problem">Error with an action</Button>
    <Button
      @click="toaster.promise(save(), { loading: 'Saving…', success: 'Saved', error: 'Not saved' })"
    >
      Work that takes time
    </Button>
    <!-- Once on the page; the toasts show here. -->
    <Toaster />
  </div>
</template>
```

## When to use

Use a toast to tell what just happened: "Saved", "Sent", "No connection". It goes away by itself, and not everyone sees it in time, so never put the only way to do something in it. For a message that must stay, use an [Alert](https://shapeon.onlibs.dev/components/alert). For a question, use a [ConfirmDialog](https://shapeon.onlibs.dev/components/confirm-dialog).

## Examples

### Try the options

Choose the kind of toast, where toasts come, how long they stay and how many show at once. Press the button a few times: the toasts come at that place of the screen, as in an app. Copy the code: only what differs from the defaults is written.

### One line from anywhere

Put `<Toaster />` on the page once. Then call `toaster` from any code, also outside components:

```ts
import { toaster } from '@shapeon/react/toast' // or '@shapeon/vue/toast'

toaster.success('Saved')
toaster.error({ title: 'Not sent', description: 'No connection.' })
toaster.info('Sending again')
toaster.warning('Your session ends in 5 minutes')
```

### Work that takes time

`toaster.promise(work, { loading, success, error })` shows one toast that follows the promise: the `loading` text first, then `success` or `error`. Each can be a function of the result.

### An action

`action: { label, onClick }` adds a button to the toast, such as "Retry" or "Undo". Offer the same action somewhere else on the page too.

### How long it stays

The time stops while the pointer is over a toast, while keyboard focus is in it, and while the browser tab is hidden. `duration: 0` (or `Infinity`) keeps a toast until it is closed. At most 5 show at once; the rest wait in a queue.

### A second place for toasts

`createToaster()` makes another toaster with its own `<Toaster toaster={chat} />`, for example for chat messages in another corner.

## Accessibility

| Key | Does |
|---|---|
| Alt + T | Moves the focus to the toasts (set with `hotkey`), also from inside a dialog. |
| Esc | Moves the focus back to where it was. |

Errors and warnings are said at once (`role="alert"`); the other types wait for the screen reader to finish (`role="status"`). An open dialog, menu or list does not close when a toast is clicked.

## Styling

| Part | Element | States |
|---|---|---|
| `toaster` | `<div role="region">`, the place for toasts | `data-placement` |
| `toast-root` | `<div>` | `data-type`, `data-state="open"` / `"closed"` |
| `toast-title` | `<div>` | |
| `toast-description` | `<div>` | |
| `toast-action` | `<button>` | |
| `toast-close` | `<button>` | |

## API

`toaster` and `createToaster()` are plain functions; the components are below.

### Toaster

React:

The place where the toasts appear. Put one on the page, near its root, and keep it there: screen readers say only what is added to an element that they already know.

| Prop | Type | Description |
|---|---|---|
| `portal` | `PortalTarget` | Default true: rendered at the end of `<body>`, above everything. |
| `close` | `ReactNode` | What the close button of each toast shows, such as an icon: `×` when left out. |
| `children` | `(toast: ToastData) => ReactNode` | Draws one toast, with a `ToastRoot` around it. Default: `<ToastRoot />`. |
| `toaster` | `ToastStore` | Whose messages to show. Default: those of `toaster`. |
| `placement` | `ToasterPlacement` | Default `bottom-end`. The newest toast is the nearest to the edge. |
| `label` | `string` | The name of the region for screen readers. Default: the provider's texts, else `Notifications`. |
| `closeLabel` | `string` | The name of the button that closes a toast. Default: the provider's texts, else `Close`. |
| `duration` | `number` | Milliseconds on the screen. Default 5000. `Infinity` or `0`: until it is closed. |
| `max` | `number` | How many are on the screen at once; the others wait for their turn. Default 5. |
| `hotkey` | `string \| false` | Keys that move the focus to the toasts, and Escape moves it back. Default `Alt+T`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ToastRoot

React:

One toast. Without children it draws all its parts.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ToastTitle

React:

The title of the toast, unless it has none.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ToastDescription

React:

The text under the title, unless the toast has none.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ToastAction

React:

The button of the toast, unless it has none.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### ToastClose

React:

Closes the toast, unless `closable` is false. Draws `×`; its name is `closeLabel`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useToaster

React:

The toasts without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `toasts` (required) | `readonly CoreToastData<ReactNode>[]` | Those on the page, the newest first. |
| `getRegionProps` (required) | `() => HTMLAttributes<HTMLElement>` | The element around all toasts. Keep it on the page also when there are none. |
| `getToastProps` (required) | `(toast: CoreToastData<ReactNode>) => HTMLAttributes<HTMLElement>` | Attributes for your toast element. |
| `getTitleProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your description element. |
| `getActionProps` (required) | `(toast: CoreToastData<ReactNode>) => HTMLAttributes<HTMLElement>` | Attributes for your action element. |
| `getCloseProps` (required) | `(toast: CoreToastData<ReactNode>) => HTMLAttributes<HTMLElement>` | Attributes for your close element. |

Vue:

The toasts without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `toasts` (required) | `readonly CoreToastData<ToastContent>[]` | Those on the page, the newest first. |
| `getRegionProps` (required) | `() => HTMLAttributes` | The element around all toasts. Keep it on the page also when there are none. |
| `getToastProps` (required) | `(toast: CoreToastData<ToastContent>) => HTMLAttributes` | Attributes for your toast element. |
| `getTitleProps` (required) | `() => HTMLAttributes` | Attributes for your title element. |
| `getDescriptionProps` (required) | `() => HTMLAttributes` | Attributes for your description element. |
| `getActionProps` (required) | `(toast: CoreToastData<ToastContent>) => HTMLAttributes` | Attributes for your action element. |
| `getCloseProps` (required) | `(toast: CoreToastData<ToastContent>) => HTMLAttributes` | Attributes for your close element. |
