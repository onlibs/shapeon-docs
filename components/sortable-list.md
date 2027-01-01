# SortableList

A list put in order by hand: drag an item, or move it with the keys from its handle.

React:

```tsx
import { SortableList } from '@shapeon/react/sortable-list'
import { useState } from 'react'

const tasks = [
  { value: 'call', label: 'Call the bank' },
  { value: 'report', label: 'Write the report' },
  { value: 'meet', label: 'Team meeting' },
]

export function Today() {
  const [order, setOrder] = useState(['call', 'report', 'meet'])
  return (
    <>
      <SortableList label="Today" items={tasks} value={order} onValueChange={setOrder} />
      <p>{order.join(', ')}</p>
    </>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { SortableList } from '@shapeon/vue/sortable-list'
import { ref } from 'vue'

const tasks = [
  { value: 'call', label: 'Call the bank' },
  { value: 'report', label: 'Write the report' },
  { value: 'meet', label: 'Team meeting' },
]
const order = ref(['call', 'report', 'meet'])
</script>

<template>
  <SortableList v-model="order" label="Today" :items="tasks" />
  <p>{{ order.join(', ') }}</p>
</template>
```

## When to use

Use `SortableList` when the order itself is the data: priorities, the steps of a plan, the columns of a table, the photos of a product. To choose some items out of many, use [CheckboxGroup](https://shapeon.onlibs.dev/components/checkbox-group); to sort rows by a field, use the headers of a [DataTable](https://shapeon.onlibs.dev/components/data-table).

## Examples

### Try the options

Choose the way the list runs and lock it, and copy the code: only what differs from the defaults is written.

### The order is yours

`value` (React) or `v-model` (Vue) is the order, as the values of the items. The list does not change your data: while an item is dragged it only shows where the item would go, and once it is put down it calls `onValueChange` with the new order. The second argument has `items`, the items in that order with your extra fields, and `move`: the `value`, the `item`, the place it came `from` and the place it went `to`, both counted from 0. Without a value it keeps its own order, from `defaultValue` or the order of `items`.

Items that the order leaves out come after it, in their own order; values that no item has are left out. So an item added to `items` shows at the end until it has a place.

### Dragging

An item is dragged by its handle, or by any part of it but its own controls: a field, a button or a link inside an item still works as it does. A mouse or a pen starts the drag once it moves a few pixels. A finger on the handle drags at once; a finger elsewhere on the item holds still for a moment first, so the page still scrolls under it. A copy of the item follows the pointer, and the item's place in the list shows where it will go. Escape puts it back.

Near an edge of the list, or of the box that scrolls it, the list scrolls on by itself.

### Places it may not go

`canMove` is asked for each place an item could go to, with the same `move` as above. A place it refuses is passed over: the keys go on to the next one, and a drag keeps the last place that was allowed. `disabled` on an item keeps it in its place; `disabled` on the list locks every item.

### In a form

With `name`, the order is sent as one hidden field for each item, in order, all under that name. A reset of the form brings back the order the list had at first.

### A row

`orientation="horizontal"` lays the items in a row, which scrolls when it is too long. The left and right arrows move an item, the way the row is read: in a page from right to left, the left arrow moves it on.

### Your own markup

The parts are `SortableListRoot`, `SortableListLabel`, `SortableListContent`, `SortableListItem` and `SortableListHandle`. An item takes its `item`; a handle goes inside its item. `useSortableList` gives their attributes for your own elements; then also render the root's parts for screen readers and the copy: `getInstructionsProps`, `getStatusProps` and `getOverlayProps`.

## Accessibility

| Key | Does |
|---|---|
| Space, Enter | On a handle: picks its item up, and puts it down. |
| ↓, ↑ | Moves the item held one place on or back, in a column. |
| →, ← | The same in a row; right to left with `dir="rtl"`. |
| Home, End | Moves it to the first or the last place. |
| Escape | Puts it back where it was. |
| Tab | Puts it back, and moves the focus on. |

The list is a `<ul>` named by its label, each item an `<li>`. A handle is a button named after its item ("Move Apples") that points at hidden instructions with `aria-describedby`. While an item is held, a live region says where it is: picked up, each place it moves to, put down or put back, as "position 2 of 5". The item held by the keys moves itself and keeps the focus on its handle; the copy that follows a pointer is hidden from screen readers. The words are in the texts of the provider, in English, Uzbek and Russian.

## Styling

| Part | Element | States |
|---|---|---|
| `sortable-list-root` | `<div>` | `data-orientation`, `data-dragging="pointer"` / `"keyboard"`, `data-disabled` |
| `sortable-list-label` | `<div>` | |
| `sortable-list-content` | `<ul>` | `data-orientation` |
| `sortable-list-item` | `<li>` | `data-value`, `data-dragging="pointer"` / `"keyboard"`, `data-disabled` |
| `sortable-list-handle` | `<button>` | `data-disabled` |
| `sortable-list-overlay` | `<div>` | the copy of the item that follows the pointer, with `data-drag-copy` |

The kit shows the place of an item dragged by a pointer as a dashed outline, and lifts an item held by the keys with a shadow and the accent colour. Items slide to their new places in 150 ms, and not at all for users who ask for less motion.

## API

### SortableList

A whole sortable list in one element.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][], details: SortableListChange<Item>) => void` | Called with the new order; `details.move` tells what moved, `null` after a form reset. |
| `items` (required) | `readonly Item[]` | The items, in any order: `value` puts them in order. |
| `value` | `Item["value"][]` | The order, as the items' values. Items it leaves out come after it, in their own order. |
| `defaultValue` | `Item["value"][]` | The order at first, when `value` is not set. A form reset returns to it. Default: the items' own order. |
| `orientation` | `DragAxis` | The way the list runs. Default `vertical`. |
| `disabled` | `boolean` | No item can be moved. |
| `canMove` | `(move: SortableMove<Item>) => boolean` | Whether an item may go to a place; a place it may not go to is passed over. |
| `name` | `string` | Sends the order with a form: one value per item, in order, under this name. |
| `form` | `string` | The id of the form it belongs to, when it is not inside it. |
| `api` | `UseSortableListReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | The name of the list, shown above it. |
| `renderItem` | `(item: Item) => ReactNode` | Content of an item, after its handle. Default: its text. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Item["value"][]` | The order, for `v-model`. |
| `onUpdate:modelValue` | `(value: Item["value"][], details: SortableListChange<Item>) => void` | The second argument tells what moved, or `move: null` after a form reset. |
| `form` | `string` | The id of the form it belongs to, when it is not inside it. |
| `defaultValue` | `Item["value"][]` | The order at first, when `value` is not set. A form reset returns to it. Default: the items' own order. |
| `disabled` | `boolean` | No item can be moved. |
| `items` (required) | `readonly Item[]` | The items, in any order: `value` puts them in order. |
| `name` | `string` | Sends the order with a form: one value per item, in order, under this name. |
| `orientation` | `DragAxis` | The way the list runs. Default `vertical`. |
| `canMove` | `(move: SortableMove<Item>) => boolean` | Whether an item may go to a place; a place it may not go to is passed over. |
| `api` | `UseSortableListReturn<Item> \| SortableListApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |
| `label` | `string` | The name of the list, shown above it. Or the `label` slot. |

### SortableListRoot

React:

Holds the state. Renders a `<div>` with what a screen reader is told, the place where the dragged copy goes, and the values of a form; without children, the list itself.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][], details: SortableListChange<Item>) => void` | Called with the new order; `details.move` tells what moved, `null` after a form reset. |
| `items` (required) | `readonly Item[]` | The items, in any order: `value` puts them in order. |
| `value` | `Item["value"][]` | The order, as the items' values. Items it leaves out come after it, in their own order. |
| `defaultValue` | `Item["value"][]` | The order at first, when `value` is not set. A form reset returns to it. Default: the items' own order. |
| `orientation` | `DragAxis` | The way the list runs. Default `vertical`. |
| `disabled` | `boolean` | No item can be moved. |
| `canMove` | `(move: SortableMove<Item>) => boolean` | Whether an item may go to a place; a place it may not go to is passed over. |
| `name` | `string` | Sends the order with a form: one value per item, in order, under this name. |
| `form` | `string` | The id of the form it belongs to, when it is not inside it. |
| `api` | `UseSortableListReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>` with what a screen reader is told, the place where the dragged copy goes, and the values of a form; without a slot, the list itself.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Item["value"][]` | The order, for `v-model`. |
| `onUpdate:modelValue` | `(value: Item["value"][], details: SortableListChange<Item>) => void` | The second argument tells what moved, or `move: null` after a form reset. |
| `form` | `string` | The id of the form it belongs to, when it is not inside it. |
| `defaultValue` | `Item["value"][]` | The order at first, when `value` is not set. A form reset returns to it. Default: the items' own order. |
| `disabled` | `boolean` | No item can be moved. |
| `items` (required) | `readonly Item[]` | The items, in any order: `value` puts them in order. |
| `name` | `string` | Sends the order with a form: one value per item, in order, under this name. |
| `orientation` | `DragAxis` | The way the list runs. Default `vertical`. |
| `canMove` | `(move: SortableMove<Item>) => boolean` | Whether an item may go to a place; a place it may not go to is passed over. |
| `api` | `UseSortableListReturn<Item> \| SortableListApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### SortableListLabel

React:

The name of the list.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SortableListContent

React:

The list: a `<ul>`. Without children, an item with a handle and its text for each item.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SortableListItem

React:

One item: an `<li>`, dragged from anywhere on it but its own controls. Give it its `item`.

| Prop | Type | Description |
|---|---|---|
| `item` (required) | `ItemData<ItemValue>` | The item it stands for, one of `items`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SortableListHandle

React:

The button that moves its item: dragged at once, or with the keys. Put it in an item.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useSortableList

React:

The sortable list without components. Spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `items` (required) | `Item[]` | The items as they are shown: in a drag, with the dragged one where it would go. |
| `value` (required) | `Item["value"][]` | The order now, as values. |
| `dragging` (required) | `Item \| null` | The item being dragged, or `null`. |
| `formValues` (required) | `string[]` | What the form gets: the values in order, as texts; none without `name`. |
| `instructions` (required) | `string` | The words of the instructions part: how to move an item with the keys. |
| `announcement` (required) | `string` | The words of the status part: what the list last said. |
| `setValue` (required) | `(order: Item["value"][]) => void` | Puts the list in an order, as a form reset does. |
| `settle` (required) | `() => void` | For the adapter, after the list is drawn: slides items into place and keeps the focus. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getContentProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your content element. |
| `getItemProps` (required) | `(props: SortableItemProps<Item>) => HTMLAttributes<HTMLElement>` | Attributes for your item element. |
| `getHandleProps` (required) | `(props: SortableItemProps<Item>) => HTMLAttributes<HTMLElement>` | Attributes for your handle element. |
| `getInstructionsProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your instructions element. |
| `getStatusProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your status element. |
| `getOverlayProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your overlay element. |
| `getHiddenInputProps` (required) | `(value: string) => HTMLAttributes<HTMLElement>` | Attributes for your hidden-input element. |

Vue:

The sortable list without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `items` (required) | `Item[]` | The items as they are shown: in a drag, with the dragged one where it would go. |
| `value` (required) | `Item["value"][]` | The order now, as values. |
| `dragging` (required) | `Item \| null` | The item being dragged, or `null`. |
| `formValues` (required) | `string[]` | What the form gets: the values in order, as texts; none without `name`. |
| `instructions` (required) | `string` | The words of the instructions part: how to move an item with the keys. |
| `announcement` (required) | `string` | The words of the status part: what the list last said. |
| `setValue` (required) | `(order: Item["value"][]) => void` | Puts the list in an order, as a form reset does. |
| `settle` (required) | `() => void` | For the adapter, after the list is drawn: slides items into place and keeps the focus. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getContentProps` (required) | `() => HTMLAttributes` | Attributes for your content element. |
| `getItemProps` (required) | `(props: SortableItemProps<Item>) => HTMLAttributes` | Attributes for your item element. |
| `getHandleProps` (required) | `(props: SortableItemProps<Item>) => HTMLAttributes` | Attributes for your handle element. |
| `getInstructionsProps` (required) | `() => HTMLAttributes` | Attributes for your instructions element. |
| `getStatusProps` (required) | `() => HTMLAttributes` | Attributes for your status element. |
| `getOverlayProps` (required) | `() => HTMLAttributes` | Attributes for your overlay element. |
| `getHiddenInputProps` (required) | `(value: string) => HTMLAttributes` | Attributes for your hidden-input element. |
