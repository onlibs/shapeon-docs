# Alert

A message that stays in the page.

React:

```tsx
import { Alert } from '@shapeon/react/alert'

export function StorageFull() {
  return (
    <Alert
      type="warning"
      title="Your storage is almost full"
      description="Delete old files or move to a bigger plan."
    />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Alert } from '@shapeon/vue/alert'
</script>

<template>
  <Alert
    type="warning"
    title="Your storage is almost full"
    description="Delete old files or move to a bigger plan."
  />
</template>
```

## When to use

Use `Alert` for a message about the page or the form that stays until the problem is gone: a full storage, a failed save, a note before a form. For a short note about something that just happened, use a [Toast](https://shapeon.onlibs.dev/components/toast).

## Examples

### Try the options

Choose what the message is about, and copy the code: the kit gives each its colour, and an error or a warning is said at once.

### Types

`type` is `info`, `success`, `warning` or `error`, and your CSS sees it as `data-type`. It also decides how screen readers hear the alert.

### More inside

Children go under the description, such as a button that fixes the problem. With the parts, the title can be a heading:

```tsx [React]
<AlertRoot type="info" role="note">
  <AlertTitle as="h3">Good to know</AlertTitle>
  <AlertDescription>Prices include tax.</AlertDescription>
</AlertRoot>
```

```vue [Vue]
<AlertRoot type="info" role="note">
  <AlertTitle as="h3">Good to know</AlertTitle>
  <AlertDescription>Prices include tax.</AlertDescription>
</AlertRoot>
```

## Accessibility

An `error` or `warning` alert has `role="alert"`: screen readers stop and say it when it appears. The others have `role="status"` and wait for their turn. A message that is on the page from the start, and needs no announcing, can take another role such as `role="note"`.

## Styling

| Part | Element | States |
|---|---|---|
| `alert-root` | `<div>` | `data-type` |
| `alert-title` | `<div>` | |
| `alert-description` | `<div>` | |

## API

### Alert

React:

A whole message in one element. `children` come after the texts, for example buttons.

| Prop | Type | Description |
|---|---|---|
| `title` | `ReactNode` | The first line, in bold in most styles. |
| `description` | `ReactNode` | The text under the title. |
| `type` | `MessageType` | What the message is about: `info`, `success`, `warning` or `error`. Errors and warnings are said at once. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AlertRoot

React:

The element around the message. Screen readers say it when it appears, an `error` and a `warning` at once. For a text that is always there, set `role="note"`.

| Prop | Type | Description |
|---|---|---|
| `type` | `MessageType` | What the message is about: `info`, `success`, `warning` or `error`. Errors and warnings are said at once. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AlertTitle

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AlertDescription

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
