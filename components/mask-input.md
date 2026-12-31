# MaskInput

Text in a fixed shape: a phone, a card number, a document number.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { MaskInput } from '@shapeon/react/mask-input'
import { useState } from 'react'

export function Phone() {
  const [phone, setPhone] = useState<string | null>('')
  return (
    <div>
      <Field label="Phone" description="A number in Uzbekistan.">
        <MaskInput
          mask="+998 (##) ###-##-##"
          name="phone"
          placeholder="+998 (__) ___-__-__"
          value={phone}
          onValueChange={setPhone}
        />
      </Field>
      <output>value: {JSON.stringify(phone)}</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { MaskInput } from '@shapeon/vue/mask-input'
import { ref } from 'vue'

const phone = ref<string | null>('')
</script>

<template>
  <div>
    <Field label="Phone" description="A number in Uzbekistan.">
      <MaskInput
        v-model="phone"
        mask="+998 (##) ###-##-##"
        name="phone"
        placeholder="+998 (__) ___-__-__"
      />
    </Field>
    <output>value: {{ JSON.stringify(phone) }}</output>
  </div>
</template>
```

## When to use

Use `MaskInput` when every value has the same shape and the signs between the characters are always the same. For an amount, use [NumberInput](https://shapeon.onlibs.dev/components/number-input). For a short code in boxes, use [PinInput](https://shapeon.onlibs.dev/components/pin-input).

## Examples

### Try the options

Choose a mask and type into it, and copy the code: the mask is always written, the rest only where it differs from the defaults.

### The mask

| Sign | Takes |
|---|---|
| `#` | a digit |
| `A` | a letter |
| `*` | a letter or a digit |
| `\` | writes the next sign as it is |
| anything else | is written as it is |

```tsx [React]
<MaskInput mask="+998 (##) ###-##-##" />   // a phone
<MaskInput mask="#### #### #### ####" />    // a card
<MaskInput mask="AA-####" />                // two letters, then four digits
```

```vue [Vue]
<MaskInput mask="+998 (##) ###-##-##" />   <!-- a phone -->
<MaskInput mask="#### #### #### ####" />    <!-- a card -->
<MaskInput mask="AA-####" />                <!-- two letters, then four digits -->
```

### The value

The value is only what was typed into the places of the mask: `901234567`, not `+998 (90) 123-45-67`. A value from your code or the server may come with the signs (`+998 (90) 123-45-67`, `+998901234567`); the signs are taken off. `onValueChange` gives `details.complete` too.

### In a form

Give `name`, and the form sends the typed characters through a hidden input. An unfinished value stops the form: the visible input has a `pattern` made from the mask, and the browser shows its own message. An empty input stops it only with `required`.

### Editing

Typing in the middle, replacing a selection and pasting keep the caret where it belongs. Deleting a sign of the mask deletes the typed character next to it. A pasted full number drops the code in front of it (`+998`).

## Accessibility

It is a plain text input, so every key works as in one. Name it with a `Field`, a `<label for>` or `aria-label`, and show the shape in a `placeholder` or a description.

## Styling

| Part | Element | States |
|---|---|---|
| `mask-input` | `<input>` | `data-disabled`, `data-readonly`, `data-invalid` |

## API

### MaskInput

React:

A text input in the shape of its mask, with the hidden input that sends what was typed. A text that does not fill the mask stops the form, as the `pattern` of a plain input does.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: string, details: { text: string; complete: boolean; }) => void` | Called with the typed characters on every change; `complete` when every place is filled. |
| `mask` (required) | `string` | `#` a digit, `A` a letter, `*` a letter or a digit. Any other sign is written as it is; `\` writes the next one as it is. A phone: `+998 (##) ###-##-##`. |
| `value` | `string \| null` | What was typed into the places of the mask, without its signs: `901234567`. `null` is empty. |
| `defaultValue` | `string \| null` | Typed at first, when `value` is not set. A form reset returns to it. |
| `placeholder` | `string` | Shown while the input is empty. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UseMaskInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### useMaskInput

React:

The mask input without components: spread the attributes on your own inputs.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `string` | The typed characters, without the signs of the mask. |
| `text` (required) | `string` | The text in the input. |
| `complete` (required) | `boolean` | Whether every place of the mask is filled. |
| `setValue` (required) | `(value: string) => void` | Sets the typed characters; the signs of the mask are left out: the change handler is called. |
| `clear` (required) | `() => void` | Empties the input: the change handler is called with `''`. |
| `focus` (required) | `() => void` | Moves the focus to the input. |
| `getInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your input element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Sends the typed characters with a form. Render it next to the input. |

Vue:

The mask input without components: bind the attributes to your own inputs with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `string` | The typed characters, without the signs of the mask. |
| `text` (required) | `string` | The text in the input. |
| `complete` (required) | `boolean` | Whether every place of the mask is filled. |
| `setValue` (required) | `(value: string) => void` | Sets the typed characters; the signs of the mask are left out: the change handler is called. |
| `clear` (required) | `() => void` | Empties the input: the change handler is called with `''`. |
| `focus` (required) | `() => void` | Moves the focus to the input. |
| `getInputProps` (required) | `() => HTMLAttributes` | Attributes for your input element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes` | Sends the typed characters with a form. Render it next to the input. |
