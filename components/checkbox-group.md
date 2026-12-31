# CheckboxGroup

Several choices under one name.

React:

```tsx
import { CheckboxGroup } from '@shapeon/react/checkbox-group'
import { useState } from 'react'
import { days } from './data'

export function WorkDays() {
  const [picked, setPicked] = useState<number[]>([1, 3])
  return (
    <div>
      <CheckboxGroup
        label="Days"
        name="days"
        items={days}
        value={picked}
        onValueChange={setPicked}
      />
      <output>value: {JSON.stringify(picked)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { CheckboxGroup } from '@shapeon/vue/checkbox-group'
import { ref } from 'vue'
import { days } from './data'

const picked = ref<number[]>([1, 3])
</script>

<template>
  <div>
    <CheckboxGroup v-model="picked" label="Days" name="days" :items="days" />
    <output>value: {{ JSON.stringify(picked) }}</output>
  </div>
</template>
```

## When to use

Use `CheckboxGroup` when any number of choices can be picked from a short list: days, topics, permissions. For exactly one, use [RadioGroup](https://shapeon.onlibs.dev/components/radio-group), or [Select](https://shapeon.onlibs.dev/components/select) for a longer list.

## Examples

### The value

The value is an array of the ticked items' values, always in the order of `items`, whatever order they were ticked in. A number value comes back as a number.

### In a form

Give `name`, and the form sends each ticked value under it: `days=1&days=3`. A form reset returns to `defaultValue`, or to the first value of a controlled group.

`required` marks the group with `data-required`, but HTML has no rule for "at least one": check that in your code before sending.

### Your own checkboxes

Without `items`, put your own `Checkbox` elements inside `CheckboxGroupRoot`, each with a `value`. A checkbox with `checked` instead, such as an "All" box, can stand in the group without being part of its value.

```tsx [React]
<CheckboxGroupRoot name="chores" value={chosen} onValueChange={setChosen}>
  <CheckboxGroupLabel>Chores</CheckboxGroupLabel>
  <Checkbox value="dishes">Dishes</Checkbox>
  <Checkbox value="laundry">Laundry</Checkbox>
</CheckboxGroupRoot>
```

```vue [Vue]
<CheckboxGroupRoot v-model="chosen" name="chores">
  <CheckboxGroupLabel>Chores</CheckboxGroupLabel>
  <Checkbox value="dishes">Dishes</Checkbox>
  <Checkbox value="laundry">Laundry</Checkbox>
</CheckboxGroupRoot>
```

### Side by side

`orientation="horizontal"` sets `data-orientation` for your CSS.

## Accessibility

Each checkbox is a tab stop of its own, and Space ticks the focused one. The group is a `group` named by its label, or by the label of the `Field` it is in.

## Styling

| Part | Element | States |
|---|---|---|
| `checkbox-group-root` | `<div>` | `data-orientation`, `data-disabled`, `data-invalid`, `data-required` |
| `checkbox-group-label` | `<div>` | |

Each item is a [Checkbox](https://shapeon.onlibs.dev/components/checkbox#styling), with its own parts.

## API

### CheckboxGroup

A whole checkbox group in one element.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][], details: { items: Item[]; }) => void` | Called with the ticked values; `details.items` are the ticked items, with your extra fields. |
| `items` (required) | `readonly Item[]` | The choices. Without them, put a `Checkbox` with a `value` for each into the root. |
| `value` | `readonly Item["value"][]` | The ticked values. Set it together with the change handler to control it. |
| `defaultValue` | `readonly Item["value"][]` | Ticked at first, when `value` is not set. A form reset returns to it, or without it to the first `value`. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand, for CSS. Default `vertical`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseCheckboxGroupReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `renderItem` | `(item: Item) => ReactNode` | Content of the label of an item. Default: its text. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `readonly Item["value"][]` | Ticked at first, when `value` is not set. A form reset returns to it, or without it to the first `value`. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `modelValue` | `readonly Item["value"][]` | The ticked values, for `v-model`. |
| `onUpdate:modelValue` | `(value: Item["value"][], details: { items: Item[]; }) => void` | The second argument has the ticked items, with your extra fields. |
| `items` (required) | `readonly Item[]` | The choices. Without them, put a `Checkbox` with a `value` for each into the root. |
| `name` | `string` | Sends the value with the form under this name. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand, for CSS. Default `vertical`. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `api` | `UseCheckboxGroupReturn<Item> \| CheckboxGroupApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `label` | `string` | Leave it out inside a `Field`, which has its own. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### CheckboxGroupRoot

React:

Holds the state. Renders a `<div>`; without children it shows a `Checkbox` for every item. A `Checkbox` with a `value` inside it belongs to the group.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Item["value"][], details: { items: Item[]; }) => void` | Called with the ticked values; `details.items` are the ticked items, with your extra fields. |
| `items` | `readonly Item[]` | The choices. Without them, put a `Checkbox` with a `value` for each into the root. |
| `value` | `readonly Item["value"][]` | The ticked values. Set it together with the change handler to control it. |
| `defaultValue` | `readonly Item["value"][]` | Ticked at first, when `value` is not set. A form reset returns to it, or without it to the first `value`. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand, for CSS. Default `vertical`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseCheckboxGroupReturn<Item>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>`; without a slot it shows a `Checkbox` for every item. A `Checkbox` with a `value` inside it belongs to the group.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `readonly Item["value"][]` | The ticked values, for `v-model`. |
| `onUpdate:modelValue` | `(value: Item["value"][], details: { items: Item[]; }) => void` | The second argument has the ticked items, with your extra fields. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `readonly Item["value"][]` | Ticked at first, when `value` is not set. A form reset returns to it, or without it to the first `value`. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `items` | `readonly Item[]` | The choices. Without them, put a `Checkbox` with a `value` for each into the root. |
| `name` | `string` | Sends the value with the form under this name. |
| `orientation` | `"horizontal" \| "vertical"` | How the items stand, for CSS. Default `vertical`. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `api` | `UseCheckboxGroupReturn<Item> \| CheckboxGroupApi<Item, HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### CheckboxGroupLabel

React:

The name of the group. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useCheckboxGroup

React:

The checkbox group without components. Spread the attributes on your own elements, and give `state` to `inGroup()` of each checkbox, or put `Checkbox` components into `CheckboxGroupRoot`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `Item["value"][]` | The ticked values, in the order of `items`. |
| `items` (required) | `Item[]` | The ticked items, with your extra fields. Empty without `items`. |
| `setValue` (required) | `(value: Item["value"][]) => void` | Ticks these values and no others: the change handler is called. |
| `state` (required) | `CheckboxGroupState` | What a `Checkbox` in the group takes over. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | The name of the group. |

Vue:

The checkbox group without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `Item["value"][]` | The ticked values, in the order of `items`. |
| `items` (required) | `Item[]` | The ticked items, with your extra fields. Empty without `items`. |
| `setValue` (required) | `(value: Item["value"][]) => void` | Ticks these values and no others: the change handler is called. |
| `state` (required) | `CheckboxGroupState` | What a `Checkbox` in the group takes over. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | The name of the group. |
