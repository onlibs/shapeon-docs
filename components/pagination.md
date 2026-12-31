# Pagination

Pages of a long list.

React:

```tsx
import { Pagination } from '@shapeon/react/pagination'
import { useState } from 'react'

export function Results() {
  const [page, setPage] = useState(1)
  return (
    <div>
      <Pagination pageCount={20} page={page} onPageChange={setPage} />
      <output>page: {page}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Pagination } from '@shapeon/vue/pagination'
import { ref } from 'vue'

const page = ref(1)
</script>

<template>
  <div>
    <Pagination v-model:page="page" :page-count="20" />
    <output>page: {{ page }}</output>
  </div>
</template>
```

## When to use

Use `Pagination` for a list that has pages: search results, a table, a catalogue. For a feed people only scroll down, load more as they reach the end instead.

## Examples

### Try the options

Choose how many pages, the page at first and which pages show around it and at the ends, and copy the code: the number of pages is always written, the rest only where it differs from the defaults.

### Buttons that stay in place

There are as many buttons on every page, so the button under the pointer does not move when the page changes. A single hidden page is shown as itself, never as `…`. `siblings` and `boundaries` set how many pages stand around the current one and at the ends.

### Links for search engines

With `href`, the pages are links and the address decides the page. `{page}` in it becomes the number: `href="?page={page}"`. Your router's link component goes in `linkAs`.

```tsx [React]
<Pagination pageCount={20} page={page} href="/catalog?page={page}" linkAs={Link} />
```

```vue [Vue]
<Pagination :page-count="20" :page="page" href="/catalog?page={page}" :link-as="RouterLink" />
```

### Names

The navigation is named by `label` (`Pagination` by default), and each button by `pageLabel` (`Page {page}`), `previousLabel` and `nextLabel`.

## Accessibility

Every page is a button, or a link with `href`, in the tab order. The current one has `aria-current="page"`. On the last page, "next" is `aria-disabled`, not `disabled`: the focus does not jump to the top of the page when it is reached.

## Styling

| Part | Element | States |
|---|---|---|
| `pagination-root` | `<nav>` | `data-disabled` |
| `pagination-previous` | `<button>`, or `<a>` | `data-disabled` |
| `pagination-page` | `<button>`, or `<a>` | `data-state="active"` / `"inactive"` |
| `pagination-ellipsis` | `<span>` | |
| `pagination-next` | `<button>`, or `<a>` | `data-disabled` |

## API

### Pagination

React:

A whole pagination in one element.

| Prop | Type | Description |
|---|---|---|
| `onPageChange` | `(page: number) => void` | Not called for links: there the address changes. |
| `pageCount` (required) | `number` | How many pages there are: `Math.ceil(total / pageSize)`. Without any, one is shown. |
| `page` | `number` | The current page, from 1. Set it together with the change handler to control it. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 1. |
| `siblings` | `number` | How many pages are shown on each side of the current one. Default 1. |
| `boundaries` | `number` | How many pages are always shown at the start and at the end. Default 1. |
| `href` | `string \| ((page: number) => string)` | Makes links instead of buttons, which search engines follow: `href="?page={page}"`, or a function. The address then decides the page: give it back as `page`. |
| `disabled` | `boolean` | Nothing can be pressed, for example while a page loads. The focus stays. |
| `label` | `string` | The name of the whole for screen readers. Default: the provider's texts, else `Pagination`. |
| `previousLabel` | `string` | Default: the provider's texts, else `Previous page`. |
| `nextLabel` | `string` | Default: the provider's texts, else `Next page`. |
| `pageLabel` | `string` | The name of one page. Default: the provider's texts, else `Page {page}`. |
| `api` | `UsePaginationReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `linkAs` | `ElementType` | With `href`: the link of your router, which takes `href`. Default `a`. |
| `previous` | `ReactNode` | What the button to the page before shows, such as an icon: `‹` when left out. |
| `next` | `ReactNode` | What the button to the page after shows: `›` when left out. |
| `ellipsis` | `ReactNode` | What stands for the pages left out: `…` when left out. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PaginationRoot

React:

Holds the state. Renders a `<nav>`; without children it shows the arrows and the pages.

| Prop | Type | Description |
|---|---|---|
| `onPageChange` | `(page: number) => void` | Not called for links: there the address changes. |
| `pageCount` (required) | `number` | How many pages there are: `Math.ceil(total / pageSize)`. Without any, one is shown. |
| `page` | `number` | The current page, from 1. Set it together with the change handler to control it. |
| `defaultPage` | `number` | The page at first, when `page` is not set. Default 1. |
| `siblings` | `number` | How many pages are shown on each side of the current one. Default 1. |
| `boundaries` | `number` | How many pages are always shown at the start and at the end. Default 1. |
| `href` | `string \| ((page: number) => string)` | Makes links instead of buttons, which search engines follow: `href="?page={page}"`, or a function. The address then decides the page: give it back as `page`. |
| `disabled` | `boolean` | Nothing can be pressed, for example while a page loads. The focus stays. |
| `label` | `string` | The name of the whole for screen readers. Default: the provider's texts, else `Pagination`. |
| `previousLabel` | `string` | Default: the provider's texts, else `Previous page`. |
| `nextLabel` | `string` | Default: the provider's texts, else `Next page`. |
| `pageLabel` | `string` | The name of one page. Default: the provider's texts, else `Page {page}`. |
| `api` | `UsePaginationReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `linkAs` | `ElementType` | With `href`: the link of your router, which takes `href`. Default `a`. |
| `previous` | `ReactNode` | What the button to the page before shows, such as an icon: `‹` when left out. |
| `next` | `ReactNode` | What the button to the page after shows: `›` when left out. |
| `ellipsis` | `ReactNode` | What stands for the pages left out: `…` when left out. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PaginationPrevious

React:

One page back. Draws `‹`; its name is `previousLabel`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PaginationNext

React:

One page on. Draws `›`; its name is `nextLabel`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PaginationPages

React:

All pages that are shown, and the gaps between them. Renders no element.

| Prop | Type | Description |
|---|---|---|
| `children` | `(item: PaginationItem) => ReactNode` | Draws a page (a number) or a gap. Default: `PaginationPage` and `PaginationEllipsis`. |

Vue:

Not in Vue.

### PaginationPage

React:

One page. Without children it is its number.

| Prop | Type | Description |
|---|---|---|
| `page` (required) | `number` | The number of the page that this element leads to. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PaginationEllipsis

React:

The place of the pages that are left out.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### usePagination

React:

The pagination without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `page` (required) | `number` | The current page, always one that exists. |
| `pageCount` (required) | `number` | How many pages there are, at least 1. |
| `items` (required) | `PaginationItem[]` | The pages to show and the gaps between them. |
| `setPage` (required) | `(page: number) => void` | Goes to a page: the change handler is called. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getPreviousProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your previous element. |
| `getNextProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your next element. |
| `getPageProps` (required) | `(page: number) => HTMLAttributes<HTMLElement>` | Attributes for your page element. |
| `getEllipsisProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your ellipsis element. |

Vue:

The pagination without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `page` (required) | `number` | The current page, always one that exists. |
| `pageCount` (required) | `number` | How many pages there are, at least 1. |
| `items` (required) | `PaginationItem[]` | The pages to show and the gaps between them. |
| `setPage` (required) | `(page: number) => void` | Goes to a page: the change handler is called. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getPreviousProps` (required) | `() => HTMLAttributes` | Attributes for your previous element. |
| `getNextProps` (required) | `() => HTMLAttributes` | Attributes for your next element. |
| `getPageProps` (required) | `(page: number) => HTMLAttributes` | Attributes for your page element. |
| `getEllipsisProps` (required) | `() => HTMLAttributes` | Attributes for your ellipsis element. |
