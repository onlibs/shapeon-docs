# RadioGroup

One choice from a few, all of them on the screen.

React:

```tsx
import { RadioGroup } from '@shapeon/react/radio-group'
import { useState } from 'react'
import { deliveries } from './data'

export function Delivery() {
  const [price, setPrice] = useState(0)
  return (
    <div>
      <RadioGroup
        label="Delivery"
        name="delivery"
        items={deliveries}
        defaultValue="pickup"
        onValueChange={(_, { item }) => setPrice(item?.price ?? 0)}
        renderItem={(item) => `${item.label}, $${item.price}`}
      />
      <output>delivery: ${price}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { RadioGroup } from '@shapeon/vue/radio-group'
import { ref } from 'vue'
import { deliveries } from './data'

const price = ref(0)
</script>

<template>
  <div>
    <RadioGroup
      label="Delivery"
      name="delivery"
      :items="deliveries"
      default-value="pickup"
      @update:model-value="(_: unknown, { item }: { item: { price: number } | null }) => (price = item?.price ?? 0)"
    >
      <template #item="{ item }">{{ item.label }}, ${{ item.price }}</template>
    </RadioGroup>
    <output>delivery: ${{ price }}</output>
  </div>
</template>
```

## When to use

Use `RadioGroup` for two to five choices that people should compare at a glance: a delivery method, a plan. With more choices, use [Select](https://shapeon.onlibs.dev/components/select). For several at once, use [CheckboxGroup](https://shapeon.onlibs.dev/components/checkbox-group).

## Examples

### Items with more in them

`items` take `value`, `label` and `disabled`, plus your own fields. The change handler gives the whole item as its second argument, and `renderItem` (React) or the `item` slot (Vue) draws its content.

### In a form

Give `name`, and the form sends the selected value. `required` stops the form while nothing is selected. A form reset returns to `defaultValue`. A read-only group is sent but cannot be changed.

### Side by side

`orientation="horizontal"` sets `data-orientation` for your CSS.

## Accessibility

| Key | Does |
|---|---|
| Tab | Moves into the group, to the selected item or the first one, and out of it. |
| ↓ →, ↑ ← | Moves to the next or previous item and selects it. |
| Space | Selects the focused item. |

The group is a `radiogroup` named by its label. `aria-*` attributes go to the group; `autoFocus` focuses the selected item, or the first.

## Styling

| Part | Element | States |
|---|---|---|
| `radio-group-root` | `<div>` | `data-orientation`, `data-disabled`, `data-invalid`, `data-required` |
| `radio-group-label` | `<div>` | the same |
| `radio-group-item` | `<label>` | `data-state="checked"` / `"unchecked"`, `data-disabled`, `data-focus-visible` |
| `radio-group-item-control` | `<span>`, the circle | the same |
| `radio-group-item-label` | `<span>` | the same |
| `radio-group-item-input` | `<input type="radio">`, hidden | |

## API

### RadioGroup

A whole radio group in one element.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | Called with the new value; `details.item` is the whole item, with your extra fields. Both are `null` when the selection was cleared, for example by a form reset. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `value` | `Item["value"] \| null` | The selected value, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand. Told to screen readers and to CSS. Default `vertical`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseRadioGroupReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `renderItem` | `(item: Item) => ReactNode` | Content of the label of an item. Default: its text. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Item["value"] \| null` | The selected value, for `v-model`. `null` for none. |
| `autofocus` | `boolean` | Moves the focus at first to the selected item, or to the first one. |
| `onUpdate:modelValue` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | The second argument has the whole item, with your extra fields. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `name` | `string` | Sends the value with the form under this name. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand. Told to screen readers and to CSS. Default `vertical`. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `api` | `UseRadioGroupReturn<Item> \| RadioGroupApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `label` | `string` | Leave it out inside a `Field`, which has its own. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### RadioGroupRoot

React:

Holds the state. Renders a `<div>`; without children it shows every item.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | Called with the new value; `details.item` is the whole item, with your extra fields. Both are `null` when the selection was cleared, for example by a form reset. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `value` | `Item["value"] \| null` | The selected value, `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand. Told to screen readers and to CSS. Default `vertical`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseRadioGroupReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>`; without a slot it shows every item.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Item["value"] \| null` | The selected value, for `v-model`. `null` for none. |
| `autofocus` | `boolean` | Moves the focus at first to the selected item, or to the first one. |
| `onUpdate:modelValue` | `(value: Item["value"] \| null, details: { item: Item \| null; }) => void` | The second argument has the whole item, with your extra fields. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `Item["value"] \| null` | Selected at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` (required) | `readonly Item[]` | What to choose from: `value`, `label`, and `disabled` for one that cannot be chosen. |
| `name` | `string` | Sends the value with the form under this name. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand. Told to screen readers and to CSS. Default `vertical`. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `api` | `UseRadioGroupReturn<Item> \| RadioGroupApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### RadioGroupLabel

React:

The name of the group. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### RadioGroupItem

React:

One choice. Without children it shows the circle and the label of its item.

| Prop | Type | Description |
|---|---|---|
| `item` (required) | `ItemData<ItemValue>` | The item from `items` that this element shows. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### RadioGroupItemControl

React:

The circle. Draw it with `data-state`: `checked` or `unchecked`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### RadioGroupItemLabel

React:

The text of the item. Without children it is the label of the item.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useRadioGroup

React:

The radio group without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `Item["value"] \| null` | The selected value, `null` for none. |
| `item` (required) | `Item \| null` | The selected item, with your extra fields. |
| `setValue` (required) | `(value: Item["value"] \| null) => void` | Selects a value, `null` for none: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the selected item, or to the first one. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | The name of the group. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | The `<label>` around one item. |
| `getItemControlProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | The circle that is drawn. |
| `getItemLabelProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | Attributes for your item-label element. |
| `getItemInputProps` (required) | `(item: Item) => HTMLAttributes<HTMLElement>` | The native radio, hidden from the eye only. Render it inside the item. |

Vue:

The radio group without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `Item["value"] \| null` | The selected value, `null` for none. |
| `item` (required) | `Item \| null` | The selected item, with your extra fields. |
| `setValue` (required) | `(value: Item["value"] \| null) => void` | Selects a value, `null` for none: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the selected item, or to the first one. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | The name of the group. |
| `getItemProps` (required) | `(item: Item) => HTMLAttributes` | The `<label>` around one item. |
| `getItemControlProps` (required) | `(item: Item) => HTMLAttributes` | The circle that is drawn. |
| `getItemLabelProps` (required) | `(item: Item) => HTMLAttributes` | Attributes for your item-label element. |
| `getItemInputProps` (required) | `(item: Item) => HTMLAttributes` | The native radio, hidden from the eye only. Render it inside the item. |
