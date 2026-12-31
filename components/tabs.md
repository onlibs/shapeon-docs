# Tabs

Panels of one page, shown one at a time.

React:

```tsx
import { Tabs } from '@shapeon/react/tabs'

const sections = [
  { value: 'details', label: 'Details', content: 'Size, colour and weight.' },
  { value: 'reviews', label: 'Reviews', content: 'What buyers say.' },
  { value: 'delivery', label: 'Delivery', content: 'Two days in Tashkent.' },
]

export function Product() {
  return <Tabs aria-label="Product" items={sections} />
}
```

Vue:

```vue
<script setup lang="ts">
import { Tabs } from '@shapeon/vue/tabs'

const sections = [
  { value: 'details', label: 'Details', content: 'Size, colour and weight.' },
  { value: 'reviews', label: 'Reviews', content: 'What buyers say.' },
  { value: 'delivery', label: 'Delivery', content: 'Two days in Tashkent.' },
]
</script>

<template>
  <Tabs aria-label="Product" :items="sections">
    <template #content="{ item }">{{ item.content }}</template>
  </Tabs>
</template>
```

## When to use

Use `Tabs` to split one page into parts that people do not need side by side: details, reviews, delivery. For steps that must be done in order, or for going to other pages, use links instead.

## Examples

### Try the options

Choose the tab at first, the direction and what the arrow keys do, and copy the code: only what differs from the defaults is written.

### Which tab is open

Without `value` or `defaultValue`, the first tab that is not disabled opens. When the open tab leaves `items`, the first one opens again. `null` means no tab is open; the keyboard still reaches the tabs.

### Content

`items` take `value`, `label`, `disabled` and the `content` of their panel. `renderItem` and `renderContent` (React), or the `item` and `content` slots (Vue), draw them your way.

### Text for search engines

Only the open panel is drawn. When the text of every panel must be in the page, for search engines or for text typed into a hidden panel, give `keepMounted`: the others stay hidden on the page.

### Manual activation

By default the arrow keys open the tab they reach. `activation="manual"` only moves the focus, and Enter or Space opens it: better when a panel loads slowly.

## Accessibility

| Key | Does |
|---|---|
| Tab | Moves into the tabs, to the open one, and on to its panel. |
| ←, → | Moves to the previous or next tab (↑ and ↓ with `orientation="vertical"`). |
| Home, End | Goes to the first or last tab. |
| Enter, Space | Opens the focused tab, with `activation="manual"`. |

The tabs are a `tablist` of `tab`s, each panel a `tabpanel` named by its tab. Give the tabs a name with `aria-label`.

## Styling

| Part | Element | States |
|---|---|---|
| `tabs-root` | `<div>` | `data-orientation` |
| `tabs-list` | `<div>` | `data-orientation` |
| `tabs-trigger` | `<button>` | `data-state="active"` / `"inactive"`, `data-selected`, `data-disabled`, `data-focus` |
| `tabs-content` | `<div>` | `data-state`, `data-selected` |

## API

### Tabs

React:

Whole tabs in one element. Without `value` and `defaultValue` the first tab is open. Give it an `aria-label`: it goes to the row of tabs.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"]) => void` | Called with the value of the tab that opens. |
| `value` | `Item["value"] \| null` | The open tab, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `Item["value"] \| null` | The tab that is open at first, when `value` is not set. |
| `orientation` | `"horizontal" \| "vertical"` | Which arrow keys move between the tabs. Default `horizontal`. |
| `activation` | `"automatic" \| "manual"` | `automatic`: arrow keys open the tab they reach. `manual`: they only move the focus, and Enter or Space opens it; better when a panel loads slowly. Default `automatic`. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseTabsReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `items` (required) | `readonly Item[]` | The tabs: `value`, `label`, `disabled`, and the `content` of their panel. |
| `renderItem` | `(item: Item) => ReactNode` | Content of a tab. Default: its `label`. |
| `renderContent` | `(item: Item) => ReactNode` | Content of a panel. Default: its `content`. |
| `keepMounted` | `boolean` | Keeps every panel on the page, hidden while another one is open. Default false. |

Vue:

Whole tabs in one element. Without `v-model` and `default-value` the first tab is open. Give it an `aria-label`: it goes to the row of tabs.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Item["value"] \| null` | The open tab, for `v-model`. `null` for none. |
| `onUpdate:modelValue` | `(value: Item["value"]) => void` | Called with the value of the tab that opens. |
| `defaultValue` | `Item["value"] \| null` | The tab that is open at first, when `value` is not set. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `orientation` | `"horizontal" \| "vertical"` | Which arrow keys move between the tabs. Default `horizontal`. |
| `activation` | `"automatic" \| "manual"` | `automatic`: arrow keys open the tab they reach. `manual`: they only move the focus, and Enter or Space opens it; better when a panel loads slowly. Default `automatic`. |
| `api` | `UseTabsReturn \| TabsApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `items` (required) | `readonly Item[]` | The tabs: `value`, `label` and `disabled`; their panels come from slots. |
| `keepMounted` | `boolean` | Keeps every panel on the page, hidden while another one is open. Default false. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### TabsRoot

Holds the state. Renders a `<div>` around the tabs and the panels.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Value) => void` | Called with the value of the tab that opens. |
| `value` | `Value \| null` | The open tab, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `Value \| null` | The tab that is open at first, when `value` is not set. |
| `orientation` | `"horizontal" \| "vertical"` | Which arrow keys move between the tabs. Default `horizontal`. |
| `activation` | `"automatic" \| "manual"` | `automatic`: arrow keys open the tab they reach. `manual`: they only move the focus, and Enter or Space opens it; better when a panel loads slowly. Default `automatic`. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseTabsReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Value \| null` | The open tab, for `v-model`. `null` for none. |
| `onUpdate:modelValue` | `(value: Value) => void` | Called with the value of the tab that opens. |
| `defaultValue` | `Value \| null` | The tab that is open at first, when `value` is not set. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `orientation` | `"horizontal" \| "vertical"` | Which arrow keys move between the tabs. Default `horizontal`. |
| `activation` | `"automatic" \| "manual"` | `automatic`: arrow keys open the tab they reach. `manual`: they only move the focus, and Enter or Space opens it; better when a panel loads slowly. Default `automatic`. |
| `api` | `UseTabsReturn \| TabsApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### TabsList

React:

The row of tabs. Give it an `aria-label`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TabsTrigger

React:

One tab.

| Prop | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue` | Which panel it opens. |
| `disabled` | `boolean` | The tab cannot be opened; the keyboard skips it. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### TabsContent

React:

One panel.

| Prop | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue` | The value of its tab. |
| `keepMounted` | `boolean` | Keeps the panel on the page while another one is open, hidden. What is typed in it stays, and search engines see it. Default false: only the open panel is drawn. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useTabs

React:

The tabs without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue \| null` | The open tab; `null` for none. |
| `setValue` (required) | `(value: ItemValue) => void` | Opens a tab: the change handler is called. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getListProps` (required) | `() => HTMLAttributes<HTMLElement>` | The element around the tabs. Give it an `aria-label`. |
| `getTriggerProps` (required) | `(tab: { value: ItemValue; disabled?: boolean \| undefined; }) => HTMLAttributes<HTMLElement>` | Attributes for your trigger element. |
| `getContentProps` (required) | `(value: ItemValue) => HTMLAttributes<HTMLElement>` | Attributes for your content element. |

Vue:

The tabs without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue \| null` | The open tab; `null` for none. |
| `setValue` (required) | `(value: ItemValue) => void` | Opens a tab: the change handler is called. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getListProps` (required) | `() => HTMLAttributes` | The element around the tabs. Give it an `aria-label`. |
| `getTriggerProps` (required) | `(tab: { value: ItemValue; disabled?: boolean \| undefined; }) => HTMLAttributes` | Attributes for your trigger element. |
| `getContentProps` (required) | `(value: ItemValue) => HTMLAttributes` | Attributes for your content element. |
