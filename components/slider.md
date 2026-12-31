# Slider

A number, or a range of two, chosen by dragging a thumb along a track or with the keys.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { Slider } from '@shapeon/react/slider'
import { useState } from 'react'

export function PriceFilter() {
  const [price, setPrice] = useState([100, 400])
  return (
    <Field label="Price">
      <Slider
        value={price}
        onValueChange={setPrice}
        max={500}
        step={10}
        formatOptions={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        showValue
      />
    </Field>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { Slider } from '@shapeon/vue/slider'
import { ref } from 'vue'

const price = ref([100, 400])
</script>

<template>
  <Field label="Price">
    <Slider
      v-model="price"
      :max="500"
      :step="10"
      :format-options="{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }"
      show-value
    />
  </Field>
</template>
```

## When to use

Use `Slider` when the exact number matters less than where it stands between two ends: a price range in a filter, a volume, a radius on a map. When people know the number they want, use [NumberInput](https://shapeon.onlibs.dev/components/number-input), which they can type into.

## Examples

### Try the options

Choose one number or a range, the step, the marks and the thumb, and copy the code: only what differs from the defaults is written.

### One number or a range

`value` (React) or `v-model` (Vue) is a number for one thumb and a list for several: `[100, 400]` draws two thumbs, and the change handler gets back the shape it was given. Without a value the thumb stands at `min`.

### Limits and steps

`min` and `max` default to 0 and 100, `step` to 1. Page Up and Page Down move by `largeStep`. With two thumbs, `minStepsBetweenThumbs` keeps that many steps between them.

### Numbers in their language

The value that screen readers hear, the value text and the marks are written in the language of the texts (`uz`: `1 000 so‘m`), with `formatOptions` as in `Intl.NumberFormat`: `{ style: 'currency', currency: 'UZS' }`, `{ style: 'percent' }`. The form gets the plain number.

### When the change is done

`onValueChange` (React) or `update:modelValue` (Vue) comes at each step of a drag. `onValueChangeEnd` (React) or `valueChangeEnd` (Vue) comes once, when the drag or the key press ends: the moment for a request to a server.

### Marks and the value

`marks` draws marks on the track with their numbers, and `showValue` writes the value next to it. With the parts, `SliderMarker` and `SliderValueText` take your own content.

### In a form

With `name`, the form sends each thumb's number under it: `price=100&price=400`. `disabled` sends nothing; `readOnly` (`readonly` in Vue) shows the value and sends it, but the thumbs do not move.

### Your own markup

The parts are `SliderRoot`, `SliderLabel`, `SliderControl`, `SliderTrack`, `SliderRange`, `SliderThumb`, `SliderValueText`, `SliderMarkerGroup` and `SliderMarker`; `useSlider` gives their attributes for your own elements.

## Accessibility

| Key | Does |
|---|---|
| ←, →, ↓, ↑ | Moves the focused thumb by one step. |
| Page Down, Page Up | Moves it by `largeStep`. |
| Home, End | Moves it to its lowest or highest value. |

Each thumb is a `slider` with `aria-valuemin`, `aria-valuemax`, `aria-valuenow` and the written value in `aria-valuetext`. In a `Field` the label names it, and the hint and the error describe it. The two thumbs of a range add their own names after the label: "Price, Minimum" and "Price, Maximum", from the texts, or `thumbLabels`. Outside a `Field`, give `aria-label`.

## Styling

| Part | Element | States |
|---|---|---|
| `slider-root` | `<div>` | `data-orientation`, `data-disabled`, `data-readonly`, `data-invalid`, `data-dragging` |
| `slider-label` | `<label>` | |
| `slider-control` | `<div>` | `data-orientation` |
| `slider-track` | `<div>` | `data-orientation` |
| `slider-range` | `<div>` | `data-orientation` |
| `slider-thumb` | `<div>` | `data-index`, `data-focus`, `data-dragging` |
| `slider-value-text` | `<span>` | |
| `slider-marker-group` | `<div>` | |
| `slider-marker` | `<span>` | `data-state="under-value"` / `"over-value"` / `"at-value"` |

A thumb's centre stands on its value: leave half a thumb of room at each end of the control, as the kit does with `--shapeon-slider-thumb`.

The marks stand out of the flow, each where its value is. Beside an upright slider the kit keeps room for four digits; for longer marks, such as prices, give `slider-marker-group` a wider `min-inline-size`.

## API

### Slider

React:

A whole slider in one element: one thumb for a number, two for a range `[from, to]`. Its name comes from a `Field`; outside one, give `aria-label`, or `thumbLabels` for a range.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Value) => void` | Called with the value at each step of a drag or a key: a number, or a list as it was given. |
| `onValueChangeEnd` | `(value: Value) => void` | Called once when a drag or a key press ends: the moment for a request to a server. |
| `value` | `Value` | The value: a number, or a list of numbers for several thumbs. Set it with the change handler to control it. |
| `defaultValue` | `Value` | The value at first, when `value` is not set. Default: `min`. |
| `min` | `number` | Default 0. |
| `max` | `number` | Default 100. |
| `step` | `number` | How much one arrow key or one step of the pointer moves. Default 1. |
| `largeStep` | `number` | How much Page Up and Page Down move. Default 10 steps. |
| `minStepsBetweenThumbs` | `number` | With several thumbs, how many steps stay between two of them. Default 0. |
| `orientation` | `"horizontal" \| "vertical"` | Default `horizontal`. |
| `thumbLabels` | `readonly string[]` | Names of the thumbs for screen readers, after the label: with two, default "Minimum" and "Maximum" in the language of the texts. |
| `locale` | `string` | The language the numbers are written in, for screen readers and `formatValue`. Default: that of the texts. |
| `formatOptions` | `Intl.NumberFormatOptions` | How the numbers are written: `{ style: 'currency', currency: 'UZS' }`, `{ style: 'percent' }`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `api` | `UseSliderReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` | `"div"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |
| `marks` | `readonly number[]` | Marks on the track at these values, with their numbers. |
| `showValue` | `boolean` | Writes the value next to the track. Default false. |

Vue:

A whole slider in one element: one thumb for a number, two for a range `[from, to]`. Its name comes from a `Field`; outside one, give `aria-label`, or `thumb-labels` for a range.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Value` | The value, for `v-model`: a number, or a list of numbers for several thumbs. |
| `onUpdate:modelValue` | `(value: Value) => void` | Called with the value at each step of a drag or a key. |
| `onValueChangeEnd` | `(value: Value) => void` | Called once when a drag or a key press ends. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `Value` | The value at first, when `value` is not set. Default: `min`. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `orientation` | `"horizontal" \| "vertical"` | Default `horizontal`. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but the thumbs do not move. |
| `locale` | `string` | The language the numbers are written in, for screen readers and `formatValue`. Default: that of the texts. |
| `min` | `number` | Default 0. |
| `max` | `number` | Default 100. |
| `step` | `number` | How much one arrow key or one step of the pointer moves. Default 1. |
| `formatOptions` | `Intl.NumberFormatOptions` | How the numbers are written: `{ style: 'currency', currency: 'UZS' }`, `{ style: 'percent' }`. |
| `largeStep` | `number` | How much Page Up and Page Down move. Default 10 steps. |
| `minStepsBetweenThumbs` | `number` | With several thumbs, how many steps stay between two of them. Default 0. |
| `thumbLabels` | `readonly string[]` | Names of the thumbs for screen readers, after the label: with two, default "Minimum" and "Maximum" in the language of the texts. |
| `api` | `UseSliderReturn \| SliderApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `marks` | `readonly number[]` | Marks on the track at these values, with their numbers. |
| `showValue` | `boolean` | Writes the value next to the track. Default false. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### SliderRoot

Holds the state. Renders a `<div>` around the label, the control and the value.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: Value) => void` | Called with the value at each step of a drag or a key: a number, or a list as it was given. |
| `onValueChangeEnd` | `(value: Value) => void` | Called once when a drag or a key press ends: the moment for a request to a server. |
| `value` | `Value` | The value: a number, or a list of numbers for several thumbs. Set it with the change handler to control it. |
| `defaultValue` | `Value` | The value at first, when `value` is not set. Default: `min`. |
| `min` | `number` | Default 0. |
| `max` | `number` | Default 100. |
| `step` | `number` | How much one arrow key or one step of the pointer moves. Default 1. |
| `largeStep` | `number` | How much Page Up and Page Down move. Default 10 steps. |
| `minStepsBetweenThumbs` | `number` | With several thumbs, how many steps stay between two of them. Default 0. |
| `orientation` | `"horizontal" \| "vertical"` | Default `horizontal`. |
| `thumbLabels` | `readonly string[]` | Names of the thumbs for screen readers, after the label: with two, default "Minimum" and "Maximum" in the language of the texts. |
| `locale` | `string` | The language the numbers are written in, for screen readers and `formatValue`. Default: that of the texts. |
| `formatOptions` | `Intl.NumberFormatOptions` | How the numbers are written: `{ style: 'currency', currency: 'UZS' }`, `{ style: 'percent' }`. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `api` | `UseSliderReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` | `"div"` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `Value` | The value, for `v-model`: a number, or a list of numbers for several thumbs. |
| `onUpdate:modelValue` | `(value: Value) => void` | Called with the value at each step of a drag or a key. |
| `onValueChangeEnd` | `(value: Value) => void` | Called once when a drag or a key press ends. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `Value` | The value at first, when `value` is not set. Default: `min`. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `orientation` | `"horizontal" \| "vertical"` | Default `horizontal`. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The value is shown and sent, but the thumbs do not move. |
| `locale` | `string` | The language the numbers are written in, for screen readers and `formatValue`. Default: that of the texts. |
| `min` | `number` | Default 0. |
| `max` | `number` | Default 100. |
| `step` | `number` | How much one arrow key or one step of the pointer moves. Default 1. |
| `formatOptions` | `Intl.NumberFormatOptions` | How the numbers are written: `{ style: 'currency', currency: 'UZS' }`, `{ style: 'percent' }`. |
| `largeStep` | `number` | How much Page Up and Page Down move. Default 10 steps. |
| `minStepsBetweenThumbs` | `number` | With several thumbs, how many steps stay between two of them. Default 0. |
| `thumbLabels` | `readonly string[]` | Names of the thumbs for screen readers, after the label: with two, default "Minimum" and "Maximum" in the language of the texts. |
| `api` | `UseSliderReturn \| SliderApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### SliderLabel

React:

A label of its own, outside a `Field`: a click on it moves the focus to the first thumb.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderControl

React:

The area that takes the pointer, around the track and the thumbs.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderTrack

React:

The line the thumbs move along.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderRange

React:

The filled part of the track: from the start to the thumb, or between two thumbs.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderThumb

React:

One thumb, with the input that the form sends inside it.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which thumb: 0 for the first. |
| `onFocus` | `FocusEventHandler<HTMLElement>` | Called when the thumb takes the focus. |
| `onBlur` | `FocusEventHandler<HTMLElement>` | Called when the thumb loses the focus. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderValueText

React:

The value written out; by default "25", or "10 – 40" for a range.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderMarkerGroup

React:

Around the marks on the track.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### SliderMarker

React:

A mark at a value of the track; by default its number.

| Prop | Type | Description |
|---|---|---|
| `value` (required) | `number` | Where it stands on the track. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useSlider

React:

The slider without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `SliderValue` | The value, in the shape the app gave: a number, or a list. |
| `values` (required) | `number[]` | The value of each thumb, in order: draw one thumb for each. |
| `dragging` (required) | `boolean` | Whether a thumb is being dragged. |
| `setValue` (required) | `(value: SliderValue) => void` | Sets the value: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the first thumb. |
| `formatValue` (required) | `(value: number) => string` | Writes a number as the slider does: in its language, with its `formatOptions`. |
| `thumbLabel` (required) | `(index: number) => string` | The name of a thumb of a range, such as "Minimum"; none with one thumb. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | A `<label>` of its own, outside a `Field`. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | The area that takes the pointer: around the track and the thumbs. |
| `getTrackProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your track element. |
| `getRangeProps` (required) | `() => HTMLAttributes<HTMLElement>` | The filled part of the track. |
| `getThumbProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your thumb element. |
| `getInputProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | The input that the form sends, one for each thumb. Render it inside the thumb. |
| `getValueTextProps` (required) | `() => HTMLAttributes<HTMLElement>` | The value written out, such as "25" or "1 000 – 5 000 so‘m". |
| `getMarkerGroupProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your marker-group element. |
| `getMarkerProps` (required) | `(value: number) => HTMLAttributes<HTMLElement>` | A mark on the track at `value`, such as a tick with its number. |

Vue:

The slider without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `SliderValue` | The value, in the shape the app gave: a number, or a list. |
| `values` (required) | `number[]` | The value of each thumb, in order: draw one thumb for each. |
| `dragging` (required) | `boolean` | Whether a thumb is being dragged. |
| `setValue` (required) | `(value: SliderValue) => void` | Sets the value: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the first thumb. |
| `formatValue` (required) | `(value: number) => string` | Writes a number as the slider does: in its language, with its `formatOptions`. |
| `thumbLabel` (required) | `(index: number) => string` | The name of a thumb of a range, such as "Minimum"; none with one thumb. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | A `<label>` of its own, outside a `Field`. |
| `getControlProps` (required) | `() => HTMLAttributes` | The area that takes the pointer: around the track and the thumbs. |
| `getTrackProps` (required) | `() => HTMLAttributes` | Attributes for your track element. |
| `getRangeProps` (required) | `() => HTMLAttributes` | The filled part of the track. |
| `getThumbProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your thumb element. |
| `getInputProps` (required) | `(index: number) => HTMLAttributes` | The input that the form sends, one for each thumb. Render it inside the thumb. |
| `getValueTextProps` (required) | `() => HTMLAttributes` | The value written out, such as "25" or "1 000 – 5 000 so‘m". |
| `getMarkerGroupProps` (required) | `() => HTMLAttributes` | Attributes for your marker-group element. |
| `getMarkerProps` (required) | `(value: number) => HTMLAttributes` | A mark on the track at `value`, such as a tick with its number. |
