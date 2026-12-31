# Accordion

Sections that open and close under their headings: questions and answers, filters, long settings.

React:

```tsx
import { Accordion } from '@shapeon/react/accordion'

const questions = [
  { value: 'delivery', label: 'How long is the delivery?', content: 'Two days in Tashkent.' },
  { value: 'payment', label: 'How can I pay?', content: 'By card or in cash.' },
  { value: 'return', label: 'Can I return an order?', content: 'Within fourteen days.' },
]

export function Questions() {
  return <Accordion items={questions} />
}
```

Vue:

```vue
<script setup lang="ts">
import { Accordion } from '@shapeon/vue/accordion'

const questions = [
  { value: 'delivery', label: 'How long is the delivery?', content: 'Two days in Tashkent.' },
  { value: 'payment', label: 'How can I pay?', content: 'By card or in cash.' },
  { value: 'return', label: 'Can I return an order?', content: 'Within fourteen days.' },
]
</script>

<template>
  <Accordion :items="questions" />
</template>
```

## When to use

Use `Accordion` when people read one or a few sections of many and the page would be long with all of them open: questions and answers, the filters of a catalog. When each section is one view of the same thing, use [Tabs](https://shapeon.onlibs.dev/components/tabs); when everything must be read, leave it open.

## Examples

### Try the options

Choose the item open at first, one open or several, and copy the code: only what differs from the defaults is written.

### Which items are open

`value` is a list of the open items, also with one at a time. Without `value` or `defaultValue` none is open.

### Several at once

By default opening one item closes the one that was open. With `multiple`, each opens and closes on its own.

### One that stays open

With one item at a time its trigger closes it again. `collapsible={false}` (React) or `:collapsible="false"` (Vue) keeps one open once one is: its trigger then says with `aria-disabled` that it cannot be pressed.

### Content

`items` take `value`, `label`, `disabled` and their `content`. `renderItem` and `renderContent` (React), or the `item` and `content` slots (Vue), draw them your way.

### Headings

Each trigger stands in a heading, so the items are in the page's outline and screen readers jump between them. It is an `<h3>`; `headingLevel` sets the level that fits the page, 2 to 6. With the parts, `AccordionHeading` takes `as="h2"`.

### Text for search engines

Only open items draw their content. When all of it must be in the page, for search engines or for text typed into a closed item, give `keepMounted`: the content of closed items stays on the page, hidden.

### Your own markup

The parts are `AccordionRoot`, `AccordionItem`, `AccordionHeading`, `AccordionTrigger`, `AccordionContent` and `AccordionIndicator`; `useAccordion` gives their attributes for your own elements.

## Accessibility

| Key | Does |
|---|---|
| Tab | Moves to the next trigger, or into open content. |
| Enter, Space | Opens or closes the focused item. |
| ↓, ↑ | Moves to the next or previous trigger. |
| Home, End | Goes to the first or last trigger. |

Each trigger is a `button` in a heading with `aria-expanded`, and `aria-controls` while its item is open. The content is no `region` landmark: with many items open, one landmark each would crowd the list that screen readers jump through (WAI-ARIA advises against it), and the heading already names the item. Give `role="region"` and `aria-labelledby` to an `AccordionContent` yourself when a few large sections need it. A disabled item's trigger is a disabled button.

## Styling

| Part | Element | States |
|---|---|---|
| `accordion-root` | `<div>` | |
| `accordion-item` | `<div>` | `data-state="open"` / `"closed"`, `data-disabled`, `data-focus` |
| `accordion-heading` | `<h3>` | |
| `accordion-trigger` | `<button>` | `data-state`, `data-focus`, `aria-disabled` when it stays open |
| `accordion-content` | `<div>` | `data-state`, `hidden` when closed |
| `accordion-indicator` | `<span>` | `data-state`: turn a chevron with `[data-state="open"]` |

## API

### Accordion

A whole accordion in one element. Each trigger stands in a heading and ends with an `AccordionIndicator` for a chevron.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][]) => void` | Called with the values of the items that are open now. |
| `value` | `readonly Item["value"][]` | The open items. Set it together with the change handler to control it. |
| `defaultValue` | `readonly Item["value"][]` | The items that are open at first, when `value` is not set. Default: none. |
| `multiple` | `boolean` | Several items can be open at once. Default false: opening one closes the one that was open. |
| `collapsible` | `boolean` | With one item open at a time, its trigger closes it again. Default true. With false, once one is open, one stays open, and its trigger says that it cannot be pressed. |
| `disabled` | `boolean` | No item opens or closes. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text. Default: that of the page. |
| `api` | `UseAccordionReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `items` (required) | `readonly Item[]` | The items: `value`, `label`, `disabled`, and their `content`. |
| `renderItem` | `(item: Item) => ReactNode` | Content of a trigger. Default: its `label`. |
| `renderContent` | `(item: Item) => ReactNode` | Content of an open item. Default: its `content`. |
| `keepMounted` | `boolean` | Keeps the content of closed items on the page, hidden. Default false. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | The level of the headings around the triggers, 2 to 6, by the page's outline. Default 3. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Item["value"][]` | The open items, for `v-model`. |
| `onUpdate:modelValue` | `(value: Item["value"][]) => void` | Called with the values of the items that are open now. |
| `defaultValue` | `readonly Item["value"][]` | The items that are open at first, when `value` is not set. Default: none. |
| `multiple` | `boolean` | Several items can be open at once. Default false: opening one closes the one that was open. |
| `collapsible` | `boolean` | With one item open at a time, its trigger closes it again. Default true. With false, once one is open, one stays open, and its trigger says that it cannot be pressed. |
| `disabled` | `boolean` | No item opens or closes. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text. Default: that of the page. |
| `api` | `UseAccordionReturn \| AccordionApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `items` (required) | `readonly Item[]` | The items: `value`, `label`, `disabled`, and their `content`. |
| `keepMounted` | `boolean` | Keeps the content of closed items on the page, hidden. Default false. |
| `headingLevel` | `2 \| 3 \| 4 \| 5 \| 6` | The level of the headings around the triggers, 2 to 6, by the page's outline. Default 3. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### AccordionRoot

Holds the state. Renders a `<div>` around the items.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Value[]) => void` | Called with the values of the items that are open now. |
| `value` | `readonly Value[]` | The open items. Set it together with the change handler to control it. |
| `defaultValue` | `readonly Value[]` | The items that are open at first, when `value` is not set. Default: none. |
| `multiple` | `boolean` | Several items can be open at once. Default false: opening one closes the one that was open. |
| `collapsible` | `boolean` | With one item open at a time, its trigger closes it again. Default true. With false, once one is open, one stays open, and its trigger says that it cannot be pressed. |
| `disabled` | `boolean` | No item opens or closes. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text. Default: that of the page. |
| `api` | `UseAccordionReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Value[]` | The open items, for `v-model`. |
| `onUpdate:modelValue` | `(value: Value[]) => void` | Called with the values of the items that are open now. |
| `defaultValue` | `readonly Value[]` | The items that are open at first, when `value` is not set. Default: none. |
| `multiple` | `boolean` | Several items can be open at once. Default false: opening one closes the one that was open. |
| `collapsible` | `boolean` | With one item open at a time, its trigger closes it again. Default true. With false, once one is open, one stays open, and its trigger says that it cannot be pressed. |
| `disabled` | `boolean` | No item opens or closes. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text. Default: that of the page. |
| `api` | `UseAccordionReturn \| AccordionApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### AccordionItem

React:

One item: its heading with the trigger, and its content.

| Prop | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue` | Which item it is. Unique in the accordion. |
| `disabled` | `boolean` | The item does not open or close; the keyboard skips its trigger. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AccordionHeading

React:

The heading around the trigger: an `<h3>`, or another level with `as="h2"`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AccordionTrigger

React:

The button that opens and closes its item.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AccordionContent

React:

What its item shows when it is open.

| Prop | Type | Description |
|---|---|---|
| `keepMounted` | `boolean` | Keeps the content on the page while its item is closed, hidden. What is typed in it stays, and search engines see it. Default false: only open items draw their content. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### AccordionIndicator

React:

A mark that follows its item, such as a chevron: `data-state` is `open` or `closed`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useAccordion

React:

The accordion without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue[]` | The open items. |
| `setValue` (required) | `(value: readonly ItemValue[]) => void` | Opens these items and closes the others: the change handler is called. |
| `isOpen` (required) | `(value: ItemValue) => boolean` | Whether the item is open. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getItemProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes<HTMLElement>` | Around one item: its heading and its content. |
| `getHeadingProps` (required) | `() => HTMLAttributes<HTMLElement>` | The heading around the trigger, such as an `<h3>`: it puts the item in the page's outline. |
| `getTriggerProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes<HTMLElement>` | The button that opens and closes the item. |
| `getContentProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes<HTMLElement>` | What the item shows when it is open. |
| `getIndicatorProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes<HTMLElement>` | A mark that follows the item, such as a chevron that turns. Hidden from screen readers. |

Vue:

The accordion without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `ItemValue[]` | The open items. |
| `setValue` (required) | `(value: readonly ItemValue[]) => void` | Opens these items and closes the others: the change handler is called. |
| `isOpen` (required) | `(value: ItemValue) => boolean` | Whether the item is open. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getItemProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes` | Around one item: its heading and its content. |
| `getHeadingProps` (required) | `() => HTMLAttributes` | The heading around the trigger, such as an `<h3>`: it puts the item in the page's outline. |
| `getTriggerProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes` | The button that opens and closes the item. |
| `getContentProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes` | What the item shows when it is open. |
| `getIndicatorProps` (required) | `(item: AccordionItemOptions) => HTMLAttributes` | A mark that follows the item, such as a chevron that turns. Hidden from screen readers. |
