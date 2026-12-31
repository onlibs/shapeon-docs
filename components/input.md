# Input

A text input. It is a plain `<input>`, with a change handler that gives you the text and the state of the `Field` it is in.

React:

```tsx
import { Input } from '@shapeon/react/input'
import { useState } from 'react'

export function SearchInput() {
  const [text, setText] = useState('')
  return (
    <div>
      <Input aria-label="Search" placeholder="Search" value={text} onValueChange={setText} />
      <output>{text.length} characters</output>
    </div>
  )
}
```

Vue:

```vue
<script setup lang="ts">
import { Input } from '@shapeon/vue/input'
import { ref } from 'vue'

const text = ref('')
</script>

<template>
  <div>
    <Input v-model="text" aria-label="Search" placeholder="Search" />
    <output>{{ text.length }} characters</output>
  </div>
</template>
```

## When to use

Use `Input` for one line of free text: a name, an email, a search. For several lines, use [Textarea](https://shapeon.onlibs.dev/components/textarea). For numbers, a phone number or a code, use [NumberInput](https://shapeon.onlibs.dev/components/number-input), [MaskInput](https://shapeon.onlibs.dev/components/mask-input) or [PinInput](https://shapeon.onlibs.dev/components/pin-input): they keep the value clean and send it without the formatting.

## Examples

### Controlled and uncontrolled

`defaultValue` sets the first text, and a form reset returns to it. `value` with `onValueChange` (`v-model` in Vue) keeps the text in your state. `onValueChange` gets the text; `onChange` still works as on a plain `<input>`.

```tsx [React]
<Input name="city" defaultValue="Toshkent" />
<Input name="city" value={city} onValueChange={setCity} />
```

```vue [Vue]
<Input name="city" default-value="Toshkent" />
<Input v-model="city" name="city" />
```

In Vue, `v-model.trim` and `v-model.number` work as on a plain `<input>`.

### Every input attribute

Every attribute of `<input>` works: `type`, `placeholder`, `autoComplete`, `inputMode`, `maxLength`, `pattern`.

## Accessibility

Name the input with a `Field`, a `<label for>`, or `aria-label`. Inside a `Field`, the input gets its id, its `aria-describedby` and `aria-invalid` from the field.

## Styling

| Part | Element | States |
|---|---|---|
| `input` | `<input>` | `data-disabled`, `data-readonly`, `data-invalid` |

## API

### Input

React:

| Prop | Type | Description |
|---|---|---|
| `value` | `string \| number \| null` | Set it together with `onValueChange` to control the input. `null` is an empty text. |
| `defaultValue` | `string \| number` | The text at first, when `value` is not set. A form reset returns to it. |
| `onValueChange` | `(value: string, event: ChangeEvent<HTMLInputElement>) => void` | Called with the text on every change. `onChange` works as on a plain `<input>`. |
| `as` (required) | `Tag \| (undefined & Tag)` | Render another element or component instead, e.g. `as={Link}` or `as={Button}`. It must pass its props and ref on to a DOM element. |

Vue:

Not in Vue.
