# ToggleGroup

Buttons that stay pressed: one of them, or several with `multiple`.

React:

```tsx
import { ToggleGroup } from '@shapeon/react/toggle-group'
import { useState } from 'react'

const alignments = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
]

export function Alignment() {
  const [align, setAlign] = useState<string | null>('left')
  return (
    <ToggleGroup aria-label="Alignment" items={alignments} value={align} onValueChange={setAlign} />
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { ToggleGroup } from '@shapeon/vue/toggle-group'
import { ref } from 'vue'

const alignments = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Center' },
  { value: 'right', label: 'Right' },
]
const align = ref<string | null>('left')
</script>

<template>
  <ToggleGroup v-model="align" aria-label="Alignment" :items="alignments" />
</template>
```

## When to use

Use `ToggleGroup` for settings that take effect at once and sit close to what they change: the alignment of a text, bold and italic, a list or a grid view. It is not a form control: for a choice that a form sends, use [RadioGroup](https://shapeon.onlibs.dev/components/radio-group) or [CheckboxGroup](https://shapeon.onlibs.dev/components/checkbox-group). To switch between panels of content, use [Tabs](https://shapeon.onlibs.dev/components/tabs).

## Examples

### Try the options

Choose one pressed button or several, what a click on the pressed one does, and the direction, and copy the code: only what differs from the defaults is written.

### One or several

Without `multiple`, `value` (React) or `v-model` (Vue) is one value or `null`, and a click on the pressed button leaves none pressed; `deselectable={false}` keeps one pressed. With `multiple` the value is a list, in the order of `items`. The change handler's second argument has the whole items, with your extra fields.

### Items

Each item has a `value`, a `label`, and `disabled` for a button that cannot be pressed. A value that no item has presses nothing but stays in the value, after those of the items, so it is not lost while its item has not come yet; one that is not a string or a number is left out.

### Icons

`renderItem` (React) or the `item` slot (Vue) gives a button its own content, with its state. A button with only an icon needs a name: put an `aria-label` on the element inside it, or a hidden text.

### A column

`orientation="vertical"` stands the buttons in a column, and the up and down arrows move between them.

### Your own markup

The parts are `ToggleGroupRoot` and `ToggleGroupItem`; `useToggleGroup` gives their attributes for your own elements.

## Accessibility

| Key | Does |
|---|---|
| Tab | Moves the focus into the group: to the pressed button, else the first one that can be pressed; again, out of it. |
| →, ← | Next or previous button in a row, past those that cannot be pressed, and round from the last to the first (`loopFocus`). Right to left with `dir="rtl"`. |
| ↓, ↑ | The same in a column. |
| Home, End | The first or the last button. |
| Space, Enter | Presses the focused button. |

Without `multiple` the group is a `radiogroup` of `radio` buttons with `aria-checked`; with it, a `group` of buttons with `aria-pressed`. Name the group with `aria-label` or `aria-labelledby`. The arrows move the focus without pressing, as in a toolbar.

## Styling

| Part | Element | States |
|---|---|---|
| `toggle-group-root` | `<div>` | `data-orientation`, `data-disabled` |
| `toggle-group-item` | `<button>` | `data-state="on"` / `"off"`, `data-disabled`, `data-orientation` |

The kit fills a pressed button with the accent colour, so it differs by more than a shade.

## API

### ToggleGroup

A whole toggle group in one element. Name it with `aria-label`.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: ToggleGroupValue<Item, Multiple>, details: ToggleGroupChange<Item, Multiple>) => void` | Called with the new value: a list with `multiple`, else one value or `null` when none is pressed. `details` has the whole items, with your extra fields. |
| `items` (required) | `readonly Item[]` | The buttons: `value`, `label`, and `disabled` for one that cannot be pressed. |
| `multiple` | `Multiple` | Several buttons can be pressed: the value is a list. |
| `value` | `ToggleGroupValue<Item, Multiple>` | The pressed value: `null` for none, or a list with `multiple`. Set it together with the change handler to control it. |
| `defaultValue` | `ToggleGroupValue<Item, Multiple>` | Pressed at first, when `value` is not set. |
| `deselectable` | `boolean` | Without `multiple`: a click on the pressed button leaves none pressed. Default true. |
| `disabled` | `boolean` | No button can be pressed or take the focus. |
| `orientation` | `"horizontal" \| "vertical"` | How the buttons stand, and so which arrow keys move between them. Default `horizontal`. |
| `loopFocus` | `boolean` | The arrow keys go on from the last button to the first. Default true. |
| `id` | `string` | Id of the group. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `api` | `UseToggleGroupReturn<Item, Multiple>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `renderItem` | `(item: Item, state: ToggleGroupItemState) => ReactNode` | Content of a button. Default: the label of its item. Give icons a name with `aria-label`. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `ToggleGroupValue<Item, Multiple>` | The pressed value, for `v-model`: `null` for none, or a list with `multiple`. |
| `autofocus` | `boolean` | Moves the focus at first to the button that Tab reaches. |
| `onUpdate:modelValue` | `(value: ToggleGroupValue<Item, Multiple>, details: ToggleGroupChange<Item, Multiple>) => void` | The second argument has the whole items, with your extra fields. |
| `defaultValue` | `ToggleGroupValue<Item, Multiple>` | Pressed at first, when `value` is not set. |
| `multiple` | `Multiple` | Several buttons can be pressed: the value is a list. |
| `disabled` | `boolean` | No button can be pressed or take the focus. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `id` | `string` | Id of the group. |
| `items` (required) | `readonly Item[]` | The buttons: `value`, `label`, and `disabled` for one that cannot be pressed. |
| `orientation` | `"horizontal" \| "vertical"` | How the buttons stand, and so which arrow keys move between them. Default `horizontal`. |
| `deselectable` | `boolean` | Without `multiple`: a click on the pressed button leaves none pressed. Default true. |
| `loopFocus` | `boolean` | The arrow keys go on from the last button to the first. Default true. |
| `api` | `UseToggleGroupReturn<Item, Multiple> \| ToggleGroupApi<Item, Multiple, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### ToggleGroupRoot

React:

Holds the state. Renders a `<div>`; without children it shows a button for each item.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: ToggleGroupValue<Item, Multiple>, details: ToggleGroupChange<Item, Multiple>) => void` | Called with the new value: a list with `multiple`, else one value or `null` when none is pressed. `details` has the whole items, with your extra fields. |
| `items` (required) | `readonly Item[]` | The buttons: `value`, `label`, and `disabled` for one that cannot be pressed. |
| `multiple` | `Multiple` | Several buttons can be pressed: the value is a list. |
| `value` | `ToggleGroupValue<Item, Multiple>` | The pressed value: `null` for none, or a list with `multiple`. Set it together with the change handler to control it. |
| `defaultValue` | `ToggleGroupValue<Item, Multiple>` | Pressed at first, when `value` is not set. |
| `deselectable` | `boolean` | Without `multiple`: a click on the pressed button leaves none pressed. Default true. |
| `disabled` | `boolean` | No button can be pressed or take the focus. |
| `orientation` | `"horizontal" \| "vertical"` | How the buttons stand, and so which arrow keys move between them. Default `horizontal`. |
| `loopFocus` | `boolean` | The arrow keys go on from the last button to the first. Default true. |
| `id` | `string` | Id of the group. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `api` | `UseToggleGroupReturn<Item, Multiple>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>`; without a slot it shows a button for each item.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `ToggleGroupValue<Item, Multiple>` | The pressed value, for `v-model`: `null` for none, or a list with `multiple`. |
| `autofocus` | `boolean` | Moves the focus at first to the button that Tab reaches. |
| `onUpdate:modelValue` | `(value: ToggleGroupValue<Item, Multiple>, details: ToggleGroupChange<Item, Multiple>) => void` | The second argument has the whole items, with your extra fields. |
| `defaultValue` | `ToggleGroupValue<Item, Multiple>` | Pressed at first, when `value` is not set. |
| `multiple` | `Multiple` | Several buttons can be pressed: the value is a list. |
| `disabled` | `boolean` | No button can be pressed or take the focus. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default `ltr`. |
| `id` | `string` | Id of the group. |
| `items` (required) | `readonly Item[]` | The buttons: `value`, `label`, and `disabled` for one that cannot be pressed. |
| `orientation` | `"horizontal" \| "vertical"` | How the buttons stand, and so which arrow keys move between them. Default `horizontal`. |
| `deselectable` | `boolean` | Without `multiple`: a click on the pressed button leaves none pressed. Default true. |
| `loopFocus` | `boolean` | The arrow keys go on from the last button to the first. Default true. |
| `api` | `UseToggleGroupReturn<Item, Multiple> \| ToggleGroupApi<Item, Multiple, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### ToggleGroupItem

React:

One button. Without children it shows the label of its item.

| Prop | Type | Description |
|---|---|---|
| `item` (required) | `ItemData<ItemValue>` | The item from `items` that this button shows. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useToggleGroup

React:

The toggle group without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `ToggleGroupValue<Item, Multiple>` | The pressed value: a list with `multiple`, else one value or `null`. |
| `items` (required) | `Item[]` | The pressed items, with your extra fields, in the order of `items`. |
| `setValue` (required) | `(value: ToggleGroupValue<Item, Multiple>) => void` | Presses these values and no others: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the button that Tab reaches: the pressed one, or the first. |
| `getItemState` (required) | `(item: Item) => ToggleGroupItemState` | Whether a button is pressed, and whether it can be pressed. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | One button. |

Vue:

The toggle group without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `ToggleGroupValue<Item, Multiple>` | The pressed value: a list with `multiple`, else one value or `null`. |
| `items` (required) | `Item[]` | The pressed items, with your extra fields, in the order of `items`. |
| `setValue` (required) | `(value: ToggleGroupValue<Item, Multiple>) => void` | Presses these values and no others: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the button that Tab reaches: the pressed one, or the first. |
| `getItemState` (required) | `(item: Item) => ToggleGroupItemState` | Whether a button is pressed, and whether it can be pressed. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes` | One button. |
