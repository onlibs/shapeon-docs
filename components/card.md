# Card

A box that groups one thing on the page: an order, a setting, a person.

React:

```tsx
import { Button } from '@shapeon/react/button'
import { Card } from '@shapeon/react/card'

export function OrderCard() {
  return (
    <Card
      title="Order 1024"
      description="Placed on 18.12.2026, three items."
      footer={<Button>Open</Button>}
    >
      Delivery to Tashkent by courier.
    </Card>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Button } from '@shapeon/vue/button'
import { Card } from '@shapeon/vue/card'
</script>

<template>
  <Card title="Order 1024" description="Placed on 18.12.2026, three items.">
    Delivery to Tashkent by courier.
    <template #footer><Button>Open</Button></template>
  </Card>
</template>
```

## When to use

Use `Card` to set one thing apart from the rest of the page. It has no behaviour: it is only a look. The [kit](https://shapeon.onlibs.dev/guide/kit) draws it; without the kit it is a plain element with names for your CSS.

## Examples

### With the parts

The parts put the title, the description and the footer where you want. The title can be a heading of the right level, and the card a `section` or an `article`:

```tsx [React]
<CardRoot as="article">
  <CardHeader>
    <CardTitle as="h2">Order 1024</CardTitle>
    <CardDescription>Placed on 18.12.2026.</CardDescription>
  </CardHeader>
  <p>Delivery to Tashkent by courier.</p>
  <CardFooter>
    <Button>Open</Button>
  </CardFooter>
</CardRoot>
```

```vue [Vue]
<CardRoot as="article">
  <CardHeader>
    <CardTitle as="h2">Order 1024</CardTitle>
    <CardDescription>Placed on 18.12.2026.</CardDescription>
  </CardHeader>
  <p>Delivery to Tashkent by courier.</p>
  <CardFooter>
    <Button>Open</Button>
  </CardFooter>
</CardRoot>
```

## Accessibility

A card is a `<div>`. Give it `as="section"` with a heading inside, or `as="article"` for a piece that stands on its own, when that is what it is on the page. The title is a `<div>` until you give it `as="h2"` or another level.

## Styling

| Part | Element | States |
|---|---|---|
| `card` | `<div>` | |
| `card-header` | `<div>` | |
| `card-title` | `<div>` | |
| `card-description` | `<div>` | |
| `card-footer` | `<div>` | |

## API

### Card

React:

A whole card in one element: the title and the description, `children`, then the footer.

| Prop | Type | Description |
|---|---|---|
| `title` | `ReactNode` | The title over the content. |
| `description` | `ReactNode` | The text under the title. |
| `footer` | `ReactNode` | The actions at the end, such as buttons. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CardRoot

React:

The box. Make it a `section` or an `article` with `as` where that fits the page.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CardHeader

React:

The title and the description together.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CardTitle

React:

The title. A heading of the right level with `as`, such as `as="h2"`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CardDescription

React:

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### CardFooter

React:

The actions at the end, such as buttons.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
