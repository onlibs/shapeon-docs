# Field

A label, a hint and an error around a control, connected so that screen readers read them together.

React:

```tsx
import { Field } from '@shapeon/react/field'
import { Input } from '@shapeon/react/input'
import { useState } from 'react'

export function EmailField() {
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const error = touched && !email.includes('@') ? 'Enter an email with @' : undefined
  return (
    <Field label="Email" description="We never share it." error={error} required>
      <Input
        type="email"
        name="email"
        value={email}
        onValueChange={setEmail}
        onBlur={() => setTouched(true)}
      />
    </Field>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Field } from '@shapeon/vue/field'
import { Input } from '@shapeon/vue/input'
import { computed, ref } from 'vue'

const email = ref('')
const touched = ref(false)
const error = computed(() =>
  touched.value && !email.value.includes('@') ? 'Enter an email with @' : undefined,
)
</script>

<template>
  <Field label="Email" description="We never share it." :error="error" required>
    <Input v-model="email" type="email" name="email" @blur="touched = true" />
  </Field>
</template>
```

## When to use

Wrap every form control that needs a hint or an error in a `Field`. It works with every Shapeon control: `Input`, `Textarea`, `Select`, `NumberInput` and the others. For a control that needs only a name, its own `label` prop is enough.

## Examples

### Hint and error

`description` is a hint under the label. `error` is the message for a wrong value: when it is not empty, the field is invalid and the control is marked with `aria-invalid`. Leave `error` empty, or `undefined`, while the value is fine.

### Passing state to the control

`required`, `disabled`, `readOnly` and `invalid` on the field reach the control inside, unless the control sets them itself. The label gets `data-required` too, to draw a `*`.

```tsx [React]
<Field label="Email" required>
  <Input name="email" type="email" />
</Field>
```

```vue [Vue]
<Field label="Email" required>
  <Input name="email" type="email" />
</Field>
```

### Your own layout

The parts let you put the label, the hint and the error where you want:

```tsx [React]
<FieldRoot invalid={Boolean(error)}>
  <FieldLabel>Email</FieldLabel>
  <Input name="email" />
  <FieldDescription>We never share it.</FieldDescription>
  <FieldError>{error}</FieldError>
</FieldRoot>
```

```vue [Vue]
<FieldRoot :invalid="Boolean(error)">
  <FieldLabel>Email</FieldLabel>
  <Input name="email" />
  <FieldDescription>We never share it.</FieldDescription>
  <FieldError>{{ error }}</FieldError>
</FieldRoot>
```

In Vue, `label`, `description` and `error` can also be slots of `Field`.

## Accessibility

- The label points at the control (`for`), so a click on it focuses the control.
- The control has `aria-describedby` with the hint, and with the error while there is one.
- The error is announced politely (`aria-live="polite"`): it does not cut in while someone types.

## Styling

| Part | Element | States |
|---|---|---|
| `field` | `<div>` | `data-required`, `data-disabled`, `data-readonly`, `data-invalid` |
| `field-label` | `<label>` | the same |
| `field-description` | `<div>` | the same |
| `field-error` | `<div>` | |

## API

### Field

React:

A whole field in one element.

| Prop | Type | Description |
|---|---|---|
| `controlId` | `string` | Id of the control (input, select). Default: generated. |
| `disabled` | `boolean` | Disables the control inside, unless it sets `disabled` itself. |
| `readOnly` | `boolean` | Makes the control inside read-only, unless it sets that itself. |
| `required` | `boolean` | Makes the control inside required, unless it sets that itself; the label gets `data-required`. |
| `invalid` | `boolean` | The value has an error: `FieldError` shows and the control is marked invalid. |
| `label` | `ReactNode` | Names the control inside. |
| `description` | `ReactNode` | A hint under the label; screen readers read it with the control. |
| `error` | `ReactNode` | The message. Any non-empty value makes the field `invalid`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FieldRoot

React:

Holds the state that the control and the other parts share.

| Prop | Type | Description |
|---|---|---|
| `controlId` | `string` | Id of the control (input, select). Default: generated. |
| `disabled` | `boolean` | Disables the control inside, unless it sets `disabled` itself. |
| `readOnly` | `boolean` | Makes the control inside read-only, unless it sets that itself. |
| `required` | `boolean` | Makes the control inside required, unless it sets that itself; the label gets `data-required`. |
| `invalid` | `boolean` | The value has an error: `FieldError` shows and the control is marked invalid. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FieldLabel

React:

The label of the control; a click on it moves focus there.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FieldDescription

React:

A hint, read by screen readers after the label.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.

### FieldError

React:

The error message. On the page only while the field is `invalid`.

| Prop | Type | Description |
|---|---|---|
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
