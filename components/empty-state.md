# EmptyState

What a list, a table or a search shows when it has nothing.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { EmptyState } from '@shapeon/react/empty-state'

export function NoOrders() {
  return (
    <EmptyState description="Orders show here once a customer buys.">
      <Button>Add an order</Button>
    </EmptyState>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { EmptyState } from '@shapeon/vue/empty-state'
</script>

<template>
  <EmptyState description="Orders show here once a customer buys.">
    <Button>Add an order</Button>
  </EmptyState>
</template>
```

## When to use

Use `EmptyState` in the place of a list, a table or results that are empty, to say why and what to do next. It has no behaviour: it is only a look.

## Examples

### Title and icon

Without `title`, the title comes from the [texts](https://shapeon.onlibs.dev/guide/texts): "Nothing here yet", or its words in Uzbek and Russian. `title={null}` in React, or `title=""`, shows none. `icon` takes your icon or picture: Shapeon has no icons of its own (in Vue, the `#icon` slot).

```tsx [React]
<EmptyState icon={<SearchIcon />} title="No results" description="Try other words." />
```

```vue [Vue]
<EmptyState title="No results" description="Try other words.">
  <template #icon><SearchIcon /></template>
</EmptyState>
```

## Accessibility

The icon has `aria-hidden="true"`: the title says what it means. When the empty state comes after a search, say the number of results in a live region, as Combobox does.

## Styling

| Part | Element | States |
|---|---|---|
| `empty-state` | `<div>` | |
| `empty-state-icon` | `<div>` | |
| `empty-state-title` | `<div>` | |
| `empty-state-description` | `<div>` | |

## API

### EmptyState

React:

A whole empty state in one element. `children` come last: the actions, such as a button.

| Prop | Type | Description |
|---|---|---|
| `icon` | `ReactNode` | Your icon or picture over the title. Nothing when left out: Shapeon has no icons. |
| `title` | `ReactNode` | The title. Left out, it comes from the texts: "Nothing here yet". `null` or `''` shows none. |
| `description` | `ReactNode` | A few words under the title: why it is empty, what comes here. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### EmptyStateRoot

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### EmptyStateIcon

React:

The place of your icon or picture. Screen readers skip it: the title says it all.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### EmptyStateTitle

React:

The title. A heading of the right level with `as`, such as `as="h2"`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### EmptyStateDescription

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
