# RatingGroup

A rating with stars, chosen with the pointer or the arrow keys.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { RatingGroup } from '@shapeon/react/rating-group'
import { useState } from 'react'

export function Review() {
  const [rating, setRating] = useState<number | null>(3.5)
  return (
    <Field label="Your rating">
      <RatingGroup name="rating" value={rating} onValueChange={setRating} allowHalf />
    </Field>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { RatingGroup } from '@shapeon/vue/rating-group'
import { ref } from 'vue'

const rating = ref<number | null>(3.5)
</script>

<template>
  <Field label="Your rating">
    <RatingGroup v-model="rating" name="rating" allow-half />
  </Field>
</template>
```

## When to use

Use `RatingGroup` for a score on a short scale: a review of a product, of a courier, of a call. For a choice between named options, use [RadioGroup](https://shapeon.onlibs.dev/components/radio-group); for a number on a long scale, [Slider](https://shapeon.onlibs.dev/components/slider).

## Examples

### Try the options

Choose how many stars, a rating at first, halves and the look of a star, and copy the code: only what differs from the defaults is written.

### The rating

`value` (React) or `v-model` (Vue) is a number from 1 to `count`, or `null` for none. The change handler gets `null` when the rating is gone: the arrow keys went below the first star, or the form was reset. A value outside the stars comes down to the last one; one that is not a number is none.

### Stars and halves

`count` sets how many stars there are: 5 by default, a whole number from 1 to 100. With `allowHalf` the first half of a star chooses half of it, and the arrow keys move by halves; a value such as 3.3 snaps to 3.5. Without it, it snaps to a whole star.

### What the pointer shows

While the pointer is over the stars they show the rating a click would choose. `hoveredValue` from the hook tells it, for words such as "Good" next to the stars.

### In a form

With `name`, the form sends the rating under it: `rating=3.5`. With no rating it sends nothing, as a radio group with none chosen. `required` stops the form while there is no rating, and the browser asks for one in its own words. `disabled` sends nothing; `readOnly` (`readonly` in Vue) shows the rating and sends it, but it cannot change.

### Your own markup

The parts are `RatingGroupRoot`, `RatingGroupLabel`, `RatingGroupControl` and `RatingGroupItem`; `useRatingGroup` gives their attributes for your own elements. `RatingGroupControl` holds the input the form sends: keep it around the stars.

## Accessibility

| Key | Does |
|---|---|
| →, ↓ | Raises the rating by a star, or a half with `allowHalf`. |
| ←, ↑ | Lowers it; below the first star there is none. |
| Home, End | One star, or every star. |
| Space | Chooses the focused star when there is no rating yet. |

The stars are a `radiogroup` of `radio` elements, and only the star of the rating takes the focus with Tab. Each star is named for screen readers from the texts: "3 stars", "3,5 yulduz", "2 звезды". In a `Field` the label names the group, a click on it moves the focus to the stars, and the hint and the error describe it. Outside a `Field`, give `label` or `aria-label`.

## Styling

| Part | Element | States |
|---|---|---|
| `rating-group-root` | `<div>` | `data-disabled`, `data-readonly`, `data-invalid` |
| `rating-group-label` | `<label>` | `data-disabled`, `data-readonly`, `data-invalid` |
| `rating-group-control` | `<div>` | `data-disabled`, `data-readonly`, `data-invalid` |
| `rating-group-item` | `<span>` | `data-highlighted`, `data-half`, `data-checked`, `data-disabled`, `data-readonly` |
| `rating-group-input` | `<input>` | |

An empty `rating-group-item` is drawn by the kit; put your own icon in it and draw it with `data-highlighted`, and `data-half` for a half. The kit draws an empty star as an outline, as visible as the border of a field, and a filled one solid. Change them with `--shapeon-rating-size`, `--shapeon-rating-fill`, `--shapeon-rating-empty` and the shape with `--shapeon-icon-star` and `--shapeon-icon-star-outline`.

## API

### RatingGroup

A whole rating in one element.

React:

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: number \| null) => void` | Called with the new rating. `null` when there is none any more: the arrow keys went below the first star, or a form was reset. |
| `value` | `number \| null` | The rating: from 1 to `count`, in halves with `allowHalf`; `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `number \| null` | The rating at first, when `value` is not set. A form reset returns to it. |
| `count` | `number` | How many stars. Default 5, at most 100. |
| `allowHalf` | `boolean` | Halves can be chosen: with the pointer on the first half of a star, and with the arrow keys. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseRatingGroupReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own; without either, give `aria-label`. |

Vue:

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `number \| null` | The rating, for `v-model`. `null` for none. |
| `autofocus` | `boolean` | Moves the focus at first to the star of the rating, or to the first one. |
| `onUpdate:modelValue` | `(value: number \| null) => void` | Called with the new rating; `null` when there is none any more. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `number \| null` | The rating at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `count` | `number` | How many stars. Default 5, at most 100. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The rating is shown and sent, but cannot be changed. |
| `allowHalf` | `boolean` | Halves can be chosen: with the pointer on the first half of a star, and with the arrow keys. |
| `api` | `UseRatingGroupReturn \| RatingGroupApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `label` | `string` | Leave it out inside a `Field`, which has its own; without either, give `aria-label`. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### RatingGroupRoot

React:

Holds the state. Renders a `<div>`; without children it shows the stars.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: number \| null) => void` | Called with the new rating. `null` when there is none any more: the arrow keys went below the first star, or a form was reset. |
| `value` | `number \| null` | The rating: from 1 to `count`, in halves with `allowHalf`; `null` for none. Set it together with the change handler to control it. |
| `defaultValue` | `number \| null` | The rating at first, when `value` is not set. A form reset returns to it. |
| `count` | `number` | How many stars. Default 5, at most 100. |
| `allowHalf` | `boolean` | Halves can be chosen: with the pointer on the first half of a star, and with the arrow keys. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseRatingGroupReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |

Vue:

Holds the state. Renders a `<div>`; without a slot it shows the stars.

| Prop | Type | Description |
|---|---|---|
| `modelValue` | `number \| null` | The rating, for `v-model`. `null` for none. |
| `autofocus` | `boolean` | Moves the focus at first to the star of the rating, or to the first one. |
| `onUpdate:modelValue` | `(value: number \| null) => void` | Called with the new rating; `null` when there is none any more. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `defaultValue` | `number \| null` | The rating at first, when `value` is not set. A form reset returns to it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `count` | `number` | How many stars. Default 5, at most 100. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `readonly` | `boolean` | The rating is shown and sent, but cannot be changed. |
| `allowHalf` | `boolean` | Halves can be chosen: with the pointer on the first half of a star, and with the arrow keys. |
| `api` | `UseRatingGroupReturn \| RatingGroupApi<HTMLAttributes>` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the start, or never. |
| `as` | `As` | Render another element or component instead, e.g. `:as="RouterLink"` or `:as="Button"`. Its root must be one DOM element. |

### RatingGroupLabel

React:

A label of its own, outside a `Field`: a click on it moves the focus to the stars.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### RatingGroupControl

React:

Around the stars, with the input that the form sends. Without children it shows every star.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### RatingGroupItem

React:

One star. Empty, the kit draws it; draw your own with `data-highlighted`, and `data-half` for a half.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which star, from 1. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useRatingGroup

React:

The rating without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `number \| null` | The rating, `null` for none. |
| `hoveredValue` (required) | `number \| null` | The rating under the pointer, `null` while it is not over the stars: what a click would choose. |
| `count` (required) | `number` | How many stars there are. |
| `items` (required) | `number[]` | The stars, from 1 to `count`: draw one item for each. |
| `setValue` (required) | `(value: number \| null) => void` | Sets the rating, `null` for none: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the star of the rating, or to the first one. |
| `formatValue` (required) | `(value: number) => string` | Writes a rating in the language of the texts: "3,5". |
| `getItemState` (required) | `(index: number) => RatingGroupItemState` | What a star shows: filled, filled by half, the star of the rating. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | A `<label>` of its own, outside a `Field`: a click on it moves the focus to the stars. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the stars: the group that screen readers name. |
| `getItemProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | One star, from 1. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | The input that the form sends. Render it inside the control. |

Vue:

The rating without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `number \| null` | The rating, `null` for none. |
| `hoveredValue` (required) | `number \| null` | The rating under the pointer, `null` while it is not over the stars: what a click would choose. |
| `count` (required) | `number` | How many stars there are. |
| `items` (required) | `number[]` | The stars, from 1 to `count`: draw one item for each. |
| `setValue` (required) | `(value: number \| null) => void` | Sets the rating, `null` for none: the change handler is called. |
| `focus` (required) | `() => void` | Moves the focus to the star of the rating, or to the first one. |
| `formatValue` (required) | `(value: number) => string` | Writes a rating in the language of the texts: "3,5". |
| `getItemState` (required) | `(index: number) => RatingGroupItemState` | What a star shows: filled, filled by half, the star of the rating. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | A `<label>` of its own, outside a `Field`: a click on it moves the focus to the stars. |
| `getControlProps` (required) | `() => HTMLAttributes` | Around the stars: the group that screen readers name. |
| `getItemProps` (required) | `(index: number) => HTMLAttributes` | One star, from 1. |
| `getInputProps` (required) | `() => HTMLAttributes` | The input that the form sends. Render it inside the control. |
