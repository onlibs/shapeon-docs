# Tag

A short label next to something: a status, a category.

React:

```tsx
import { Tag } from '@shapeon/react/tag'

export function OrderTags() {
  return (
    <div className="row">
      <Tag>Draft</Tag>
      <Tag type="accent">New</Tag>
      <Tag type="info">Packed</Tag>
      <Tag type="success">Paid</Tag>
      <Tag type="warning">Late</Tag>
      <Tag type="error">Cancelled</Tag>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Tag } from '@shapeon/vue/tag'
</script>

<template>
  <div class="row">
    <Tag>Draft</Tag>
    <Tag type="accent">New</Tag>
    <Tag type="info">Packed</Tag>
    <Tag type="success">Paid</Tag>
    <Tag type="warning">Late</Tag>
    <Tag type="error">Cancelled</Tag>
  </div>
</template>
```

## When to use

Use `Tag` for a word or two that describe something next to them, such as a status, or a filter that is on. With `onRemove` it gets a button that takes it out; to add tags while typing, a tags input will come after 1.0.

## Examples

### Try the options

Choose what it says, and copy the code: the kit gives each its colour.

### Colours

`type` is `accent`, `info`, `success`, `warning` or `error`, and your CSS sees it as `data-type`. Without it, the tag is grey.

### Removable

`onRemove` (`@remove` in Vue) adds a button with a cross at the end of the tag, and is called when it is pressed: take the tag out of your list there. The button is named by `removeLabel` (default: the provider's texts, `Remove`) followed by the tag's words, so a screen reader says "Remove Toshkent".

```tsx [React]
{filters.map((filter) => (
  <Tag key={filter} onRemove={() => setFilters(filters.filter((f) => f !== filter))}>
    {filter}
  </Tag>
))}
```

```vue [Vue]
<Tag v-for="filter in filters" :key="filter" @remove="filters = filters.filter((f) => f !== filter)">
  {{ filter }}
</Tag>
```

When the tag is gone, the focus moves to the remove button of the next tag in the same parent, or of the one before, so a keyboard user can go on taking tags out. That works when you take it out after a request to a server too, for up to 10 seconds. If the tag stays, the focus stays too.

The button can be pressed again while your request is on its way: if `onRemove` sends one, ignore a second call for the same tag. A click on the button also reaches the tag's own click handler, as any click inside it does.

## Accessibility

A colour means nothing to a screen reader, and some people do not see it: let the word say it too, such as "Paid" or "Late", not only green or red.

## Styling

| Part | Element | States |
|---|---|---|
| `tag` | `<span>` | `data-type` |
| `tag-label` | `<span>` around the words, with `onRemove` | |
| `tag-remove` | `<button>`, with `onRemove`; draws a cross while empty | |

## API

### Tag

React:

A label in a line of text. Its colour is a look, not a meaning for screen readers: let the words say it too, such as "Paid" or "Late".

| Prop | Type | Description |
|---|---|---|
| `type` | `TagType` | What it says: `accent`, `info`, `success`, `warning` or `error`. Without it, grey. |
| `onRemove` | `() => void` | Shows a button that takes the tag out: called when it is pressed. Take the tag out of your list here; the focus then moves on to the next tag's button. |
| `removeLabel` | `string` | The name of the remove button, before the tag's words. Default: the provider's texts, else `Remove`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
