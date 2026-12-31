# Breadcrumbs

Where the open page is in the site.

React:

```tsx
import { Breadcrumbs } from '@shapeon/react/breadcrumbs'

const path = [
  { label: 'Home', href: '/' },
  { label: 'Phones', href: '?section=phones' },
  { label: 'Accessories' },
  { label: 'Cases' },
]

export function Path() {
  return <Breadcrumbs items={path} />
}
```

Vue:

```vue
<script setup lang="ts">
import { Breadcrumbs } from '@shapeon/vue/breadcrumbs'

const path = [
  { label: 'Home', href: '/' },
  { label: 'Phones', href: '?section=phones' },
  { label: 'Accessories' },
  { label: 'Cases' },
]
</script>

<template>
  <Breadcrumbs :items="path" />
</template>
```

## When to use

Use `Breadcrumbs` on sites with levels, such as a shop or a set of docs, so people see where they are and can go up. On a flat site with a few pages, they add nothing.

## Examples

### Steps

`items` go from the top of the site to the open page: `label`, and `href` for a step with a page of its own. A step without `href` is plain text, such as a section with no page. The last step is the open page.

### Separators and links

`separator` sets the sign between steps (`/` by default). Your router's link component goes in `linkAs`. With the parts, the steps and separators are yours.

## Accessibility

The breadcrumbs are a `nav` named by `label` (`Breadcrumb` by default), with an ordered list inside. The last step has `aria-current="page"`. The separators are hidden from screen readers: the list already says they are steps. Without steps nothing is drawn, since an empty `nav` would be read out too.

## Styling

| Part | Element | States |
|---|---|---|
| `breadcrumbs-root` | `<nav>` | |
| `breadcrumbs-list` | `<ol>` | |
| `breadcrumbs-item` | `<li>` | |
| `breadcrumbs-link` | `<a>`, or `<span>` without `href` | `data-state="active"` on the open page |
| `breadcrumbs-separator` | `<span>` | |

## API

### Breadcrumbs

React:

Whole breadcrumbs in one element.

| Prop | Type | Description |
|---|---|---|
| `linkAs` | `ElementType` | The link of your router, which takes `href`. Default `a`. |
| `separator` | `ReactNode` | Drawn between the steps. Default `/`. |
| `items` | `readonly BreadcrumbsItemData[]` | The way to the current page, from the start. |
| `label` | `string` | The name of the whole for screen readers. Default: the provider's texts, else `Breadcrumb`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### BreadcrumbsRoot

React:

Renders a `<nav>`; without children it shows `items`, the last one as the current page, and nothing when there are none.

| Prop | Type | Description |
|---|---|---|
| `linkAs` | `ElementType` | The link of your router, which takes `href`. Default `a`. |
| `separator` | `ReactNode` | Drawn between the steps. Default `/`. |
| `items` | `readonly BreadcrumbsItemData[]` | The way to the current page, from the start. |
| `label` | `string` | The name of the whole for screen readers. Default: the provider's texts, else `Breadcrumb`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### BreadcrumbsList

React:

The list of steps.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### BreadcrumbsItem

React:

One step: a link, and the separator after it.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### BreadcrumbsLink

React:

A link to a step, `linkAs` of the root. Without `href` it is text.

| Prop | Type | Description |
|---|---|---|
| `href` | `string` | Where it leads. Without it the step is plain text. |
| `current` | `boolean` | The page that is open now. With `items` it is the last of them. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### BreadcrumbsSeparator

React:

Drawn between the steps and not read. Without children it is `separator` of the root.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useBreadcrumbs

React:

Breadcrumbs without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `items` (required) | `readonly BreadcrumbsItemData[]` | The steps, from the top of the site to the open page. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getListProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your list element. |
| `getItemProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getLinkProps` (required) | `(options: BreadcrumbsLinkOptions) => HTMLAttributes<HTMLElement>` | A link, or text when `href` is empty. |
| `getSeparatorProps` (required) | `() => HTMLAttributes<HTMLElement>` | Drawn between the steps and not read: the list already says that they are steps. |

Vue:

Breadcrumbs without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `items` (required) | `readonly BreadcrumbsItemData[]` | The steps, from the top of the site to the open page. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getListProps` (required) | `() => HTMLAttributes` | Attributes for your list element. |
| `getItemProps` (required) | `() => HTMLAttributes` | Attributes for your item element. |
| `getLinkProps` (required) | `(options: BreadcrumbsLinkOptions) => HTMLAttributes` | A link, or text when `href` is empty. |
| `getSeparatorProps` (required) | `() => HTMLAttributes` | Drawn between the steps and not read: the list already says that they are steps. |
