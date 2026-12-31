# Forms

Shapeon controls work inside an ordinary `<form>`. You need no form library, and any of them still works.

## Names and what is sent

Give a control a `name`, and the form sends its value under that name. Without a `name`, the control adds nothing to the form.

The form sends the **value**, never what the screen shows:

| Control | On screen | Sent |
|---|---|---|
| Select, Combobox | `Samarqand` | `city=2` |
| CheckboxGroup | three boxes, two checked | `days=1&days=3` |
| NumberInput | `$1,234.50` | `price=1234.5` |
| MaskInput | `+998 (90) 123-45-67` | `phone=901234567` |
| PinInput | four boxes | `code=1234` |

Controls that are not native inputs send their value through a hidden input inside them. That is how `new FormData(form)`, a server action, or a plain page reload all get the same values.

## Reset

A `<button type="reset">` returns each control to its `defaultValue`. A controlled Select, Combobox, CheckboxGroup, NumberInput, MaskInput or PinInput goes back to the first value it got, through your change handler, so your state follows.

## Required, read-only and disabled

- `required`: the browser does not send the form while the control is empty, and shows its own message.
- `readOnly` (`readonly` in Vue): the value is shown, can take focus, and **is sent**. It cannot be changed.
- `disabled`: the control takes no focus and **is not sent**.

A control inside a `Field` takes `required`, `readOnly`, `disabled` and `invalid` from it, unless it sets them itself.

## Errors

Shapeon does no validation of its own. You decide what is wrong; `Field` shows it:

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

An `error` that is not empty marks the field invalid. The control gets `aria-invalid`, and screen readers read the error with it. The error is announced politely, so it does not cut in while someone is typing.

## Validation libraries

Any validation library works the same way: give the control its `value` and change handler from the library, and pass the library's error message to `Field`'s `error`.

```tsx [React]
<Field label="Email" error={errors.email?.message}>
  <Input value={email} onValueChange={setEmail} />
</Field>
```

```vue [Vue]
<Field label="Email" :error="errors.email">
  <Input v-model="email" />
</Field>
```

## A refused change

If your change handler keeps the old value, the change does not happen: the screen and the form both stay on the value you hold. See [Core concepts](https://shapeon.onlibs.dev/guide/concepts#when-your-code-refuses-a-change).
