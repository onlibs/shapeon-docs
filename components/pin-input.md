# PinInput

A code in boxes, such as the one from an SMS.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { PinInput } from '@shapeon/react/pin-input'
import { useState } from 'react'

export function SmsCode() {
  const [code, setCode] = useState('')
  const [complete, setComplete] = useState(false)
  return (
    <div>
      <Field label="Code" description="The 6 digits from the SMS.">
        <PinInput
          name="code"
          count={6}
          otp
          value={code}
          onValueChange={(value, details) => {
            setCode(value)
            setComplete(details.complete)
          }}
        />
      </Field>
      <output>
        value: {JSON.stringify(code)}, complete: {String(complete)}
      </output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { PinInput } from '@shapeon/vue/pin-input'
import { ref } from 'vue'

const code = ref('')
const complete = ref(false)

function typed(value: string, details: { complete: boolean }) {
  code.value = value
  complete.value = details.complete
}
</script>

<template>
  <div>
    <Field label="Code" description="The 6 digits from the SMS.">
      <PinInput :model-value="code" name="code" :count="6" otp @update:model-value="typed" />
    </Field>
    <output>value: {{ JSON.stringify(code) }}, complete: {{ String(complete) }}</output>
  </div>
</template>
```

## When to use

Use `PinInput` for a short code of a fixed length: a confirmation code, a PIN. For longer text in a fixed shape, use [MaskInput](https://shapeon.onlibs.dev/components/mask-input).

## Examples

### Try the options

Choose how many boxes, what a box takes and what an empty one shows, and copy the code: only what differs from the defaults is written.

### The value

The value is the code as a string (`"1234"`), and `onValueChange` gives `details.complete` once every box is filled. `count` sets the number of boxes, 4 by default. `type` decides what a box takes: `numeric` (the default), `alphabetic` or `alphanumeric`.

### A code from an SMS

`otp` lets the phone and the browser offer the code from an SMS (`autocomplete="one-time-code"`). A pasted code fills every box; spaces and dashes in it (`123-456`) are dropped.

### Sending the form by itself

`autoSubmit` sends the form once the boxes are filled by typing or a paste. A reset, or a code that your app sets, does not send it.

### In a form

Give `name`, and the form gets the whole code. A part of a code stops the form: the hidden input has a `pattern`, and with `required` the browser points at the first empty box.

### Deleting and refusing

Deleting a box in the middle moves the boxes after it to the left. If your change handler refuses a code, the boxes go back to what they were.

## Accessibility

| Key | Does |
|---|---|
| A character | Fills the box and moves to the next. |
| Backspace | Empties the box, or the one before it. |
| Delete | Deletes the character and moves the rest to the left. |
| ←, → | Moves to the previous or next box. |
| Home, End | Moves to the first or last box. |
| Enter | Sends the form. |

Every box has a name for screen readers (`1 of 6`, set with `inputLabel`), and the group is named by the label. A click on the label goes to the box to type into. An empty box shows nothing by default: a sign there would be read out.

## Styling

| Part | Element | States |
|---|---|---|
| `pin-input-root` | `<div>` | `data-complete`, `data-disabled`, `data-invalid`, `data-readonly` |
| `pin-input-label` | `<label>` | the same, and `data-required` |
| `pin-input-control` | `<div>`, around the boxes | |
| `pin-input-input` | `<input>`, one per box | `data-filled`, `data-complete`, `data-disabled`, `data-invalid` |

## API

### PinInput

React:

A whole pin input in one element.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: string, details: { complete: boolean; }) => void` | Called with the code on every change; `complete` once every box is filled. |
| `value` | `string \| null` | The code; `null` is empty. Set it together with the change handler to control it. |
| `defaultValue` | `string \| null` | The code at first, when `value` is not set. A form reset returns to it. |
| `count` | `number` | How many boxes. Default 4. |
| `type` | `"numeric" \| "alphabetic" \| "alphanumeric"` | What a box takes. Default `numeric`. |
| `otp` | `boolean` | A code from an SMS: the browser and the phone offer it (`autocomplete="one-time-code"`). |
| `mask` | `boolean` | Hides the characters, as a password input does. |
| `placeholder` | `string` | Shown in an empty box. Default none. |
| `autoSubmit` | `boolean` | Sends the form once the boxes are filled by typing or a paste; not after a reset. |
| `inputLabel` | `(index: number, count: number) => string` | The name of a box for screen readers. Default `1 of 4`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UsePinInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `label` | `ReactNode` | Leave it out inside a `Field`, which has its own. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PinInputRoot

React:

Holds the state. Renders a `<div>`, with the hidden input that sends the code.

| Prop | Type | Description |
|---|---|---|
| `onValueChange` | `(value: string, details: { complete: boolean; }) => void` | Called with the code on every change; `complete` once every box is filled. |
| `value` | `string \| null` | The code; `null` is empty. Set it together with the change handler to control it. |
| `defaultValue` | `string \| null` | The code at first, when `value` is not set. A form reset returns to it. |
| `count` | `number` | How many boxes. Default 4. |
| `type` | `"numeric" \| "alphabetic" \| "alphanumeric"` | What a box takes. Default `numeric`. |
| `otp` | `boolean` | A code from an SMS: the browser and the phone offer it (`autocomplete="one-time-code"`). |
| `mask` | `boolean` | Hides the characters, as a password input does. |
| `placeholder` | `string` | Shown in an empty box. Default none. |
| `autoSubmit` | `boolean` | Sends the form once the boxes are filled by typing or a paste; not after a reset. |
| `inputLabel` | `(index: number, count: number) => string` | The name of a box for screen readers. Default `1 of 4`. |
| `id` | `string` | Id of the control, for a `<label for>` somewhere else. Inside a `Field` the field sets it. |
| `disabled` | `boolean` | Takes no focus and no input, and the form does not send the value. |
| `readOnly` | `boolean` | The value is shown and sent, but cannot be changed. |
| `required` | `boolean` | The browser does not send the form while there is no value. |
| `invalid` | `boolean` | Marks the value as wrong, for screen readers and for your CSS (`data-invalid`). Inside a `Field`, an error sets it. |
| `name` | `string` | Sends the value with the form under this name. |
| `form` | `string` | Id of the form, when the control is outside of it. |
| `dir` | `"ltr" \| "rtl"` | Direction of the text and of the arrow keys. Default: that of the page. |
| `api` | `UsePinInputReturn` | The return of the component's hook (`useSelect`, `useDatePicker`…). The component then works on that state, and the app reads it and calls its actions anywhere on the page: give the options to the hook, not here. Give it from the first render on, or never. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PinInputLabel

React:

The name of the code. Inside a `Field`, use the label of the field instead.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PinInputControl

React:

Around the boxes.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### PinInputInput

React:

One box. The arrow keys move between boxes, Backspace goes back, a paste fills them all.

| Prop | Type | Description |
|---|---|---|
| `index` (required) | `number` | Which box, from 0. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### usePinInput

React:

The pin input without components: spread the attributes on your own elements.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `string` | The code, without the empty boxes. |
| `complete` (required) | `boolean` | Whether every box is filled. |
| `items` (required) | `number[]` | The index of each box, to render one input for each. |
| `setValue` (required) | `(value: string) => void` | Puts a code into the boxes: the change handler is called. |
| `clear` (required) | `() => void` | Empties every box: the change handler is called with `''`. |
| `focus` (required) | `() => void` | Moves the focus to the first box. |
| `getRootProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes<HTMLElement>` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes<HTMLElement>` | Around the boxes: a group named by the label. |
| `getInputProps` (required) | `(index: number) => HTMLAttributes<HTMLElement>` | Attributes for your input element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes<HTMLElement>` | Sends the code with a form, and stops the form while it is not whole. Render it in the root. |

Vue:

The pin input without components: bind the attributes to your own elements with `v-bind`.

| Returns | Type | Description |
|---|---|---|
| `value` (required) | `string` | The code, without the empty boxes. |
| `complete` (required) | `boolean` | Whether every box is filled. |
| `items` (required) | `number[]` | The index of each box, to render one input for each. |
| `setValue` (required) | `(value: string) => void` | Puts a code into the boxes: the change handler is called. |
| `clear` (required) | `() => void` | Empties every box: the change handler is called with `''`. |
| `focus` (required) | `() => void` | Moves the focus to the first box. |
| `getRootProps` (required) | `() => HTMLAttributes` | Attributes for your root element. |
| `getLabelProps` (required) | `() => HTMLAttributes` | Attributes for your label element. |
| `getControlProps` (required) | `() => HTMLAttributes` | Around the boxes: a group named by the label. |
| `getInputProps` (required) | `(index: number) => HTMLAttributes` | Attributes for your input element. |
| `getHiddenInputProps` (required) | `() => HTMLAttributes` | Sends the code with a form, and stops the form while it is not whole. Render it in the root. |
