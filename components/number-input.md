# NumberInput

A number, with limits, steps and the formatting of your choice.

React:

```tsx
import { NumberInput } from '@shapeon/react/number-input'
import { useState } from 'react'

const usd = { style: 'currency', currency: 'USD' } as const

export function Order() {
  const [guests, setGuests] = useState<number | null>(2)
  const [price, setPrice] = useState<number | null>(1234.5)
  return (
    <div className="stack">
      <NumberInput
        label="Guests"
        name="guests"
        min={1}
        max={10}
        value={guests}
        onValueChange={setGuests}
      />
      <NumberInput
        label="Price"
        name="price"
        formatOptions={usd}
        step={0.5}
        value={price}
        onValueChange={setPrice}
      />
      <output>
        guests: {String(guests)}, price: {String(price)}
      </output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { NumberInput } from '@shapeon/vue/number-input'
import { ref } from 'vue'

const usd = { style: 'currency', currency: 'USD' } as const
const guests = ref<number | null>(2)
const price = ref<number | null>(1234.5)
</script>

<template>
  <div class="stack">
    <NumberInput v-model="guests" label="Guests" name="guests" :min="1" :max="10" />
    <NumberInput v-model="price" label="Price" name="price" :format-options="usd" :step="0.5" />
    <output>guests: {{ String(guests) }}, price: {{ String(price) }}</output>
  </div>
</template>
```

## When to use

Use `NumberInput` for an amount that people type or step: a quantity, a price, a percent. For digits that are not an amount (a phone, a card, a code), use [MaskInput](https://shapeon.onlibs.dev/components/mask-input) or [PinInput](https://shapeon.onlibs.dev/components/pin-input): leading zeros matter there, and no one steps a phone number up.

## Examples

### Try the options

Choose how the number is written, the step of the buttons and the state, and copy the code: only what differs from the defaults is written.

### The value

The value is a number, or `null` when the input is empty. `onValueChange` is called while typing too, and the value is always inside `min` and `max`. Without limits it stays inside the safe integer range, where numbers keep all their digits.

Text that is not finished yet (`1.`, `-`, `007`) is not rewritten while it means the same number. Text out of range is brought back when the input loses focus or on Enter.

### Formatting

`formatOptions` takes the options of `Intl.NumberFormat`: a currency, a percent, the digits after the point. `locale` comes from [`ShapeonProvider`](https://shapeon.onlibs.dev/guide/texts), else `en-US`, so the server and the browser write the same. Typed text is read strictly: the signs between thousands count only where they belong, so `1,5` in English is not read as 15, and a text that is no whole number gives no value.

```tsx [React]
<NumberInput label="Price" formatOptions={{ style: 'currency', currency: 'USD' }} defaultValue={1234.5} />
```

```vue [Vue]
<NumberInput label="Price" :format-options="{ style: 'currency', currency: 'USD' }" :default-value="1234.5" />
```

### In Uzbek and Russian

With `uz` or `ru` texts, Shapeon writes and reads the number itself, the same in every browser: `1 234 567,50 so‘m`, `12,5%`. People can type `1234,5` or `1234.5`, with spaces between thousands or without. A text that could mean two numbers, such as `1,234.5`, is not read at all, rather than read wrong. See [Texts and languages](https://shapeon.onlibs.dev/guide/texts#numbers-in-every-browser).

### In a form

Give `name`, and the form sends the plain number through a hidden input: `price=1234.5`, never the `$1,234.50` on the screen. A form reset returns to `defaultValue`, or to the first value of a controlled input.

### Refusing a value

If your change handler keeps the old value, the input stays on it, as everywhere in Shapeon. A value from your code that is out of range is not changed; the input is marked `aria-invalid` instead.

## Accessibility

| Key | Does |
|---|---|
| ↑, ↓ | Adds or takes away one `step`. |
| Shift + ↑ / ↓ | Ten steps. |
| Alt + ↑ / ↓ | A tenth of a step. |
| Home, End | Goes to `min` or `max`, when they are set. |
| Enter | Brings the typed text into range. |

The input is a `spinbutton`. The + and − buttons are not tab stops, since the arrow keys do the same; screen readers can still press them. Their names are `incrementLabel` and `decrementLabel`; a button with words in it is named by those words.

## Styling

| Part | Element | States |
|---|---|---|
| `number-input-root` | `<div>` | `data-disabled`, `data-invalid`, `data-focus` |
| `number-input-label` | `<label>` | `data-disabled`, `data-invalid`, `data-required`, `data-focus` |
| `number-input-control` | `<div>`, around the input and buttons | `data-disabled`, `data-invalid`, `data-focus` |
| `number-input-input` | `<input>` | `data-disabled`, `data-invalid` |
| `number-input-increment-trigger` | `<button>` | `data-disabled` |
| `number-input-decrement-trigger` | `<button>` | `data-disabled` |

## API

### NumberInput

React:

A whole number input in one element. ARIA attributes, `tabIndex`, `autoFocus` and focus handlers go to the input.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: number \| null) => void` | Called with the number when it changes, also while typing; `null` when empty. Always in range. |
| `value` | `number \| null` | The number; `null` is empty. Set it together with the change handler to control it. |
| `defaultValue` | `number \| null` | The number at first, when `value` is not set. A form reset returns to it. |
| `min` | `number` | The value is never below it. The text is brought back into range when the input loses focus. |
| `max` | `number` | The value is never above it. |
| `step` | `number` | What the buttons and the arrow keys add. Default 1, for a percent 0.01. |
| `formatOptions` | `Intl.NumberFormatOptions` | How the number is written, as for `Intl.NumberFormat`: a currency, a percent, the digits after the point. The form still gets the plain number. |
| `locale` | `string` | The language of the number, as for `Intl.NumberFormat`. Default: the provider's, else `en-US`. Uzbek and Russian are written and read by Shapeon itself, the same in every browser. |
| `placeholder` | `string` | Shown while the input is empty. |
| `incrementLabel` | `string` | Name of the button that adds. Default: the provider's texts, else `Increase`. |
| `decrementLabel` | `string` | Name of the button that takes away. Default: the provider's texts, else `Decrease`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseNumberInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `increment` | `ReactNode` | What the button that adds a step shows, such as an icon: `+` when left out. |
| `decrement` | `ReactNode` | What the button that takes a step away shows: `−` when left out. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### NumberInputRoot

React:

Holds the state. Renders a `<div>`, with the hidden input that sends the number.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: number \| null) => void` | Called with the number when it changes, also while typing; `null` when empty. Always in range. |
| `value` | `number \| null` | The number; `null` is empty. Set it together with the change handler to control it. |
| `defaultValue` | `number \| null` | The number at first, when `value` is not set. A form reset returns to it. |
| `min` | `number` | The value is never below it. The text is brought back into range when the input loses focus. |
| `max` | `number` | The value is never above it. |
| `step` | `number` | What the buttons and the arrow keys add. Default 1, for a percent 0.01. |
| `formatOptions` | `Intl.NumberFormatOptions` | How the number is written, as for `Intl.NumberFormat`: a currency, a percent, the digits after the point. The form still gets the plain number. |
| `locale` | `string` | The language of the number, as for `Intl.NumberFormat`. Default: the provider's, else `en-US`. Uzbek and Russian are written and read by Shapeon itself, the same in every browser. |
| `placeholder` | `string` | Shown while the input is empty. |
| `incrementLabel` | `string` | Name of the button that adds. Default: the provider's texts, else `Increase`. |
| `decrementLabel` | `string` | Name of the button that takes away. Default: the provider's texts, else `Decrease`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseNumberInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### NumberInputLabel

React:

The name of the input. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### NumberInputControl

React:

Around the input and its buttons.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### NumberInputInput

React:

The text input. The arrow keys step, Page Up and Page Down step by ten, Home and End go to the ends.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### NumberInputIncrement

React:

Adds a step; held down, it goes on. Default content `+`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### NumberInputDecrement

React:

Takes away a step; held down, it goes on. Default content `−`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useNumberInput

React:

The number input without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `number \| null` | The number; `null` when the input is empty or holds no number. |
| `text` (required) | `string` | The text in the input. |
| `setValue` (required) | `(value: number \| null) => void` | Sets the number, `null` to empty it: the change handler is called. |
| `clear` (required) | `() => void` | Empties the input: the change handler is called with `null`. |
| `increment` (required) | `() => void` | Adds a step, unless the input is disabled or read only. |
| `decrement` (required) | `() => void` | Takes a step away, unless the input is disabled or read only. |
| `focus` (required) | `() => void` | Moves the focus to the input. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the input and its buttons. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your input element. |
| `getIncrementTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your increment-trigger element. |
| `getDecrementTriggerProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your decrement-trigger element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Sends the plain number with a form. Render it inside the root. |

Vue:

The number input without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `number \| null` | The number; `null` when the input is empty or holds no number. |
| `text` (required) | `string` | The text in the input. |
| `setValue` (required) | `(value: number \| null) => void` | Sets the number, `null` to empty it: the change handler is called. |
| `clear` (required) | `() => void` | Empties the input: the change handler is called with `null`. |
| `increment` (required) | `() => void` | Adds a step, unless the input is disabled or read only. |
| `decrement` (required) | `() => void` | Takes a step away, unless the input is disabled or read only. |
| `focus` (required) | `() => void` | Moves the focus to the input. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Around the input and its buttons. |
| `getInputProps` (required) | `() => HTMLAttributes` | Attributes for your input element. |
| `getIncrementTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your increment-trigger element. |
| `getDecrementTriggerProps` (required) | `() => HTMLAttributes` | Attributes for your decrement-trigger element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes` | Sends the plain number with a form. Render it inside the root. |
